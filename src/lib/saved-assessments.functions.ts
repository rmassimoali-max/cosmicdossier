import { createServerFn } from "@tanstack/react-start";
import { accountStorageContext } from "./account-storage.server";
import { z } from "zod";
import { deriveAssessmentPatch, saveAssessmentSchema } from "./saved-assessments-validation";

const uuidSchema = z.string().uuid();
const rowSchema = z.object({
  id: uuidSchema,
  assessment_slug: z.string(),
  display_label: z.string().nullable(),
  result_version: z.number(),
  scores: z.record(z.string(), z.number()),
  dossier_patch: z.record(z.string(), z.unknown()),
  source_label: z.string().nullable(),
  created_at: z.string(),
});

async function authorizedRequest(
  path: string,
  method: "GET" | "POST" | "DELETE",
  body?: Record<string, unknown>,
  expectedAccountId?: string,
) {
  const account = await accountStorageContext();
  if (!account) throw new Error("Sign in to access saved assessments.");
  const { config, token, userId } = account;
  if (expectedAccountId && userId !== expectedAccountId) throw new Error("Account changed.");

  const response = await fetch(`${config.url}/rest/v1/saved_assessments${path}`, {
    method,
    headers: {
      apikey: config.publishableKey,
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
      Prefer: "return=representation",
    },
    ...(body ? { body: JSON.stringify({ ...body, user_id: userId }) } : {}),
    cache: "no-store",
  });
  if (!response.ok) {
    throw new Error("Could not access saved assessments. Please try again.");
  }
  const payload: unknown = await response.json();
  return { payload, userId };
}

export const listSavedAssessments = createServerFn({ method: "GET" }).handler(async () => {
  const rows: z.infer<typeof rowSchema>[] = [];
  let page: z.infer<typeof rowSchema>[];
  do {
    const { payload } = await authorizedRequest(
      `?select=id,assessment_slug,display_label,result_version,scores,dossier_patch,source_label,created_at&order=created_at.desc,id.desc&limit=100&offset=${rows.length}`,
      "GET",
    );
    page = z.array(rowSchema).parse(payload);
    rows.push(...page);
  } while (page.length === 100);
  return rows.map(({ dossier_patch, ...row }) => ({
    ...row,
    dossier_patch_json: JSON.stringify(dossier_patch),
  }));
});

export const saveAssessment = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => saveAssessmentSchema.parse(input))
  .handler(async ({ data }) => {
    // Do not trust ownership or dossier patches supplied by a browser.
    const patch = deriveAssessmentPatch(data);
    const body = {
      ...(data.completionId ? { id: data.completionId } : {}),
      assessment_slug: data.assessmentSlug,
      display_label: data.displayLabel ?? null,
      ...(data.sourceLabel ? { source_label: data.sourceLabel } : {}),
      ...(data.completedAt && Date.parse(data.completedAt) <= Date.now() + 60_000
        ? { created_at: data.completedAt }
        : {}),
      result_version: 1,
      scores: data.scores,
      dossier_patch: patch,
    };
    let payload: unknown;
    try {
      ({ payload } = await authorizedRequest("", "POST", body, data.expectedAccountId));
    } catch (error) {
      if (!data.completionId) throw error;
      // A completion ID is the row's existing primary key. A retry after a lost
      // response may find the original insert; RLS still restricts the lookup.
      ({ payload } = await authorizedRequest(
        `?id=eq.${encodeURIComponent(data.completionId)}&select=id,assessment_slug,display_label,result_version,scores,dossier_patch,source_label,created_at`,
        "GET",
        undefined,
        data.expectedAccountId,
      ));
    }
    const saved = z.array(rowSchema).parse(payload);
    if (saved.length !== 1) throw new Error("Assessment was not saved.");
    const record = saved[0];
    if (
      !record ||
      record.assessment_slug !== data.assessmentSlug ||
      Object.keys(record.scores).length !== Object.keys(data.scores).length ||
      !Object.entries(data.scores).every(([key, value]) => record.scores[key] === value)
    ) {
      throw new Error("Assessment was not saved.");
    }
    const { dossier_patch, ...row } = record;
    return { ...row, dossier_patch_json: JSON.stringify(dossier_patch) };
  });

export const deleteSavedAssessment = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => z.object({ id: uuidSchema }).strict().parse(input))
  .handler(async ({ data }) => {
    const { payload } = await authorizedRequest(
      `?id=eq.${encodeURIComponent(data.id)}&select=id`,
      "DELETE",
    );
    const deleted = z.array(z.object({ id: uuidSchema })).parse(payload);
    return { deleted: deleted.length === 1 };
  });
