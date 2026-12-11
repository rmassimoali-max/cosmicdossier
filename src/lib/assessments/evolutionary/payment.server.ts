import { isAssessmentEnabled, isAssessmentPreviewEnabled } from "./releaseConfig.mjs";
import { getCookie, getRequestHeader } from "@tanstack/react-start/server";
import { readSupabasePublicConfig } from "../../supabase-config";

const product = "evolutionary-personality-inventory";
const price = 400;

export function requireAssessmentEnabled() {
  if (!isAssessmentEnabled(process.env) && !isAssessmentPreviewEnabled(process.env))
    throw new Error("Assessment unavailable.");
}

export async function requireAssessmentAccount(): Promise<string> {
  const config = readSupabasePublicConfig(process.env);
  const token = getCookie("cd_auth_access");
  if (getCookie("cd_auth_recovery")) throw new Error("Please sign in again.");
  if (!config || !token) throw new Error("Please sign in.");
  const response = await fetch(new URL("/auth/v1/user", config.url), {
    headers: { apikey: config.publishableKey, Authorization: "Bearer " + token },
    cache: "no-store",
    redirect: "error",
  });
  if (!response.ok) throw new Error("Please sign in again.");
  const user = (await response.json()) as { id?: string };
  if (!user.id || !/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(user.id))
    throw new Error("Invalid account.");
  return user.id;
}

export function requireAssessmentOrigin() {
  const origin = getRequestHeader("origin");
  const expected =
    process.env["VERCEL_ENV"] === "preview"
      ? "https://" + process.env["VERCEL_URL"]
      : process.env["NODE_ENV"] === "development"
        ? "http://localhost:8080"
        : "https://www.cosmicdossier.com";
  if (origin !== expected) throw new Error("Invalid request origin.");
}

function secret() {
  const key = process.env["STRIPE_SECRET_KEY"];
  if (!key || !/^sk_(test|live)_/.test(key)) throw new Error("Payment unavailable.");
  return key;
}

async function stripe(path: string, body?: Record<string, string>, idempotencyKey?: string) {
  const response = await fetch("https://api.stripe.com/v1" + path, {
    method: body ? "POST" : "GET",
    headers: {
      Authorization: "Bearer " + secret(),
      ...(idempotencyKey ? { "Idempotency-Key": idempotencyKey } : {}),
      ...(body ? { "Content-Type": "application/x-www-form-urlencoded" } : {}),
    },
    body: body ? new URLSearchParams(body) : null,
    cache: "no-store",
    redirect: "error",
  });
  if (!response.ok) throw new Error("Payment verification unavailable.");
  return (await response.json()) as Record<string, unknown>;
}

async function requirePaymentEnvironment() {
  requireAssessmentEnabled();
  if (isAssessmentPreviewEnabled(process.env)) {
    const account = await stripe("/account");
    if (account["id"] !== "acct_1U4J6MPod0N4kVf9") throw new Error("Invalid test account.");
  }
  if (process.env["VERCEL_ENV"] === "production" && !secret().startsWith("sk_live_"))
    throw new Error("Invalid production payment configuration.");
}

export async function createAssessmentCheckout(userId: string, previousSession: string | null) {
  await requirePaymentEnvironment();
  const session = await stripe(
    "/checkout/sessions",
    {
      mode: "payment",
      ui_mode: "embedded_page",
      redirect_on_completion: "never",
      allow_promotion_codes: "true",
      "payment_method_types[0]": "card",
      "line_items[0][quantity]": "1",
      "line_items[0][price_data][currency]": "usd",
      "line_items[0][price_data][unit_amount]": String(price),
      "line_items[0][price_data][product_data][name]":
        "Evolutionary Personality & Clinical Distress Inventory",
      client_reference_id: userId,
      "metadata[product]": product,
      "metadata[user_id]": userId,
      "payment_intent_data[metadata][product]": product,
      "payment_intent_data[metadata][user_id]": userId,
    },
    `evolutionary:${userId}:${previousSession ?? "initial"}`,
  );
  if (typeof session["id"] !== "string" || typeof session["client_secret"] !== "string")
    throw new Error("Checkout unavailable.");
  return { sessionId: session["id"], clientSecret: session["client_secret"] };
}

