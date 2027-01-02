import { createServerFn } from "@tanstack/react-start";
import { setResponseHeader } from "@tanstack/react-start/server";
import { z } from "zod";
import { dossierStateSchema, hydrateSavedResults } from "./dossier-state";
import { accountStorageContext } from "./account-storage.server";

const rowSchema = z.object({ state: dossierStateSchema, revision: z.number().int().positive() });
const savedSchema = z.object({
  assessment_slug: z.string(),
  result_version: z.number(),
  scores: z.record(z.string(), z.number()),
  display_label: z.string().nullable(),
  source_label: z.string().nullable(),
});
type Account = NonNullable<Awaited<ReturnType<typeof accountStorageContext>>>;

async function request(
  account: Account,
  path: string,
  method = "GET",
  body?: unknown,
  prefer?: string,
) {
  const response = await fetch(account.config.url + "/rest/v1/" + path, {
    method,
    headers: {
      apikey: account.config.publishableKey,
      Authorization: "Bearer " + account.token,
      "Content-Type": "application/json",
      ...(prefer ? { Prefer: prefer } : {}),
    },
    ...(body ? { body: JSON.stringify(body) } : {}),
    cache: "no-store",
    redirect: "error",
  });
  if (!response.ok) throw new Error("Could not sync your dossier. Please try again.");
  return response.json() as Promise<unknown>;
}

export const loadAccountDossier = createServerFn({ method: "GET" }).handler(async () => {
  setResponseHeader("Cache-Control", "private, no-store");
  const account = await accountStorageContext();
  if (!account)
    return { accountId: null, state: null, revision: 0, needsSave: false, unavailable: false };
  try {
    const filter = "user_id=eq." + account.userId;
    const [rawState, ...initialPages] = await Promise.all([
      request(account, "dossier_state?" + filter + "&select=state,revision"),
      request(
        account,
        "saved_assessments?" +
          filter +
          "&select=assessment_slug,result_version,scores,display_label,source_label&order=created_at.desc,id.desc&limit=100",
      ),
    ]);
    const row = z.array(rowSchema).parse(rawState)[0];
    const rows = z.array(savedSchema).parse(initialPages[0]);
    // Avoid truncating accounts with many retakes. Newest valid result wins.
    let page = rows;
    while (page.length === 100) {
      page = z
        .array(savedSchema)
        .parse(
          await request(
            account,
            "saved_assessments?" +
              filter +
              "&select=assessment_slug,result_version,scores,display_label,source_label&order=created_at.desc,id.desc&limit=100&offset=" +
              rows.length,
          ),
        );
      rows.push(...page);
    }
    const state = hydrateSavedResults(row?.state ?? null, rows);
    return {
      accountId: account.userId,
      state,
      revision: row?.revision ?? 0,
      needsSave:
        JSON.stringify(state) !== JSON.stringify(row?.state ?? hydrateSavedResults(null, [])),
      unavailable: false,
    };
  } catch {
    // Auth was verified; let free assessments journal under the correct account
    // without replacing an unavailable remote profile with an empty profile.
    return {
      accountId: account.userId,
      state: null,
      revision: 0,
      needsSave: false,
      unavailable: true,
    };
  }
});

export const saveAccountDossier = createServerFn({ method: "POST" })
  .validator((input: unknown) =>
    z
      .object({
        accountId: z.string().uuid(),
        revision: z.number().int().min(0),
        state: dossierStateSchema,
      })
      .strict()
      .parse(input),
  )
  .handler(async ({ data }) => {
    setResponseHeader("Cache-Control", "private, no-store");
    const account = await accountStorageContext();
    if (!account || account.userId !== data.accountId)
      throw new Error("Account changed. Sign in again.");
    const next = data.revision + 1;
    const body = { state: data.state, revision: next, updated_at: new Date().toISOString() };
    const raw =
      data.revision === 0
        ? await request(
            account,
            "dossier_state?on_conflict=user_id&select=revision",
            "POST",
            { ...body, user_id: account.userId },
            "resolution=ignore-duplicates,return=representation",
          )
        : await request(
            account,
            "dossier_state?user_id=eq." +
              account.userId +
              "&revision=eq." +
              data.revision +
              "&select=revision",
            "PATCH",
            body,
            "return=representation",
          );
    const row = z.array(z.object({ revision: z.number().int() })).parse(raw)[0];
    return row
      ? { revision: row.revision, conflict: false }
      : { revision: data.revision, conflict: true };
  });
