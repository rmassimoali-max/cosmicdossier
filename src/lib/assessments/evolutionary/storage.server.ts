import { readSupabasePublicConfig } from "../../supabase-config";
import { getOrderedInventoryItems } from "../../../data/evolutionaryInventory120";
import {
  scoreEvolutionaryInventory,
  type Responses,
  type EvolutionaryResult,
} from "../../../utils/scoreEvolutionaryInventory";
import { resumeAssessmentCheckout, verifyAssessmentPayment } from "./payment.server";
import { findVerifiedPassSession } from "../../dossier-access/access.server";
import { summarizeEvolutionaryResult } from "./dossier-summary";

interface Purchase {
  user_id: string;
  session_id: string;
}
interface Attempt {
  user_id: string;
  instrument_version: string;
  revision: number;
  page_index: number;
  responses: Responses;
  submitted_at: string | null;
  result: EvolutionaryResult | null;
}
const items = getOrderedInventoryItems();
const known = new Set(items.map((item) => item.id));
async function database<T>(
  table: "evolutionary_purchases" | "evolutionary_attempts" | "evolutionary_pending_checkouts",
  query: Record<string, string>,
  method = "GET",
  body?: unknown,
  prefer = "return=representation",
): Promise<T> {
  const config = readSupabasePublicConfig(process.env);
  const key = process.env["SUPABASE_SERVICE_ROLE_KEY"];
  if (!config || !key) throw new Error("Assessment storage unavailable.");
  const url = new URL("/rest/v1/" + table, config.url);
  url.search = new URLSearchParams(query).toString();
  const response = await fetch(url, {
    method,
    headers: {
      apikey: key,
      Authorization: "Bearer " + key,
      "Content-Type": "application/json",
      Prefer: prefer,
    },
    body: body === undefined ? null : JSON.stringify(body),
    cache: "no-store",
    redirect: "error",
  });
  if (!response.ok) throw new Error("Assessment storage request failed.");
  return (await response.json()) as T;
}
export async function recordPurchase(userId: string, sessionId: string) {
  if (!(await verifyAssessmentPayment(userId, sessionId))) throw new Error("Payment not verified.");
  await database<Purchase[]>(
    "evolutionary_purchases",
    { on_conflict: "session_id" },
    "POST",
    { user_id: userId, session_id: sessionId },
    "resolution=ignore-duplicates,return=representation",
  );
}
export async function rememberPendingCheckout(userId: string, sessionId: string) {
  await database<Purchase[]>(
    "evolutionary_pending_checkouts",
    { on_conflict: "session_id" },
    "POST",
    { user_id: userId, session_id: sessionId },
    "resolution=ignore-duplicates,return=representation",
  );
}

export async function latestPendingSession(userId: string): Promise<string | null> {
  const rows = await database<Purchase[]>("evolutionary_pending_checkouts", {
    user_id: "eq." + userId,
    select: "session_id,user_id",
    order: "created_at.desc,session_id.desc",
    limit: "1",
  });
  return rows[0]?.session_id ?? null;
}

export async function findOpenCheckout(userId: string) {
  const pending = await database<Purchase[]>("evolutionary_pending_checkouts", {
    user_id: "eq." + userId,
    select: "session_id,user_id",
    order: "created_at.desc",
  });
  for (const checkout of pending) {
    const open = await resumeAssessmentCheckout(userId, checkout.session_id);
    if (open) return open;
  }
  return null;
}

export async function findPaidSession(userId: string): Promise<string | null> {
  const purchases = await database<Purchase[]>("evolutionary_purchases", {
    user_id: "eq." + userId,
    select: "session_id,user_id",
    order: "created_at.desc",
  });
  for (const purchase of purchases) {
    if (await verifyAssessmentPayment(userId, purchase.session_id)) return purchase.session_id;
  }
  const pending = await database<Purchase[]>("evolutionary_pending_checkouts", {
    user_id: "eq." + userId,
    select: "session_id,user_id",
    order: "created_at.desc",
  });
  for (const checkout of pending) {
    if (await verifyAssessmentPayment(userId, checkout.session_id)) {
      await recordPurchase(userId, checkout.session_id);
      return checkout.session_id;
    }
  }
  return findVerifiedPassSession(userId);
}

