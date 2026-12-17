import { describe, expect, test } from "bun:test";
import { startDossierCheckout, confirmDossierCheckout } from "./checkout.server";
import type { DossierAccessCheckout } from "./storage.server";

const userId = "00000000-0000-4000-8000-000000000001";
const otherUser = "00000000-0000-4000-8000-000000000002";

type Session = Record<string, unknown>;

function makeSession(id: string, product: string, amount: number, promotions = false): Session {
  return {
    id,
    livemode: false,
    mode: "payment",
    status: "open",
    currency: "usd",
    amount_subtotal: amount,
    amount_total: amount,
    total_details: { amount_discount: 0 },
    payment_status: "unpaid",
    client_reference_id: userId,
    metadata: {
      product,
      user_id: userId,
    },
    client_secret: "fixture-client-secret",
    allow_promotion_codes: promotions,
    payment_intent: null,
  };
}

function completeSession(session: Session): Session {
  const total = session["amount_total"];

  return {
    ...session,
    status: "complete",
    payment_status: "paid",
    payment_intent: {
      id: "pi_fixture",
      status: "succeeded",
      amount_received: total,
      currency: "usd",
      livemode: false,
      metadata: session["metadata"],
      latest_charge: {
        id: "ch_fixture",
        payment_intent: "pi_fixture",
        paid: true,
        captured: true,
        amount: total,
        amount_captured: total,
        refunded: false,
        amount_refunded: 0,
        disputed: false,
        currency: "usd",
        livemode: false,
      },
    },
  };
}

