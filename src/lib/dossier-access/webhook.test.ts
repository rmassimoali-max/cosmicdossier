import { describe, expect, test } from "bun:test";
import { createHmac } from "node:crypto";
import { verifyStripeWebhookSignature } from "./webhook.server";

const secret = "fixture-signing-secret";
const timestamp = 1700000000;
const body = new TextEncoder().encode('{"type":"checkout.session.completed"}');

function sign(value: Uint8Array, time = timestamp) {
  return createHmac("sha256", secret)
    .update(String(time) + ".")
    .update(value)
    .digest("hex");
}

describe("Stripe webhook signature verification", () => {
  test("accepts a valid signature", () => {
    expect(
      verifyStripeWebhookSignature(body, `t=${timestamp},v1=${sign(body)}`, secret, timestamp),
    ).toBe(true);
  });

  test("rejects a modified payload", () => {
    const modified = new TextEncoder().encode("{}");

    expect(
      verifyStripeWebhookSignature(modified, `t=${timestamp},v1=${sign(body)}`, secret, timestamp),
    ).toBe(false);
  });

  test("rejects an expired signature", () => {
    expect(
      verifyStripeWebhookSignature(
        body,
        `t=${timestamp},v1=${sign(body)}`,
        secret,
        timestamp + 301,
      ),
    ).toBe(false);
  });

  test("rejects an invalid secret", () => {
    expect(
      verifyStripeWebhookSignature(
        body,
        `t=${timestamp},v1=${sign(body)}`,
        "wrong-secret",
        timestamp,
      ),
    ).toBe(false);
  });

  test("accepts one valid signature among multiple signatures", () => {
    expect(
      verifyStripeWebhookSignature(
        body,
        `t=${timestamp},v1=${"0".repeat(64)},v1=${sign(body)}`,
        secret,
        timestamp,
      ),
    ).toBe(true);
  });

  test("rejects unsupported signature schemes", () => {
    expect(
      verifyStripeWebhookSignature(body, `t=${timestamp},v0=${sign(body)}`, secret, timestamp),
    ).toBe(false);
  });

  test("rejects ambiguous timestamps", () => {
    expect(
      verifyStripeWebhookSignature(
        body,
        `t=${timestamp},t=${timestamp},v1=${sign(body)}`,
        secret,
        timestamp,
      ),
    ).toBe(false);
  });
});
