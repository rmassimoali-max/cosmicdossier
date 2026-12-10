/// <reference types="bun" />
import { describe, expect, test } from "bun:test";
import { readReport, submitAttempt } from "./storage.server";
import { getOrderedInventoryItems } from "../../../data/evolutionaryInventory120";
import { scoreEvolutionaryInventory } from "../../../utils/scoreEvolutionaryInventory";

const user = "00000000-0000-4000-8000-000000000001";
const responses = Object.fromEntries(getOrderedInventoryItems().map((item) => [item.id, 3]));
const result = scoreEvolutionaryInventory(responses);

async function fixture(mode: "unpaid" | "outage" | "recovery", run: () => Promise<void>) {
  const original = globalThis.fetch;
  const keys = ["SUPABASE_URL", "SUPABASE_PUBLISHABLE_KEY", "SUPABASE_SERVICE_ROLE_KEY"] as const;
  const previous = keys.map((key) => process.env[key]);
  let submitted = mode !== "recovery";
  let writes = 0;
  try {
    process.env["SUPABASE_URL"] = "https://fixture.supabase.co";
    process.env["SUPABASE_PUBLISHABLE_KEY"] = "sb_publishable_fixture";
    process.env["SUPABASE_SERVICE_ROLE_KEY"] = "fixture";
    globalThis.fetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
      const url = new URL(String(input));
      if (url.origin !== "https://fixture.supabase.co")
        throw new Error("Unexpected external request");
      if (url.searchParams.get("user_id") !== "eq." + user)
        throw new Error("Missing account filter");
      if (url.pathname.endsWith("/evolutionary_attempts")) {
        if (init?.method === "PATCH") {
          writes++;
          if (
            writes !== 1 ||
            url.searchParams.get("revision") !== "eq.1" ||
            url.searchParams.get("submitted_at") !== "is.null"
          )
            throw new Error("Unexpected write");
          submitted = true;
          throw new Error("Simulated lost response after commit");
        }
        return Response.json([
          {
            user_id: user,
            instrument_version: "evolutionary-v1",
            revision: submitted ? 2 : 1,
            page_index: 11,
            responses,
            submitted_at: submitted ? "2026-01-01T00:00:00Z" : null,
            result: submitted ? result : null,
          },
        ]);
      }
      if (
        url.pathname.endsWith("/evolutionary_purchases") ||
        url.pathname.endsWith("/evolutionary_pending_checkouts")
      ) {
        return mode === "outage" ? new Response(null, { status: 503 }) : Response.json([]);
      }
      throw new Error("Unexpected fixture request");
    }) as typeof fetch;
    await run();
    if (mode === "recovery") expect(writes).toBe(1);
  } finally {
    globalThis.fetch = original;
    keys.forEach((key, i) => {
      const value = previous[i];
      if (value === undefined) delete process.env[key];
      else process.env[key] = value;
    });
  }
}

describe("evolutionary report protection and recovery", () => {
  test("unpaid report excludes full scores", async () => {
    await fixture("unpaid", async () => {
      const report = await readReport(user);
      expect(report?.paid).toBe(false);
      expect(report?.full).toBeNull();
      expect(report?.verificationUnavailable).toBe(false);
      expect(Object.keys(report?.preview ?? {}).sort()).toEqual([
        "primaryStyles",
        "referenceNotice",
        "showSupport",
        "validity",
      ]);
    });
  });
  test("verification failure preserves teaser and fails closed", async () => {
    await fixture("outage", async () => {
      const report = await readReport(user);
      expect(report?.paid).toBe(false);
      expect(report?.full).toBeNull();
      expect(report?.verificationUnavailable).toBe(true);
      expect(report?.preview.showSupport).toBe(result.showSupport);
    });
  });
  test("retry after committed submission with lost response is idempotent", async () => {
    await fixture("recovery", async () => {
      await expect(submitAttempt(user, 1)).rejects.toThrow("Simulated lost response");
      await submitAttempt(user, 1);
      const report = await readReport(user);
      expect(report?.full).toBeNull();
      expect(report?.preview.primaryStyles).toEqual(result.primaryStyles);
    });
  });
});
