/// <reference types="bun" />
import { describe, expect, test } from "bun:test";
import { loadDossierSummary, readReport, submitAttempt } from "./storage.server";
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

describe("automatic account-backed evolutionary dossier summary", () => {
  type Mode = "paid" | "unpaid" | "incomplete" | "other-account" | "verification-error";

  async function withDossierFixture(mode: Mode, run: () => Promise<void>) {
    const original = globalThis.fetch;
    const env = {
      SUPABASE_URL: "https://fixture.supabase.co",
      SUPABASE_PUBLISHABLE_KEY: "sb_publishable_fixture",
      SUPABASE_SERVICE_ROLE_KEY: "fixture",
      VERCEL_ENV: "production",
      EVOLUTIONARY_ASSESSMENT_ENABLED: "true",
      EVOLUTIONARY_INTEGRATION_VERIFIED: "true",
      STRIPE_SECRET_KEY: "sk_live_fixture_not_a_real_key",
      COMPLETE_DOSSIER_ENABLED: "false",
    };
    const previous = Object.fromEntries(Object.keys(env).map((key) => [key, process.env[key]]));
    let attemptReads = 0;
    let purchaseReads = 0;
    try {
      Object.assign(process.env, env);
      globalThis.fetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
        const url = new URL(String(input));
        expect(init?.method ?? "GET").toBe("GET");
        if (url.origin === "https://api.stripe.com") {
          expect(url.pathname).toBe("/v1/checkout/sessions/cs_live_fixture");
          if (mode === "verification-error") return new Response(null, { status: 503 });
          return Response.json({
            livemode: true,
            client_reference_id: user,
            metadata: { user_id: user, product: "evolutionary-personality-inventory" },
            mode: "payment",
            status: "complete",
            currency: "usd",
            amount_subtotal: 400,
            amount_total: 0,
            total_details: { amount_discount: 400 },
            payment_status: mode === "paid" ? "no_payment_required" : "unpaid",
            payment_intent: null,
          });
        }
        expect(url.origin).toBe(env.SUPABASE_URL);
        expect(url.searchParams.get("user_id")).toBe("eq." + user);
        if (url.pathname.endsWith("/evolutionary_attempts")) {
          attemptReads++;
          expect(url.searchParams.get("select")).toBe("user_id,submitted_at,result");
          expect(url.searchParams.get("submitted_at")).toBe("not.is.null");
          expect(url.searchParams.get("result")).toBe("not.is.null");
          return Response.json([
            {
              user_id: mode === "other-account" ? "another-account" : user,
              submitted_at: mode === "incomplete" ? null : "2026-01-01T00:00:00Z",
              result: mode === "incomplete" ? null : result,
            },
          ]);
        }
        if (url.pathname.endsWith("/evolutionary_purchases")) {
          purchaseReads++;
          return Response.json([{ user_id: user, session_id: "cs_live_fixture" }]);
        }
        if (url.pathname.endsWith("/evolutionary_pending_checkouts")) return Response.json([]);
        throw new Error("Unexpected fixture request: " + url.pathname);
      }) as typeof fetch;
      await run();
      expect(attemptReads).toBeGreaterThan(0);
      if (mode === "incomplete" || mode === "other-account") expect(purchaseReads).toBe(0);
    } finally {
      globalThis.fetch = original;
      for (const [key, value] of Object.entries(previous)) {
        if (value === undefined) delete process.env[key];
        else process.env[key] = value;
      }
    }
  }

  test("paid completed results are automatically available on repeated reads without any writes", async () => {
    await withDossierFixture("paid", async () => {
      const summary = await loadDossierSummary(user);
      expect(summary).not.toBeNull();
      expect(summary?.accountId).toBe(user);
      expect(summary?.personality).toEqual(
        Object.fromEntries(result.personality.map(({ id, t }) => [id, t])),
      );
      expect(summary?.distress).toEqual(
        Object.fromEntries(result.distress.map(({ id, t }) => [id, t])),
      );
      expect(summary?.polarities).toEqual(
        Object.fromEntries(result.polarities.map(({ id, difference }) => [id, difference])),
      );
      expect(summary?.flagged).toBe(Object.values(result.validity.flags).some(Boolean));
      expect(Object.keys(summary ?? {}).sort()).toEqual([
        "accountId",
        "distress",
        "flagged",
        "personality",
        "polarities",
      ]);
      expect(await loadDossierSummary(user)).toEqual(summary);
    });
  });

  for (const mode of ["unpaid", "incomplete", "other-account"] as const) {
    test(mode + " results are not included", async () => {
      await withDossierFixture(mode, async () => expect(await loadDossierSummary(user)).toBeNull());
    });
  }

  test("payment verification errors fail closed", async () => {
    await withDossierFixture("verification-error", async () => {
      await expect(loadDossierSummary(user)).rejects.toThrow("Payment verification unavailable");
    });
  });
});
