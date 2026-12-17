import { createHmac, timingSafeEqual } from "node:crypto";
import { Buffer } from "node:buffer";
import { z } from "zod";
import { readVerifiedStripeReceipt } from "./receipt.server";
import { listDossierAccessCheckouts, markDossierCheckoutFulfilled } from "./storage.server";

const MAX_BODY_BYTES = 1024 * 1024;

export function verifyStripeWebhookSignature(
  body: Uint8Array,
  header: string,
  secret: string,
  nowSeconds = Math.floor(Date.now() / 1000),
) {
  const parts = header.split(",").map((part) => part.trim());

  const timestamps = parts.filter((part) => part.startsWith("t=")).map((part) => part.slice(2));

  const timestamp = timestamps[0];

  if (timestamps.length !== 1 || !timestamp || !/^\d+$/.test(timestamp)) return false;

  const signedAt = Number(timestamp);

  if (!Number.isSafeInteger(signedAt) || Math.abs(nowSeconds - signedAt) > 300) return false;

  const expected = createHmac("sha256", secret)
    .update(timestamp + ".")
    .update(body)
    .digest();

  return parts
    .filter((part) => part.startsWith("v1="))
    .map((part) => part.slice(3))
    .some(
      (signature) =>
        /^[0-9a-f]{64}$/i.test(signature) &&
        timingSafeEqual(expected, Buffer.from(signature, "hex")),
    );
}

const eventSchema = z.object({
  type: z.string(),
  livemode: z.boolean(),
  data: z.object({
    object: z.unknown(),
  }),
});

const sessionSchema = z.object({
  id: z.string().regex(/^cs_(test|live)_[A-Za-z0-9]+$/),
  object: z.literal("checkout.session"),
  livemode: z.boolean(),
  payment_status: z.string(),
  metadata: z.record(z.string()).nullish(),
  client_reference_id: z.string().nullish(),
});

function reply(status: number) {
  return Response.json(
    { received: status === 200 },
    {
      status,
      headers: { "Cache-Control": "no-store" },
    },
  );
}

export async function handleDossierWebhook(request: Request) {
  if (request.method !== "POST")
    return new Response(null, {
      status: 405,
      headers: { Allow: "POST" },
    });

  if (process.env["COMPLETE_DOSSIER_ENABLED"] !== "true") return reply(404);

  const secret = process.env["STRIPE_DOSSIER_WEBHOOK_SECRET"];
  const key = process.env["STRIPE_SECRET_KEY"];

  if (!secret || !secret.startsWith("whsec_") || !key || !/^(sk|rk)_(test|live)_/.test(key))
    return reply(503);

  const live = /^(sk|rk)_live_/.test(key);

  if (
    (process.env["VERCEL_ENV"] === "production" && !live) ||
    (process.env["VERCEL_ENV"] === "preview" && live) ||
    (process.env["NODE_ENV"] === "development" && live)
  )
    return reply(503);

  const signature = request.headers.get("stripe-signature");

  if (!signature) return reply(400);

  if (Number(request.headers.get("content-length") ?? 0) > MAX_BODY_BYTES) return reply(413);

  let body: Uint8Array;

  try {
    body = new Uint8Array(await request.arrayBuffer());
  } catch {
    return reply(400);
  }

  if (body.byteLength > MAX_BODY_BYTES) return reply(413);

  if (!verifyStripeWebhookSignature(body, signature, secret)) return reply(400);

  let event: z.infer<typeof eventSchema>;

  try {
    event = eventSchema.parse(JSON.parse(new TextDecoder().decode(body)));
  } catch {
    return reply(400);
  }

  if (event.livemode !== live) return reply(400);

  if (event.type === "checkout.session.async_payment_failed") return reply(200);

  if (
    event.type !== "checkout.session.completed" &&
    event.type !== "checkout.session.async_payment_succeeded"
  )
    return reply(200);

  const parsed = sessionSchema.safeParse(event.data.object);

  if (!parsed.success) return reply(400);

  const session = parsed.data;
  const product = session.metadata?.["product"];
  const userId = session.metadata?.["user_id"];

  if (product !== "cosmic-dossier-unlock" && product !== "cosmic-dossier-complete-pass")
    return reply(200);

  // Existing guest Dossier checkouts use their original receipt flow.
  if (product === "cosmic-dossier-unlock" && !userId && !session.client_reference_id)
    return reply(200);

  if (
    !userId ||
    !z.string().uuid().safeParse(userId).success ||
    session.client_reference_id !== userId ||
    session.livemode !== live
  )
    return reply(400);

  if (session.payment_status !== "paid" && session.payment_status !== "no_payment_required")
    return reply(200);

  try {
    const rows = await listDossierAccessCheckouts(userId);

    const row = rows.find(
      (item) =>
        item.session_id === session.id &&
        item.source === "account_checkout" &&
        item.product === (product === "cosmic-dossier-unlock" ? "dossier" : "complete-pass"),
    );

    if (!row) return reply(503);

    const receipt = await readVerifiedStripeReceipt(session.id, {
      product: row.product,
      userId,
      subtotalCents: row.expected_subtotal_cents,
    });

    if (!receipt) return reply(503);

    await markDossierCheckoutFulfilled(row);

    return reply(200);
  } catch {
    return reply(503);
  }
}