export async function resumeAssessmentCheckout(userId: string, sessionId: string) {
  await requirePaymentEnvironment();
  if (!/^cs_(test|live)_[A-Za-z0-9]+$/.test(sessionId)) return null;
  const session = await stripe("/checkout/sessions/" + encodeURIComponent(sessionId));
  const metadata = session["metadata"] as Record<string, unknown> | undefined;
  if (
    session["livemode"] !== secret().startsWith("sk_live_") ||
    session["client_reference_id"] !== userId ||
    metadata?.["user_id"] !== userId ||
    metadata?.["product"] !== product ||
    session["mode"] !== "payment" ||
    session["status"] !== "open" ||
    session["allow_promotion_codes"] !== true ||
    session["payment_status"] !== "unpaid" ||
    session["currency"] !== "usd" ||
    session["amount_subtotal"] !== price ||
    typeof session["client_secret"] !== "string"
  )
    return null;
  return { sessionId, clientSecret: session["client_secret"] };
}

export async function verifyAssessmentPayment(userId: string, sessionId: string): Promise<boolean> {
  await requirePaymentEnvironment();
  if (!/^cs_(test|live)_[A-Za-z0-9]+$/.test(sessionId)) return false;
  const session = await stripe("/checkout/sessions/" + encodeURIComponent(sessionId));
  const metadata = session["metadata"] as Record<string, unknown> | undefined;
  const live = secret().startsWith("sk_live_");
  const total = session["amount_total"];
  const details = session["total_details"] as Record<string, unknown> | undefined;
  if (
    session["livemode"] !== live ||
    session["client_reference_id"] !== userId ||
    metadata?.["user_id"] !== userId ||
    metadata?.["product"] !== product ||
    session["mode"] !== "payment" ||
    session["status"] !== "complete" ||
    session["currency"] !== "usd" ||
    session["amount_subtotal"] !== price ||
    typeof total !== "number" ||
    !Number.isInteger(total) ||
    total < 0 ||
    total > price ||
    details?.["amount_discount"] !== price - total
  )
    return false;
  if (total === 0) {
    return (
      (session["payment_status"] === "no_payment_required" ||
        session["payment_status"] === "paid") &&
      session["payment_intent"] === null
    );
  }
  if (
    session["payment_status"] !== "paid" ||
    typeof session["payment_intent"] !== "string" ||
    !/^pi_[A-Za-z0-9]+$/.test(session["payment_intent"])
  )
    return false;
  const intent = await stripe("/payment_intents/" + encodeURIComponent(session["payment_intent"]));
  const intentMetadata = intent["metadata"] as Record<string, unknown> | undefined;
  if (
    intent["status"] !== "succeeded" ||
    intent["amount_received"] !== total ||
    intent["currency"] !== "usd" ||
    intent["livemode"] !== live ||
    intentMetadata?.["user_id"] !== userId ||
    intentMetadata?.["product"] !== product ||
    typeof intent["latest_charge"] !== "string" ||
    !/^ch_[A-Za-z0-9]+$/.test(intent["latest_charge"])
  )
    return false;
  const charge = await stripe("/charges/" + encodeURIComponent(intent["latest_charge"]));
  return (
    charge["paid"] === true &&
    charge["captured"] === true &&
    charge["refunded"] === false &&
    charge["amount_refunded"] === 0 &&
    charge["disputed"] === false &&
    charge["amount"] === total &&
    charge["currency"] === "usd" &&
    charge["livemode"] === live &&
    charge["payment_intent"] === session["payment_intent"]
  );
}
