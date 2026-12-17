import { createHash } from "node:crypto";
import { readAccountDossierAccess } from "./access.server";
import { readVerifiedStripeReceipt } from "./receipt.server";
import {
  listDossierAccessCheckouts,
  rememberDossierAccessCheckout,
  type DossierAccessCheckout,
} from "./storage.server";

type Product = DossierAccessCheckout["product"];

function stripeProduct(product: Product) {
  return product === "dossier" ? "cosmic-dossier-unlock" : "cosmic-dossier-complete-pass";
}

function stripeConfig() {
  const key = process.env["STRIPE_SECRET_KEY"];
  const publishableKey = process.env["STRIPE_PUBLISHABLE_KEY"];

  if (!key || !/^(sk|rk)_(test|live)_/.test(key) || !publishableKey)
    throw new Error("Checkout unavailable.");

  const live = /^(sk|rk)_live_/.test(key);

  if (
    !publishableKey.startsWith(live ? "pk_live_" : "pk_test_") ||
    (process.env["VERCEL_ENV"] === "production" && !live) ||
    (process.env["VERCEL_ENV"] === "preview" && live) ||
    (process.env["NODE_ENV"] === "development" && live)
  )
    throw new Error("Invalid payment configuration.");

  return { key, publishableKey, live };
}

type StripeConfig = ReturnType<typeof stripeConfig>;

async function stripeRequest(
  config: StripeConfig,
  path: string,
  body?: Record<string, string>,
  idempotencyKey?: string,
) {
  const response = await fetch("https://api.stripe.com/v1" + path, {
    method: body ? "POST" : "GET",
    headers: {
      Authorization: "Bearer " + config.key,
      "Stripe-Version": "2026-11-18.endive",
      ...(body ? { "Content-Type": "application/x-www-form-urlencoded" } : {}),
      ...(idempotencyKey ? { "Idempotency-Key": idempotencyKey } : {}),
    },
    ...(body ? { body: new URLSearchParams(body) } : {}),
    cache: "no-store",
    redirect: "error",
  });

  if (response.status === 404 && !body) return null;

  if (!response.ok) throw new Error("Checkout request could not be completed.");

  return (await response.json()) as Record<string, unknown>;
}

async function quote(userId: string, product: Product) {
  const access = await readAccountDossierAccess(userId);

  if (product === "dossier") return access.access.dossier ? 0 : 400;

  return access.upgradePriceCents;
}

function matchesCheckout(
  session: Record<string, unknown>,
  row: DossierAccessCheckout,
  live: boolean,
) {
  const metadata = session["metadata"] as Record<string, unknown> | undefined;

  return (
    session["id"] === row.session_id &&
    session["livemode"] === live &&
    session["mode"] === "payment" &&
    session["currency"] === "usd" &&
    session["client_reference_id"] === row.user_id &&
    metadata?.["user_id"] === row.user_id &&
    metadata?.["product"] === stripeProduct(row.product) &&
    session["amount_subtotal"] === row.expected_subtotal_cents
  );
}

async function expireCheckout(config: StripeConfig, sessionId: string) {
  const expired = await stripeRequest(
    config,
    "/checkout/sessions/" + encodeURIComponent(sessionId) + "/expire",
    {},
  );

  if (expired?.["id"] !== sessionId || expired["status"] !== "expired")
    throw new Error("Could not replace the previous checkout.");
}

