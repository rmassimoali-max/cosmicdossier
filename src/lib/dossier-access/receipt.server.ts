const STRIPE_PRODUCTS = {
  dossier: "cosmic-dossier-unlock",
  psy5: "comprehensive-psy5-inventory",
  evolutionary: "evolutionary-personality-inventory",
  "complete-pass": "cosmic-dossier-complete-pass",
} as const;

export type ReceiptProduct = keyof typeof STRIPE_PRODUCTS;

export interface ReceiptExpectation {
  product: ReceiptProduct;
  userId: string | null;
  subtotalCents: number;
}

export interface VerifiedReceipt {
  paidCents: number;
  checkoutEmail: string | null;
}

function record(value: unknown): Record<string, unknown> {
  return value !== null && typeof value === "object" && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : {};
}

export function evaluateStripeReceipt(
  value: unknown,
  sessionId: string,
  expected: ReceiptExpectation,
  live: boolean,
): VerifiedReceipt | null {
  if (
    !/^cs_(test|live)_[A-Za-z0-9]+$/.test(sessionId) ||
    !sessionId.startsWith(live ? "cs_live_" : "cs_test_")
  )
    return null;

  const legacy = expected.userId === null;

  if (legacy && expected.product !== "dossier") return null;

  if (
    !Number.isSafeInteger(expected.subtotalCents) ||
    expected.subtotalCents < 1 ||
    (expected.product === "complete-pass"
      ? expected.subtotalCents > 1000
      : expected.subtotalCents !== 400)
  )
    return null;

  const session = record(value);
  const metadata = record(session["metadata"]);
  const details = record(session["total_details"]);
  const total = session["amount_total"];
  const product = STRIPE_PRODUCTS[expected.product];

  if (
    session["id"] !== sessionId ||
    session["livemode"] !== live ||
    session["mode"] !== "payment" ||
    session["status"] !== "complete" ||
    session["currency"] !== "usd" ||
    session["amount_subtotal"] !== expected.subtotalCents ||
    metadata["product"] !== product ||
    session["client_reference_id"] !== expected.userId ||
    (legacy ? metadata["user_id"] !== undefined : metadata["user_id"] !== expected.userId) ||
    typeof total !== "number" ||
    !Number.isSafeInteger(total) ||
    total < 0 ||
    total > expected.subtotalCents ||
    details["amount_discount"] !== expected.subtotalCents - total
  )
    return null;

  const customer = record(session["customer_details"]);
  const email = customer["email"];

  const result: VerifiedReceipt = {
    paidCents: total,
    checkoutEmail: typeof email === "string" && email.trim() ? email.trim().toLowerCase() : null,
  };

  if (total === 0) {
    return (session["payment_status"] === "no_payment_required" ||
      session["payment_status"] === "paid") &&
      session["payment_intent"] === null
      ? result
      : null;
  }

  if (session["payment_status"] !== "paid") return null;

  const intent = record(session["payment_intent"]);
  const intentMetadata = record(intent["metadata"]);
  const intentId = intent["id"];

  if (
    typeof intentId !== "string" ||
    !/^pi_[A-Za-z0-9]+$/.test(intentId) ||
    intent["status"] !== "succeeded" ||
    intent["amount_received"] !== total ||
    intent["currency"] !== "usd" ||
    intent["livemode"] !== live ||
    (legacy
      ? intentMetadata["user_id"] !== undefined ||
        (intentMetadata["product"] !== undefined && intentMetadata["product"] !== product)
      : intentMetadata["user_id"] !== expected.userId || intentMetadata["product"] !== product)
  )
    return null;

  const charge = record(intent["latest_charge"]);
  const chargeId = charge["id"];

  if (
    typeof chargeId !== "string" ||
    !/^ch_[A-Za-z0-9]+$/.test(chargeId) ||
    charge["payment_intent"] !== intentId ||
    charge["paid"] !== true ||
    charge["captured"] !== true ||
    charge["refunded"] !== false ||
    charge["amount_refunded"] !== 0 ||
    charge["disputed"] !== false ||
    charge["currency"] !== "usd" ||
    charge["livemode"] !== live ||
    charge["amount"] !== total ||
    charge["amount_captured"] !== total
  )
    return null;

  return result;
}

export async function readVerifiedStripeReceipt(
  sessionId: string,
  expected: ReceiptExpectation,
): Promise<VerifiedReceipt | null> {
  if (!/^cs_(test|live)_[A-Za-z0-9]+$/.test(sessionId)) return null;

  const key = process.env["STRIPE_SECRET_KEY"];

  if (!key || !/^(sk|rk)_(test|live)_/.test(key))
    throw new Error("Payment verification unavailable.");

  const live = /^(sk|rk)_live_/.test(key);

  if (
    (process.env["VERCEL_ENV"] === "production" && !live) ||
    (process.env["VERCEL_ENV"] === "preview" && live) ||
    (process.env["NODE_ENV"] === "development" && live)
  )
    throw new Error("Invalid payment environment.");

  if (!sessionId.startsWith(live ? "cs_live_" : "cs_test_")) return null;

  const url = new URL(
    "https://api.stripe.com/v1/checkout/sessions/" + encodeURIComponent(sessionId),
  );

  url.searchParams.append("expand[]", "payment_intent.latest_charge");

  const response = await fetch(url, {
    headers: {
      Authorization: "Bearer " + key,
      "Stripe-Version": "2026-11-18.endive",
    },
    cache: "no-store",
    redirect: "error",
  });

  if (response.status === 404) return null;

  if (!response.ok) throw new Error("Payment verification unavailable.");

  return evaluateStripeReceipt(await response.json(), sessionId, expected, live);
}
