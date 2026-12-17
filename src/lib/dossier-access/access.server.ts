import { z } from "zod";
import { readSupabasePublicConfig } from "../supabase-config";
import {
  calculateCompleteDossierAccess,
  type VerifiedIndividualPurchase,
} from "../complete-dossier-access";
import {
  listDossierAccessCheckouts,
  rememberDossierAccessCheckout,
  type DossierAccessCheckout,
} from "./storage.server";
import { readVerifiedStripeReceipt } from "./receipt.server";

const purchaseRowSchema = z.object({
  user_id: z.string().uuid(),
  session_id: z.string().regex(/^cs_(test|live)_[A-Za-z0-9]+$/),
});

async function listAssessmentSessions(userId: string, product: "psy5" | "evolutionary") {
  const owner = z.string().uuid().parse(userId);
  const config = readSupabasePublicConfig(process.env);
  const key = process.env["SUPABASE_SERVICE_ROLE_KEY"];

  if (!config || !key) throw new Error("Purchase verification unavailable.");

  const tables = [`${product}_purchases`, `${product}_pending_checkouts`];

  const results = await Promise.all(
    tables.map(async (table) => {
      const url = new URL("/rest/v1/" + table, config.url);

      url.search = new URLSearchParams({
        user_id: "eq." + owner,
        select: "user_id,session_id",
        order: "created_at.desc",
      }).toString();

      const response = await fetch(url, {
        headers: {
          apikey: key,
          Authorization: "Bearer " + key,
        },
        cache: "no-store",
        redirect: "error",
      });

      if (!response.ok) throw new Error("Purchase verification unavailable.");

      const rows = z.array(purchaseRowSchema).parse(await response.json());

      if (rows.some((row) => row.user_id !== owner))
        throw new Error("Purchase ownership mismatch.");

      return rows.map((row) => row.session_id);
    }),
  );

  return [...new Set(results.flat())];
}

async function readAssessmentPurchase(
  userId: string,
  product: "psy5" | "evolutionary",
): Promise<VerifiedIndividualPurchase | null> {
  let best: VerifiedIndividualPurchase | null = null;

  for (const sessionId of await listAssessmentSessions(userId, product)) {
    const receipt = await readVerifiedStripeReceipt(sessionId, {
      product,
      userId,
      subtotalCents: 400,
    });

    if (receipt && (!best || receipt.paidCents > best.paidCents)) {
      best = {
        product,
        paidCents: receipt.paidCents,
      };
    }

    if (best?.paidCents === 400) break;
  }

  return best;
}

async function verifyStoredCheckout(row: DossierAccessCheckout) {
  return readVerifiedStripeReceipt(row.session_id, {
    product: row.product,
    userId: row.source === "legacy_claim" ? null : row.user_id,
    subtotalCents: row.expected_subtotal_cents,
  });
}

async function findVerifiedPass(rows: readonly DossierAccessCheckout[]) {
  for (const row of rows) {
    if (row.product === "complete-pass" && (await verifyStoredCheckout(row))) {
      return row.session_id;
    }
  }

  return null;
}

export function completeDossierAccessEnabled() {
  return process.env["COMPLETE_DOSSIER_ENABLED"] === "true";
}

export async function findVerifiedPassSession(userId: string) {
  if (!completeDossierAccessEnabled()) return null;
  return findVerifiedPass(await listDossierAccessCheckouts(userId));
}

export async function readAccountDossierAccess(userId: string) {
  const rows = await listDossierAccessCheckouts(userId);
  const pass = await findVerifiedPass(rows);

  if (pass) return calculateCompleteDossierAccess([], true);

  let dossier: VerifiedIndividualPurchase | null = null;

  for (const row of rows) {
    if (row.product !== "dossier") continue;

    const receipt = await verifyStoredCheckout(row);

    if (receipt && (!dossier || receipt.paidCents > dossier.paidCents)) {
      dossier = {
        product: "dossier",
        paidCents: receipt.paidCents,
      };
    }

    if (dossier?.paidCents === 400) break;
  }

  const [psy5, evolutionary] = await Promise.all([
    readAssessmentPurchase(userId, "psy5"),
    readAssessmentPurchase(userId, "evolutionary"),
  ]);

  return calculateCompleteDossierAccess(
    [dossier, psy5, evolutionary].filter(
      (purchase): purchase is VerifiedIndividualPurchase => purchase !== null,
    ),
  );
}

/**
 * Caller must supply an authenticated account ID and confirmed
 * email obtained directly from the authentication provider.
 */
export async function claimLegacyDossierPurchase(
  userId: string,
  confirmedEmail: string | null,
  sessionId: string,
) {
  if (!confirmedEmail) throw new Error("Confirm your account email before restoring a purchase.");

  const receipt = await readVerifiedStripeReceipt(sessionId, {
    product: "dossier",
    userId: null,
    subtotalCents: 400,
  });

  if (!receipt || receipt.checkoutEmail !== confirmedEmail.trim().toLowerCase()) {
    throw new Error("This purchase could not be restored to your account.");
  }

  await rememberDossierAccessCheckout({
    session_id: sessionId,
    user_id: userId,
    product: "dossier",
    source: "legacy_claim",
    expected_subtotal_cents: 400,
  });

  return { claimed: true };
}

export async function readAccountDossierUnlock(userId: string) {
  if (!completeDossierAccessEnabled()) return false;

  const rows = await listDossierAccessCheckouts(userId);

  if (await findVerifiedPass(rows)) return true;

  for (const row of rows) {
    if (row.product === "dossier" && (await verifyStoredCheckout(row))) return true;
  }

  return false;
}
