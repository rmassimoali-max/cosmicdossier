import { readSupabasePublicConfig } from "../../supabase-config";
import { orderedItems, pages, pairs } from "./itemsData.server";
import { scoreAssessment, type Responses } from "./scoringEngine";
import { resumeAssessmentCheckout, verifyAssessmentPayment } from "./payment.server";
import {
  completeDossierAccessEnabled,
  findVerifiedPassSession,
} from "../../dossier-access/access.server";

type Result = ReturnType<typeof scoreAssessment>;
export interface Attempt {
  id: string;
  user_id: string;
  session_id: string;
  revision: number;
  page_index: number;
  responses: Responses;
  started_at: string;
  updated_at: string;
  submitted_at: string | null;
  result: Result | null;
}
interface Purchase {
  user_id: string;
  session_id: string;
}
const known = new Set(orderedItems.map((item) => item.id));

async function database<T>(
  table: "psy5_purchases" | "psy5_attempts" | "psy5_pending_checkouts",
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
    "psy5_purchases",
    { on_conflict: "session_id" },
    "POST",
    { user_id: userId, session_id: sessionId },
    "resolution=ignore-duplicates,return=representation",
  );
}
export async function rememberPendingCheckout(userId: string, sessionId: string) {
  await database<Purchase[]>(
    "psy5_pending_checkouts",
    { on_conflict: "session_id" },
    "POST",
    { user_id: userId, session_id: sessionId },
    "resolution=ignore-duplicates,return=representation",
  );
}

export async function latestPendingSession(userId: string): Promise<string | null> {
  const rows = await database<Purchase[]>("psy5_pending_checkouts", {
    user_id: "eq." + userId,
    select: "session_id,user_id",
    order: "created_at.desc,session_id.desc",
    limit: "1",
  });
  return rows[0]?.session_id ?? null;
}

