import { z } from "zod";
import { readSupabasePublicConfig } from "../supabase-config";

const checkoutSchema = z
  .object({
    session_id: z.string().regex(/^cs_(test|live)_[A-Za-z0-9]+$/),
    user_id: z.string().uuid(),
    product: z.enum(["dossier", "complete-pass"]),
    source: z.enum(["account_checkout", "legacy_claim"]),
    expected_subtotal_cents: z.number().int().min(1).max(1000),
  })
  .refine((row) => row.product !== "dossier" || row.expected_subtotal_cents === 400)
  .refine((row) => row.source !== "legacy_claim" || row.product === "dossier");

export type DossierAccessCheckout = z.infer<typeof checkoutSchema>;

async function request(query: Record<string, string>, row?: DossierAccessCheckout) {
  const config = readSupabasePublicConfig(process.env);
  const key = process.env["SUPABASE_SERVICE_ROLE_KEY"];

  if (!config || !key) throw new Error("Dossier access storage unavailable.");

  const url = new URL("/rest/v1/dossier_access_checkouts", config.url);

  url.search = new URLSearchParams(query).toString();

  const response = await fetch(url, {
    method: row ? "POST" : "GET",
    headers: {
      apikey: key,
      Authorization: "Bearer " + key,
      "Content-Type": "application/json",
      ...(row
        ? {
            Prefer: "resolution=ignore-duplicates,return=minimal",
          }
        : {}),
    },
    ...(row ? { body: JSON.stringify(row) } : {}),
    cache: "no-store",
    redirect: "error",
  });

  if (!response.ok) throw new Error("Dossier access storage request failed.");

  return response;
}

export async function listDossierAccessCheckouts(userId: string) {
  const owner = z.string().uuid().parse(userId);

  const response = await request({
    user_id: "eq." + owner,
    select: "session_id,user_id,product,source,expected_subtotal_cents",
    order: "created_at.desc",
  });

  const rows = z.array(checkoutSchema).parse(await response.json());

  if (rows.some((row) => row.user_id !== owner))
    throw new Error("Dossier checkout ownership mismatch.");

  return rows;
}

/**
 * Remembers a server-created checkout or verified legacy claim.
 * Recording a checkout does not grant paid access.
 */
export async function rememberDossierAccessCheckout(checkout: DossierAccessCheckout) {
  const row = checkoutSchema.parse(checkout);

  await request({ on_conflict: "session_id" }, row);

  const rows = await listDossierAccessCheckouts(row.user_id);
  const stored = rows.find((candidate) => candidate.session_id === row.session_id);

  if (
    !stored ||
    stored.product !== row.product ||
    stored.source !== row.source ||
    stored.expected_subtotal_cents !== row.expected_subtotal_cents
  ) {
    throw new Error("Dossier checkout could not be associated with account.");
  }

  return stored;
}

export async function markDossierCheckoutFulfilled(checkout: DossierAccessCheckout) {
  const row = checkoutSchema.parse(checkout);

  if (row.source !== "account_checkout") throw new Error("Invalid fulfillment record.");

  const config = readSupabasePublicConfig(process.env);
  const key = process.env["SUPABASE_SERVICE_ROLE_KEY"];

  if (!config || !key) throw new Error("Fulfillment storage unavailable.");

  const url = new URL("/rest/v1/dossier_access_checkouts", config.url);

  url.search = new URLSearchParams({
    user_id: "eq." + row.user_id,
    session_id: "eq." + row.session_id,
    source: "eq.account_checkout",
    fulfilled_at: "is.null",
  }).toString();

  const response = await fetch(url, {
    method: "PATCH",
    headers: {
      apikey: key,
      Authorization: "Bearer " + key,
      "Content-Type": "application/json",
      Prefer: "return=minimal",
    },
    body: JSON.stringify({
      fulfilled_at: new Date().toISOString(),
    }),
    cache: "no-store",
    redirect: "error",
  });

  if (!response.ok) throw new Error("Fulfillment could not be recorded.");
}