async function withFixture(
  run: (state: {
    created: number;
    expired: number;
    failWrites: boolean;
    grantPsy5: () => void;
    complete: (id: string) => void;
    processing: (id: string) => void;
  }) => Promise<void>,
) {
  const originalFetch = globalThis.fetch;

  const keys = [
    "SUPABASE_URL",
    "SUPABASE_PUBLISHABLE_KEY",
    "SUPABASE_SERVICE_ROLE_KEY",
    "STRIPE_SECRET_KEY",
    "STRIPE_PUBLISHABLE_KEY",
    "VERCEL_ENV",
  ] as const;

  const previous = keys.map((key) => process.env[key]);
  const rows: DossierAccessCheckout[] = [];
  const sessions = new Map<string, Session>();

  let ownsPsy5 = false;

  const state = {
    created: 0,
    expired: 0,
    failWrites: false,

    grantPsy5() {
      ownsPsy5 = true;

      sessions.set(
        "cs_test_psy5",
        completeSession(makeSession("cs_test_psy5", "comprehensive-psy5-inventory", 400)),
      );
    },

    complete(id: string) {
      const session = sessions.get(id);

      if (!session) throw new Error("Unknown fixture session.");

      sessions.set(id, completeSession(session));
    },

    processing(id: string) {
      const session = sessions.get(id);

      if (!session) throw new Error("Unknown fixture session.");

      session["status"] = "complete";
      session["payment_status"] = "unpaid";
    },
  };

  try {
    process.env["SUPABASE_URL"] = "https://fixture.supabase.co";
    process.env["SUPABASE_PUBLISHABLE_KEY"] = "fixture";
    process.env["SUPABASE_SERVICE_ROLE_KEY"] = "fixture";
    process.env["STRIPE_SECRET_KEY"] = "sk_" + "test_fixture";
    process.env["STRIPE_PUBLISHABLE_KEY"] = "pk_" + "test_fixture";
    process.env["VERCEL_ENV"] = "preview";

    globalThis.fetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
      const url = new URL(String(input));
      const name = url.pathname.split("/").at(-1);

      if (url.origin === "https://api.stripe.com") {
        if (init?.method === "POST" && name === "sessions") {
          const form = new URLSearchParams(String(init.body));

          if (
            form.get("client_reference_id") !== userId ||
            !new Headers(init.headers).get("Idempotency-Key")
          )
            throw new Error("Missing checkout protections.");

          const id = "cs_test_new" + ++state.created;

          const session = makeSession(
            id,
            form.get("metadata[product]") ?? "",
            Number(form.get("line_items[0][price_data][unit_amount]")),
            form.get("allow_promotion_codes") === "true",
          );

          sessions.set(id, session);
          return Response.json(session);
        }

        if (init?.method === "POST" && name === "expire") {
          const id = url.pathname.split("/").at(-2) ?? "";
          const session = sessions.get(id);

          if (!session || session["status"] !== "open") return new Response(null, { status: 400 });

          session["status"] = "expired";
          state.expired++;

          return Response.json(session);
        }

        const session = sessions.get(name ?? "");

        return session ? Response.json(session) : new Response(null, { status: 404 });
      }

      if (url.origin !== "https://fixture.supabase.co")
        throw new Error("Unexpected external request.");

      if (name === "dossier_access_checkouts") {
        if (init?.method === "POST") {
          if (state.failWrites) return new Response(null, { status: 503 });

          const row = JSON.parse(String(init.body)) as DossierAccessCheckout;

          if (!rows.some((item) => item.session_id === row.session_id)) rows.push(row);

          return new Response(null, { status: 201 });
        }

        return Response.json(
          rows.filter((row) => url.searchParams.get("user_id") === "eq." + row.user_id),
        );
      }

      if (name === "psy5_purchases" && ownsPsy5) {
        return Response.json([
          {
            user_id: userId,
            session_id: "cs_test_psy5",
          },
        ]);
      }

      if (
        name === "psy5_purchases" ||
        name === "psy5_pending_checkouts" ||
        name === "evolutionary_purchases" ||
        name === "evolutionary_pending_checkouts"
      )
        return Response.json([]);

      throw new Error("Unexpected database request.");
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

async function open(product: "dossier" | "complete-pass" = "complete-pass") {
  const result = await startDossierCheckout(userId, product);

  if (result.alreadyOwned) throw new Error("Unexpected existing ownership.");

  return result;
}

describe("Complete Dossier checkout", () => {
  test("creates a $10 checkout and resumes it without duplication", async () => {
    await withFixture(async (state) => {
      const first = await open();
      const second = await open();

      expect(first.priceCents).toBe(1000);
      expect(second.sessionId).toBe(first.sessionId);
      expect(state.created).toBe(1);
    });
  });

  test("calculates a $6 upgrade for an existing PSY-5 purchase", async () => {
    await withFixture(async (state) => {
      state.grantPsy5();

      expect((await open()).priceCents).toBe(600);
    });
  });

  test("expires outdated checkout when upgrade price changes", async () => {
    await withFixture(async (state) => {
      const first = await open();

      state.grantPsy5();

      const second = await open();

      expect(first.priceCents).toBe(1000);
      expect(second.priceCents).toBe(600);
      expect(second.sessionId).not.toBe(first.sessionId);
      expect(state.expired).toBe(1);
    });
  });

  test("verifies completion and prevents repurchase", async () => {
    await withFixture(async (state) => {
      const checkout = await open();

      expect(await confirmDossierCheckout(userId, checkout.sessionId)).toEqual({ paid: false });

      state.complete(checkout.sessionId);

      expect(await confirmDossierCheckout(userId, checkout.sessionId)).toEqual({ paid: true });

      expect(await startDossierCheckout(userId, "complete-pass")).toEqual({ alreadyOwned: true });

      expect(state.created).toBe(1);
    });
  });

  test("rejects confirmation from another account", async () => {
    await withFixture(async () => {
      const checkout = await open();

      await expect(confirmDossierCheckout(otherUser, checkout.sessionId)).rejects.toThrow();
    });
  });

  test("does not start another checkout while payment is processing", async () => {
    await withFixture(async (state) => {
      const checkout = await open();

      state.processing(checkout.sessionId);

      await expect(startDossierCheckout(userId, "complete-pass")).rejects.toThrow();

      expect(state.created).toBe(1);
    });
  });

  test("retains the $4 individual Dossier offer", async () => {
    await withFixture(async () => {
      expect((await open("dossier")).priceCents).toBe(400);
    });
  });

  test("does not return checkout credentials if storage fails", async () => {
    await withFixture(async (state) => {
      state.failWrites = true;

      await expect(open()).rejects.toThrow();
    });
  });
});
