import { describe, expect, test } from "bun:test";
import { evaluateStripeReceipt, type ReceiptExpectation } from "./receipt.server";

const userId = "00000000-0000-4000-8000-000000000001";
const sessionId = "cs_test_fixture";

const expected: ReceiptExpectation = {
  product: "dossier",
  userId,
  subtotalCents: 400,
};

function fixture(
  options: {
    legacy?: boolean;
    paidCents?: number;
    session?: Record<string, unknown>;
    charge?: Record<string, unknown>;
  } = {},
) {
  const legacy = options.legacy ?? false;
  const total = options.paidCents ?? 400;

  return {
    id: sessionId,
    livemode: false,
    mode: "payment",
    status: "complete",
    currency: "usd",
    amount_subtotal: 400,
    amount_total: total,
    total_details: {
      amount_discount: 400 - total,
    },
    payment_status: total === 0 ? "no_payment_required" : "paid",
    client_reference_id: legacy ? null : userId,
    metadata: {
      product: "cosmic-dossier-unlock",
      ...(legacy ? {} : { user_id: userId }),
    },
    customer_details: {
      email: "TEST@example.com",
    },
    payment_intent:
      total === 0
        ? null
        : {
            id: "pi_fixture",
            status: "succeeded",
            amount_received: total,
            currency: "usd",
            livemode: false,
            metadata: legacy
              ? {}
              : {
                  product: "cosmic-dossier-unlock",
                  user_id: userId,
                },
            latest_charge: {
              id: "ch_fixture",
              payment_intent: "pi_fixture",
              paid: true,
              captured: true,
              amount: total,
              amount_captured: total,
              amount_refunded: 0,
              refunded: false,
              disputed: false,
              currency: "usd",
              livemode: false,
              ...options.charge,
            },
          },
    ...options.session,
  };
}

describe("Dossier receipt verification", () => {
  test("accepts a valid paid receipt", () => {
    expect(evaluateStripeReceipt(fixture(), sessionId, expected, false)).toEqual({
      paidCents: 400,
      checkoutEmail: "test@example.com",
    });
  });

  test("recognizes the actual discounted payment amount", () => {
    expect(
      evaluateStripeReceipt(fixture({ paidCents: 200 }), sessionId, expected, false)?.paidCents,
    ).toBe(200);
  });

  test("accepts a verified complimentary purchase", () => {
    expect(
      evaluateStripeReceipt(fixture({ paidCents: 0 }), sessionId, expected, false)?.paidCents,
    ).toBe(0);
  });

  test("rejects the wrong account", () => {
    expect(
      evaluateStripeReceipt(fixture(), sessionId, { ...expected, userId: "another-user" }, false),
    ).toBeNull();
  });

  test("rejects purchases for another product", () => {
    expect(
      evaluateStripeReceipt(fixture(), sessionId, { ...expected, product: "psy5" }, false),
    ).toBeNull();
  });

  test("rejects unpaid or incomplete checkout", () => {
    for (const session of [{ payment_status: "unpaid" }, { status: "open" }]) {
      expect(evaluateStripeReceipt(fixture({ session }), sessionId, expected, false)).toBeNull();
    }
  });

  test("rejects refunded, disputed or uncaptured payments", () => {
    for (const charge of [
      { refunded: true },
      { amount_refunded: 100 },
      { disputed: true },
      { captured: false },
      { amount_captured: 200 },
    ]) {
      expect(evaluateStripeReceipt(fixture({ charge }), sessionId, expected, false)).toBeNull();
    }
  });

  test("rejects test receipts in live mode", () => {
    expect(evaluateStripeReceipt(fixture(), sessionId, expected, true)).toBeNull();
  });

  test("recognizes valid legacy guest receipts", () => {
    expect(
      evaluateStripeReceipt(
        fixture({ legacy: true }),
        sessionId,
        { ...expected, userId: null },
        false,
      )?.paidCents,
    ).toBe(400);
  });

  test("rejects account purchases presented as legacy receipts", () => {
    expect(
      evaluateStripeReceipt(fixture(), sessionId, { ...expected, userId: null }, false),
    ).toBeNull();
  });
});
