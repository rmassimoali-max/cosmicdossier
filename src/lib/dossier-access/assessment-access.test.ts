import { describe, expect, test } from "bun:test";
import {
  beginAttempt,
  loadQuestionPage,
  findPaidSession as findPsy5Session,
  type Attempt,
} from "../assessments/comprehensive-psy5/storage.server";
import { findPaidSession as findEvolutionarySession } from "../assessments/evolutionary/storage.server";

const userId = "00000000-0000-4000-8000-000000000001";
const attemptId = "00000000-0000-4000-8000-000000000002";
const passId = "cs_test_pass";

function makeAttempt(sessionId: string): Attempt {
  return {
    id: attemptId,
    user_id: userId,
    session_id: sessionId,
    revision: 1,
    page_index: 0,
    responses: {},
    started_at: "2026-01-01T00:00:00Z",
    updated_at: "2026-01-01T00:00:00Z",
    submitted_at: null,
    result: null,
  };
}

interface Options {
  enabled?: boolean;
  refunded?: boolean;
  priorAttempt?: boolean;
}

async function fixture(
  run: (state: { purchases: string[]; passQueries: number }) => Promise<void>,
  options: Options = {},
) {
  const originalFetch = globalThis.fetch;

  const keys = [
    "SUPABASE_URL",
    "SUPABASE_PUBLISHABLE_KEY",
    "SUPABASE_SERVICE_ROLE_KEY",
    "STRIPE_SECRET_KEY",
    "VERCEL_ENV",
    "PSY5_ASSESSMENT_ENABLED",
    "PSY5_SOURCE_VERIFIED",
    "PSY5_INTEGRATION_VERIFIED",
    "COMPLETE_DOSSIER_ENABLED",
  ] as const;

  const previous = keys.map((key) => process.env[key]);

  const state = {
    purchases: options.priorAttempt ? ["cs_test_previous"] : [],
    passQueries: 0,
  };

  const attempts: Attempt[] = options.priorAttempt ? [makeAttempt("cs_test_previous")] : [];

  const metadata = {
    product: "cosmic-dossier-complete-pass",
    user_id: userId,
  };

  try {
    process.env["SUPABASE_URL"] = "https://fixture.supabase.co";
    process.env["SUPABASE_PUBLISHABLE_KEY"] = "fixture";
    process.env["SUPABASE_SERVICE_ROLE_KEY"] = "fixture";
    process.env["STRIPE_SECRET_KEY"] = "sk_" + "test_fixture";
    process.env["VERCEL_ENV"] = "preview";
    process.env["PSY5_ASSESSMENT_ENABLED"] = "true";
    process.env["PSY5_SOURCE_VERIFIED"] = "true";
    process.env["PSY5_INTEGRATION_VERIFIED"] = "true";
    process.env["COMPLETE_DOSSIER_ENABLED"] = String(options.enabled ?? true);

    globalThis.fetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
      const url = new URL(String(input));
      const name = url.pathname.split("/").at(-1);

      if (url.origin === "https://api.stripe.com") {
        if (name !== passId && name !== "cs_test_previous")
          throw new Error("Unexpected Stripe request.");

        return Response.json({
          id: name,
          livemode: false,
          mode: "payment",
          status: "complete",
          payment_status: "paid",
          currency: "usd",
          amount_subtotal: 1000,
          amount_total: 1000,
          total_details: { amount_discount: 0 },
          client_reference_id: userId,
          metadata,
          payment_intent: {
            id: "pi_fixture",
            status: "succeeded",
            currency: "usd",
            livemode: false,
            amount_received: 1000,
            metadata,
            latest_charge: {
              id: "ch_fixture",
              payment_intent: "pi_fixture",
              currency: "usd",
              livemode: false,
              paid: true,
              captured: true,
              amount: 1000,
              amount_captured: 1000,
              refunded: options.refunded ?? false,
              amount_refunded: options.refunded ? 1000 : 0,
              disputed: false,
            },
          },
        });
      }

      if (url.origin !== "https://fixture.supabase.co")
        throw new Error("Unexpected external request.");

      if (name === "dossier_access_checkouts") {
        state.passQueries++;

        return Response.json([
          {
            session_id: passId,
            user_id: userId,
            product: "complete-pass",
            source: "account_checkout",
            expected_subtotal_cents: 1000,
          },
        ]);
      }

      if (name === "psy5_purchases") {
        if (init?.method === "POST") {
          const row = JSON.parse(String(init.body));

          if (row.user_id !== userId || row.session_id !== passId)
            throw new Error("Invalid purchase record.");

          if (!state.purchases.includes(passId)) state.purchases.push(passId);
        }

        return Response.json(
          state.purchases.map((session_id) => ({
            user_id: userId,
            session_id,
          })),
        );
      }

      if (name === "psy5_attempts") {
        if (init?.method === "POST") {
          const row = JSON.parse(String(init.body));

          if (row.user_id !== userId || !state.purchases.includes(row.session_id))
            throw new Error("Missing verified purchase.");

          attempts.unshift(makeAttempt(row.session_id));
        }

        return Response.json(attempts);
      }

      if (
        name === "psy5_pending_checkouts" ||
        name === "evolutionary_purchases" ||
        name === "evolutionary_pending_checkouts"
      )
        return Response.json([]);

      throw new Error("Unexpected fixture request.");
    }) as typeof fetch;

    await run(state);
  } finally {
    globalThis.fetch = originalFetch;

    keys.forEach((key, index) => {
      const value = previous[index];

      if (value === undefined) delete process.env[key];
      else process.env[key] = value;
    });
  }
}

describe("Complete Pass assessment integration", () => {
  test("unlocks PSY-5 using the actual pass receipt", async () => {
    await fixture(async (state) => {
      const attempt = await beginAttempt(userId);

      expect(attempt.session_id).toBe(passId);
      expect(state.purchases).toEqual([passId]);

      const questions = await loadQuestionPage(userId, attempt.id, 0);

      expect(questions.length).toBeGreaterThan(0);
    });
  });

  test("unlocks the Evolutionary Inventory", async () => {
    await fixture(async () => {
      expect(await findEvolutionarySession(userId)).toBe(passId);
    });
  });

  test("preserves an existing PSY-5 attempt", async () => {
    await fixture(
      async () => {
        const attempt = await beginAttempt(userId);

        expect(attempt.id).toBe(attemptId);
        expect(attempt.session_id).toBe("cs_test_previous");
      },
      { priorAttempt: true },
    );
  });

  test("refunded pass does not unlock either assessment", async () => {
    await fixture(
      async () => {
        expect(await findPsy5Session(userId)).toBeNull();
        expect(await findEvolutionarySession(userId)).toBeNull();
      },
      { refunded: true },
    );
  });

  test("disabled feature preserves existing database behavior", async () => {
    await fixture(
      async (state) => {
        expect(await findPsy5Session(userId)).toBeNull();
        expect(await findEvolutionarySession(userId)).toBeNull();
        expect(state.passQueries).toBe(0);
      },
      { enabled: false },
    );
  });
});
