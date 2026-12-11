/// <reference types="bun" />
import { describe, expect, test } from "bun:test";
import { verifyAssessmentPayment } from "./payment.server";

const user = "00000000-0000-4000-8000-000000000001";
const metadata = { user_id: user, product: "evolutionary-personality-inventory" };
const session = {
  livemode: true,
  client_reference_id: user,
  metadata,
  mode: "payment",
  status: "complete",
  currency: "usd",
  amount_subtotal: 400,
  amount_total: 400,
  total_details: { amount_discount: 0 },
  payment_status: "paid",
  payment_intent: "pi_fixture",
};
const intent = {
  status: "succeeded",
  amount_received: 400,
  currency: "usd",
  livemode: true,
  metadata,
  latest_charge: "ch_fixture",
};
const charge = {
  paid: true,
  captured: true,
  refunded: false,
  amount_refunded: 0,
  disputed: false,
  amount: 400,
  currency: "usd",
  livemode: true,
  payment_intent: "pi_fixture",
};

async function verify(
  overrides: { session?: object; intent?: object; charge?: object; outage?: boolean } = {},
) {
  const keys = [
    "VERCEL_ENV",
    "EVOLUTIONARY_ASSESSMENT_ENABLED",
    "EVOLUTIONARY_INTEGRATION_VERIFIED",
    "STRIPE_SECRET_KEY",
  ] as const;
  const previous = keys.map((key) => process.env[key]);
  const originalFetch = globalThis.fetch;
  try {
    process.env["VERCEL_ENV"] = "production";
    process.env["EVOLUTIONARY_ASSESSMENT_ENABLED"] = "true";
    process.env["EVOLUTIONARY_INTEGRATION_VERIFIED"] = "true";
    process.env["STRIPE_SECRET_KEY"] = "sk_live_fixture_not_a_real_key";
    globalThis.fetch = (async (input: RequestInfo | URL) => {
      const url = String(input);
      if (overrides.outage) return new Response(null, { status: 503 });
      if (url === "https://api.stripe.com/v1/checkout/sessions/cs_live_fixture")
        return Response.json({ ...session, ...overrides.session });
      if (url === "https://api.stripe.com/v1/payment_intents/pi_fixture")
        return Response.json({ ...intent, ...overrides.intent });
      if (url === "https://api.stripe.com/v1/charges/ch_fixture")
        return Response.json({ ...charge, ...overrides.charge });
      throw new Error("Unexpected fixture request");
    }) as typeof fetch;
    return await verifyAssessmentPayment(user, "cs_live_fixture");
  } finally {
    globalThis.fetch = originalFetch;
    keys.forEach((key, i) => {
      const value = previous[i];
      if (value === undefined) delete process.env[key];
      else process.env[key] = value;
    });
  }
}

describe("evolutionary payment verification (offline fixtures)", () => {
  test("accepts a matching captured payment", async () => expect(await verify()).toBe(true));
  test("rejects unpaid checkout", async () =>
    expect(await verify({ session: { payment_status: "unpaid" } })).toBe(false));
  test("rejects another account", async () =>
    expect(await verify({ session: { client_reference_id: "other" } })).toBe(false));
  test("rejects wrong product", async () =>
    expect(await verify({ session: { metadata: { ...metadata, product: "other" } } })).toBe(false));
  test("rejects incorrect amount", async () =>
    expect(await verify({ session: { amount_total: 399 } })).toBe(false));
  test("rejects discounts", async () =>
    expect(await verify({ session: { total_details: { amount_discount: 1 } } })).toBe(false));
  test("rejects test mode in production", async () =>
    expect(await verify({ session: { livemode: false } })).toBe(false));
  test("rejects mismatched intent ownership", async () =>
    expect(await verify({ intent: { metadata: { ...metadata, user_id: "other" } } })).toBe(false));
  test("rejects incomplete intent", async () =>
    expect(await verify({ intent: { status: "processing" } })).toBe(false));
  test("rejects full refund", async () =>
    expect(await verify({ charge: { refunded: true, amount_refunded: 400 } })).toBe(false));
  test("rejects partial refund", async () =>
    expect(await verify({ charge: { amount_refunded: 100 } })).toBe(false));
  test("rejects dispute", async () =>
    expect(await verify({ charge: { disputed: true } })).toBe(false));
  test("rejects uncaptured charge", async () =>
    expect(await verify({ charge: { captured: false } })).toBe(false));
  test("propagates outage instead of granting access", async () => {
    await expect(verify({ outage: true })).rejects.toThrow("Payment verification unavailable");
  });
});

describe("evolutionary promotional checkout", () => {
  const discounted = {
    amount_total: 0,
    total_details: { amount_discount: 400 },
    payment_status: "no_payment_required",
    payment_intent: null,
  };

  test("accepts a completed 100% discounted checkout", async () =>
    expect(await verify({ session: discounted })).toBe(true));

  test("rejects an unpaid discounted checkout", async () =>
    expect(
      await verify({
        session: { ...discounted, payment_status: "unpaid" },
      }),
    ).toBe(false));

  test("rejects discounted checkout for another account", async () =>
    expect(
      await verify({
        session: { ...discounted, client_reference_id: "other" },
      }),
    ).toBe(false));

  test("rejects discounted checkout for another product", async () =>
    expect(
      await verify({
        session: {
          ...discounted,
          metadata: { ...metadata, product: "comprehensive-psy5-inventory" },
        },
      }),
    ).toBe(false));
});