async function loadAttempt(userId: string) {
  const rows = await database<Attempt[]>("evolutionary_attempts", {
    user_id: "eq." + userId,
    limit: "1",
  });
  return rows[0] ?? null;
}
export async function beginAttempt(userId: string) {
  await database<Attempt[]>(
    "evolutionary_attempts",
    { on_conflict: "user_id" },
    "POST",
    { user_id: userId },
    "resolution=ignore-duplicates,return=representation",
  );
  const attempt = await loadAttempt(userId);
  if (!attempt) throw new Error("Assessment unavailable.");
  return attempt;
}
export function publicAttempt(attempt: Attempt) {
  return {
    revision: attempt.revision,
    pageIndex: attempt.page_index,
    responses: attempt.responses,
    submitted: Boolean(attempt.submitted_at),
  };
}
export async function saveAttempt(
  userId: string,
  revision: number,
  pageIndex: number,
  responses: Responses,
) {
  if (!Number.isInteger(pageIndex) || pageIndex < 0 || pageIndex > 11)
    throw new Error("Invalid page.");
  for (const [id, value] of Object.entries(responses)) {
    if (!known.has(id) || !Number.isInteger(value) || value < 1 || value > 5)
      throw new Error("Invalid response.");
  }
  if (items.slice(0, pageIndex * 10).some((item) => !Object.hasOwn(responses, item.id)))
    throw new Error("Complete earlier pages first.");
  const rows = await database<Attempt[]>(
    "evolutionary_attempts",
    { user_id: "eq." + userId, revision: "eq." + revision, submitted_at: "is.null" },
    "PATCH",
    {
      responses,
      page_index: pageIndex,
      revision: revision + 1,
      updated_at: new Date().toISOString(),
    },
  );
  if (!rows[0]) throw new Error("Assessment changed. Reload before saving.");
  return publicAttempt(rows[0]);
}
export async function submitAttempt(userId: string, revision: number) {
  const attempt = await loadAttempt(userId);
  if (!attempt) throw new Error("Assessment unavailable.");
  if (attempt.submitted_at && attempt.result) return;
  if (attempt.revision !== revision)
    throw new Error("Assessment changed. Reload before submitting.");
  const result = scoreEvolutionaryInventory(attempt.responses);
  const rows = await database<Attempt[]>(
    "evolutionary_attempts",
    { user_id: "eq." + userId, revision: "eq." + revision, submitted_at: "is.null" },
    "PATCH",
    {
      result,
      submitted_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
      revision: revision + 1,
    },
  );
  if (!rows[0]) throw new Error("Assessment changed. Reload before submitting.");
}
export async function readReport(userId: string) {
  const attempt = await loadAttempt(userId);
  if (!attempt?.submitted_at || !attempt.result) return null;
  const result = attempt.result;
  const preview = {
    primaryStyles: result.primaryStyles,
    validity: result.validity,
    showSupport: result.showSupport,
    referenceNotice: result.referenceNotice,
  };
  let paid = false;
  let verificationUnavailable = false;
  try {
    paid = Boolean(await findPaidSession(userId));
  } catch {
    verificationUnavailable = true;
  }
  return { preview, paid, verificationUnavailable, full: paid ? result : null, accountId: userId };
}

export async function readAssessmentStatus(userId: string) {
  const rows = await database<Pick<Attempt, "responses" | "submitted_at">[]>(
    "evolutionary_attempts",
    { user_id: "eq." + userId, select: "responses,submitted_at", limit: "1" },
  );
  const attempt = rows[0];
  const answered = attempt ? Object.keys(attempt.responses).length : 0;
  if (!attempt) return { state: "ready" as const, answered };
  if (!attempt.submitted_at) return { state: "progress" as const, answered };
  try {
    return {
      state: (await findPaidSession(userId)) ? ("paid" as const) : ("unpaid" as const),
      answered,
    };
  } catch {
    return { state: "unverified" as const, answered };
  }
}

/**
 * The submitted attempt is already the durable, one-per-account result (user_id
 * primary key). Read it rather than writing a duplicate dossier record.
 */
export async function loadDossierSummary(userId: string) {
  const rows = await database<Pick<Attempt, "user_id" | "submitted_at" | "result">[]>(
    "evolutionary_attempts",
    {
      user_id: "eq." + userId,
      submitted_at: "not.is.null",
      result: "not.is.null",
      select: "user_id,submitted_at,result",
      limit: "1",
    },
  );
  const attempt = rows[0];
  if (attempt?.user_id !== userId || !attempt.submitted_at || !attempt.result) return null;
  if (!(await findPaidSession(userId))) return null;
  return summarizeEvolutionaryResult(userId, attempt.result);
}