export async function startDossierCheckout(userId: string, product: Product) {
  const config = stripeConfig();
  const priceCents = await quote(userId, product);

  if (priceCents === 0) return { alreadyOwned: true } as const;

  const rows = (await listDossierAccessCheckouts(userId)).filter(
    (row) =>
      row.source === "account_checkout" &&
      row.session_id.startsWith(config.live ? "cs_live_" : "cs_test_"),
  );

  let reusable: {
    sessionId: string;
    clientSecret: string;
  } | null = null;

  for (const row of rows) {
    const session = await stripeRequest(
      config,
      "/checkout/sessions/" + encodeURIComponent(row.session_id),
    );

    if (!session) continue;

    if (!matchesCheckout(session, row, config.live))
      throw new Error("Checkout ownership mismatch.");

    if (session["status"] === "complete" && session["payment_status"] === "unpaid")
      throw new Error("A previous payment is still processing.");

    if (session["status"] !== "open") continue;

    const clientSecret = session["client_secret"];

    if (
      reusable === null &&
      row.product === product &&
      row.expected_subtotal_cents === priceCents &&
      session["payment_status"] === "unpaid" &&
      (session["allow_promotion_codes"] === true) === (product === "dossier") &&
      typeof clientSecret === "string" &&
      clientSecret.length > 0
    ) {
      reusable = {
        sessionId: row.session_id,
        clientSecret,
      };
    } else {
      await expireCheckout(config, row.session_id);
    }
  }

  if (rows.length > 0) {
    const updatedPrice = await quote(userId, product);

    if (updatedPrice !== priceCents) {
      if (reusable) await expireCheckout(config, reusable.sessionId);

      if (updatedPrice === 0) return { alreadyOwned: true } as const;

      throw new Error("Your access has changed. Please reopen checkout.");
    }
  }

  if (reusable) {
    return {
      alreadyOwned: false,
      priceCents,
      publishableKey: config.publishableKey,
      ...reusable,
    } as const;
  }

  const previous = rows.find((row) => row.product === product)?.session_id;

  const fingerprint = createHash("sha256")
    .update([userId, product, priceCents, previous ?? "initial"].join(":"))
    .digest("hex");

  const productName =
    product === "dossier"
      ? "Cosmic Dossier — full report unlock"
      : "Cosmic Dossier — Complete Dossier Pass";

  const session = await stripeRequest(
    config,
    "/checkout/sessions",
    {
      mode: "payment",
      ui_mode: "embedded_page",
      redirect_on_completion: "never",
      integration_identifier: "cosmic-dossier-access-aqjtxlwm",
      allow_promotion_codes: String(product === "dossier"),
      client_reference_id: userId,
      "line_items[0][quantity]": "1",
      "line_items[0][price_data][currency]": "usd",
      "line_items[0][price_data][unit_amount]": String(priceCents),
      "line_items[0][price_data][product_data][name]": productName,
      "metadata[product]": stripeProduct(product),
      "metadata[user_id]": userId,
      "payment_intent_data[metadata][product]": stripeProduct(product),
      "payment_intent_data[metadata][user_id]": userId,
    },
    "dossier-checkout:" + fingerprint,
  );

  const sessionId = session?.["id"];
  const clientSecret = session?.["client_secret"];

  if (
    !session ||
    typeof sessionId !== "string" ||
    !/^cs_(test|live)_[A-Za-z0-9]+$/.test(sessionId) ||
    !sessionId.startsWith(config.live ? "cs_live_" : "cs_test_") ||
    typeof clientSecret !== "string" ||
    !clientSecret ||
    session["status"] !== "open" ||
    session["payment_status"] !== "unpaid"
  )
    throw new Error("Checkout unavailable.");

  const row: DossierAccessCheckout = {
    session_id: sessionId,
    user_id: userId,
    product,
    source: "account_checkout",
    expected_subtotal_cents: priceCents,
  };

  if (!matchesCheckout(session, row, config.live)) throw new Error("Checkout verification failed.");

  await rememberDossierAccessCheckout(row);

  return {
    alreadyOwned: false,
    priceCents,
    publishableKey: config.publishableKey,
    sessionId,
    clientSecret,
  } as const;
}

export async function confirmDossierCheckout(userId: string, sessionId: string) {
  const rows = await listDossierAccessCheckouts(userId);

  const row = rows.find(
    (item) => item.session_id === sessionId && item.source === "account_checkout",
  );

  if (!row) throw new Error("Checkout not found.");

  const receipt = await readVerifiedStripeReceipt(sessionId, {
    product: row.product,
    userId,
    subtotalCents: row.expected_subtotal_cents,
  });

  return { paid: receipt !== null };
}