export async function findOpenCheckout(userId: string) {
  const pending = await database<Purchase[]>("psy5_pending_checkouts", {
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
  const purchases = await database<Purchase[]>("psy5_purchases", {
    user_id: "eq." + userId,
    select: "session_id,user_id",
    order: "created_at.desc",
  });
  for (const purchase of purchases) {
    if (await verifyAssessmentPayment(userId, purchase.session_id)) return purchase.session_id;
  }
  const pending = await database<Purchase[]>("psy5_pending_checkouts", {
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
  const passSession = await findVerifiedPassSession(userId);

  if (!passSession) return null;

  // Preserve the existing attempt-to-purchase foreign key using
  // the actual verified Stripe pass session.
  if (!purchases.some((purchase) => purchase.session_id === passSession)) {
    await database<Purchase[]>(
      "psy5_purchases",
      { on_conflict: "session_id" },
      "POST",
      { user_id: userId, session_id: passSession },
      "resolution=ignore-duplicates,return=representation",
    );
  }

  return passSession;
}
async function ownedAttempt(userId: string, id: string): Promise<Attempt> {
  if (!/^[0-9a-f-]{36}$/i.test(id)) throw new Error("Invalid attempt.");
  const rows = await database<Attempt[]>("psy5_attempts", {
    id: "eq." + id,
    user_id: "eq." + userId,
    limit: "1",
  });
  const attempt = rows[0];
  if (!attempt || attempt.user_id !== userId) throw new Error("Assessment access denied.");

  const authorized = completeDossierAccessEnabled()
    ? Boolean(await findPaidSession(userId))
    : await verifyAssessmentPayment(userId, attempt.session_id);

  if (!authorized) throw new Error("Assessment access denied.");
  return attempt;
}
export async function loadLatestAttempt(userId: string) {
  const session = await findPaidSession(userId);
  if (!session) return null;
  const rows = await database<Attempt[]>("psy5_attempts", {
    user_id: "eq." + userId,
    ...(completeDossierAccessEnabled() ? {} : { session_id: "eq." + session }),
    order: "started_at.desc",
    limit: "1",
  });
  const attempt = rows[0];

  if (attempt && attempt.user_id !== userId) throw new Error("Assessment ownership mismatch.");

  return attempt ?? null;
}
/** Read only submitted scores for the verified account, without transferring item responses. */
export async function loadDossierResult(userId: string): Promise<Result | null> {
  const session = await findPaidSession(userId);
  if (!session) return null;
  const rows = await database<Pick<Attempt, "user_id" | "result" | "submitted_at">[]>(
    "psy5_attempts",
    {
      user_id: "eq." + userId,
      ...(completeDossierAccessEnabled() ? {} : { session_id: "eq." + session }),
      submitted_at: "not.is.null",
      result: "not.is.null",
      select: "user_id,result,submitted_at",
      order: "submitted_at.desc,id.desc",
      limit: "1",
    },
  );
  const row = rows[0];
  if (row && row.user_id !== userId) throw new Error("Assessment ownership mismatch.");
  return row?.submitted_at ? row.result : null;
}

export async function beginAttempt(userId: string) {
  const existing = await loadLatestAttempt(userId);
  if (existing) return existing;
  const session = await findPaidSession(userId);
  if (!session) throw new Error("Payment required.");
  try {
    const rows = await database<Attempt[]>("psy5_attempts", {}, "POST", {
      user_id: userId,
      session_id: session,
    });
    if (!rows[0]) throw new Error("Could not create assessment.");
    return rows[0];
  } catch (error) {
    const concurrent = await loadLatestAttempt(userId);
    if (concurrent) return concurrent;
    throw error;
  }
}
function validateProgress(pageIndex: number, responses: Responses) {
  if (!Number.isInteger(pageIndex) || pageIndex < 0 || pageIndex >= pages.length)
    throw new Error("Invalid page.");
  for (const [id, value] of Object.entries(responses)) {
    if (!known.has(id) || !Number.isInteger(value) || value < 1 || value > 5)
      throw new Error("Invalid response.");
  }
  if (
    pages
      .slice(0, pageIndex)
      .some((page) => page.some((item) => !Object.hasOwn(responses, item.id)))
  )
    throw new Error("Complete earlier pages first.");
}
export async function loadQuestionPage(userId: string, id: string, pageIndex: number) {
  const attempt = await ownedAttempt(userId, id);
  if (attempt.submitted_at) throw new Error("Assessment already submitted.");
  validateProgress(pageIndex, attempt.responses);
  const page = pages[pageIndex];
  if (!page) throw new Error("Invalid page.");
  return page.map(({ id, text }) => ({ id, text }));
}
export async function saveAttempt(
  userId: string,
  id: string,
  revision: number,
  pageIndex: number,
  responses: Responses,
) {
  validateProgress(pageIndex, responses);
  const attempt = await ownedAttempt(userId, id);
  if (attempt.submitted_at || attempt.revision !== revision)
    throw new Error("Assessment changed. Reload before saving.");
  const rows = await database<Attempt[]>(
    "psy5_attempts",
    {
      id: "eq." + id,
      user_id: "eq." + userId,
      revision: "eq." + revision,
      submitted_at: "is.null",
    },
    "PATCH",
    {
      responses,
      page_index: pageIndex,
      revision: revision + 1,
      updated_at: new Date().toISOString(),
    },
  );
  if (!rows[0]) throw new Error("Assessment changed. Reload before saving.");
  return rows[0];
}
export async function submitAttempt(userId: string, id: string, revision: number) {
  const attempt = await ownedAttempt(userId, id);
  if (attempt.submitted_at && attempt.result) return attempt.result;
  if (attempt.revision !== revision)
    throw new Error("Assessment changed. Reload before submitting.");
  const now = Date.now();
  const result = scoreAssessment(
    orderedItems,
    pairs,
    attempt.responses,
    Date.parse(attempt.started_at),
    now,
  );
  const rows = await database<Attempt[]>(
    "psy5_attempts",
    {
      id: "eq." + id,
      user_id: "eq." + userId,
      revision: "eq." + revision,
      submitted_at: "is.null",
    },
    "PATCH",
    {
      result,
      submitted_at: new Date(now).toISOString(),
      updated_at: new Date(now).toISOString(),
      revision: revision + 1,
    },
  );
  if (!rows[0]) {
    const latest = await ownedAttempt(userId, id);
    if (latest.submitted_at && latest.result) return latest.result;
    throw new Error("Assessment changed. Reload before submitting.");
  }
  return result;
}
