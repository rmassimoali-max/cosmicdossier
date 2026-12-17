import { describe, expect, test } from "bun:test";
import {
  claimLegacyDossierPurchase,
  readAccountDossierAccess,
  readAccountDossierUnlock,
} from "./access.server";
import type { DossierAccessCheckout } from "./storage.server";

const userId = "00000000-0000-4000-8000-000000000001";
const otherUser = "00000000-0000-4000-8000-000000000002";

function receipt(
  sessionId: string,
  product: string,
  total = 400,
  legacy = false,
  refunded = false,
) {
  const metadata = {
    product,
    ...(legacy ? {} : { user_id: userId }),
  };

  return {
    id: sessionId,
    livemode: false,
    mode: "payment",
    status: "complete",
    currency: "usd",
    amount_subtotal: total,
    amount_total: total,
    total_details: { amount_discount: 0 },
    payment_status: "paid",
    client_reference_id: legacy ? null : userId,
    metadata,
    customer_details: {
      email: "owner@example.com",
    },
    payment_intent: {
      id: "pi_fixture",
      status: "succeeded",
      amount_received: total,
      currency: "usd",
      livemode: false,
      metadata: legacy ? {} : metadata,
      latest_charge: {
        id: "ch_fixture",
        payment_intent: "pi_fixture",
        paid: true,
        captured: true,
        amount: total,
        amount_captured: total,
        amount_refunded: refunded ? total : 0,
        refunded,
        disputed: false,
        currency: "usd",
        livemode: false,
      },
    },
  };
}

interface Options {
  pass?: boolean;
  refundedPsy5?: boolean;
  outage?: boolean;
}

async function withFixture(
  run: (fixture: { rows: DossierAccessCheckout[]; stripeCalls: string[] }) => Promise<void>,
  options: Options = {},
) {
  const originalFetch = globalThis.fetch;

  const keys = [
    "SUPABASE_URL",
    "SUPABASE_PUBLISHABLE_KEY",
    "SUPABASE_SERVICE_ROLE_KEY",
    "STRIPE_SECRET_KEY",
    "VERCEL_ENV",
    "COMPLETE_DOSSIER_ENABLED",
  ] as const;

  const previous = keys.map((key) => process.env[key]);

  const rows: DossierAccessCheckout[] = options.pass
    ? [
        {
          session_id: "cs_test_pass",
          user_id: userId,
          product: "complete-pass",
          source: "account_checkout",
          expected_subtotal_cents: 600,
        },
      ]
    : [];

  const stripeCalls: string[] = [];

  const history: Record<string, string[]> = {
    psy5_purchases: ["cs_test_psy5"],
    psy5_pending_checkouts: ["cs_test_psy5"],
    evolutionary_purchases: [],
    evolutionary_pending_checkouts: ["cs_test_evolutionary"],
  };

  const receipts: Record<string, unknown> = {
    cs_test_psy5: receipt(
      "cs_test_psy5",
      "comprehensive-psy5-inventory",
      400,
      false,
      options.refundedPsy5 ?? false,
    ),
    cs_test_evolutionary: receipt("cs_test_evolutionary", "evolutionary-personality-inventory"),
    cs_test_legacy: receipt("cs_test_legacy", "cosmic-dossier-unlock", 400, true),
    cs_test_pass: receipt("cs_test_pass", "cosmic-dossier-complete-pass", 600),
  };

  try {
    process.env["SUPABASE_URL"] = "https://fixture.supabase.co";
    process.env["SUPABASE_PUBLISHABLE_KEY"] = "fixture";
    process.env["SUPABASE_SERVICE_ROLE_KEY"] = "fixture";
    process.env["STRIPE_SECRET_KEY"] = "sk_" + "test_fixture";
    process.env["VERCEL_ENV"] = "preview";
    process.env["COMPLETE_DOSSIER_ENABLED"] = "true";

    globalThis.fetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
      const url = new URL(String(input));
      const name = url.pathname.split("/").at(-1);

      if (!name) throw new Error("Invalid fixture request.");

      if (url.origin === "https://api.stripe.com") {
        stripeCalls.push(name);

        const value = receipts[name];

        return value ? Response.json(value) : new Response(null, { status: 404 });
      }

      if (url.origin !== "https://fixture.supabase.co")
        throw new Error("Unexpected external request.");

      if (name === "dossier_access_checkouts") {
        if (init?.method === "POST") {
          const row = JSON.parse(String(init.body)) as DossierAccessCheckout;

          if (!rows.some((item) => item.session_id === row.session_id)) rows.push(row);

          return new Response(null, { status: 201 });
        }

        return Response.json(
          rows.filter((row) => url.searchParams.get("user_id") === "eq." + row.user_id),
        );
      }

      if (options.outage && name === "evolutionary_pending_checkouts") {
        return new Response(null, { status: 503 });
      }

      const sessions = history[name];

      if (!sessions) throw new Error("Unexpected database request.");

      return Response.json(
        url.searchParams.get("user_id") === "eq." + userId
          ? sessions.map((session_id) => ({
              user_id: userId,
              session_id,
            }))
          : [],
      );
    }) as typeof fetch;

    await run({ rows, stripeCalls });
  } finally {
    globalThis.fetch = originalFetch;

    keys.forEach((key, index) => {
      const value = previous[index];

      if (value === undefined) delete process.env[key];
      else process.env[key] = value;
    });
  }
}

describe("Unified Dossier account access", () => {
  test("recognizes existing and completed pending purchases", async () => {
    await withFixture(async ({ stripeCalls }) => {
      const access = await readAccountDossierAccess(userId);

      expect(access.access.psy5).toBe(true);
      expect(access.access.evolutionary).toBe(true);
      expect(access.access.dossier).toBe(false);
      expect(access.upgradePriceCents).toBe(200);

      expect(stripeCalls.filter((id) => id === "cs_test_psy5").length).toBe(1);
    });
  });

  test("refunded purchases provide no upgrade credit", async () => {
    await withFixture(
      async () => {
        const access = await readAccountDossierAccess(userId);

        expect(access.access.psy5).toBe(false);
        expect(access.upgradePriceCents).toBe(600);
      },
      { refundedPsy5: true },
    );
  });

  test("verified pass grants complete access", async () => {
    await withFixture(
      async () => {
        const access = await readAccountDossierAccess(userId);

        expect(access.hasCompleteAccess).toBe(true);
        expect(access.upgradePriceCents).toBe(0);
      },
      { pass: true },
    );
  });

  test("legacy receipt requires matching confirmed email", async () => {
    await withFixture(async ({ rows }) => {
      await expect(
        claimLegacyDossierPurchase(userId, "wrong@example.com", "cs_test_legacy"),
      ).rejects.toThrow();

      expect(rows.length).toBe(0);
    });
  });

  test("legacy recovery is idempotent and cannot change ownership", async () => {
    await withFixture(async ({ rows }) => {
      for (let i = 0; i < 2; i++) {
        await claimLegacyDossierPurchase(userId, "owner@example.com", "cs_test_legacy");
      }

      expect(rows.length).toBe(1);

      await expect(
        claimLegacyDossierPurchase(otherUser, "owner@example.com", "cs_test_legacy"),
      ).rejects.toThrow();

      expect(rows[0]?.user_id).toBe(userId);

      const access = await readAccountDossierAccess(userId);

      expect(access.hasCompleteAccess).toBe(true);
      expect(access.upgradePriceCents).toBe(0);
    });
  });

  test("database failures do not produce misleading price quotes", async () => {
    await withFixture(
      async () => {
        await expect(readAccountDossierAccess(userId)).rejects.toThrow();
      },
      { outage: true },
    );
  });
});

describe("Account-linked Dossier unlock", () => {
  test("a verified pass unlocks the Dossier", async () => {
    await withFixture(
      async () => {
        expect(await readAccountDossierUnlock(userId)).toBe(true);
      },
      { pass: true },
    );
  });

  test("individual assessment purchases do not unlock the Dossier", async () => {
    await withFixture(async ({ stripeCalls }) => {
      expect(await readAccountDossierUnlock(userId)).toBe(false);
      expect(stripeCalls.length).toBe(0);
    });
  });

  test("a restored legacy purchase unlocks the account Dossier", async () => {
    await withFixture(async () => {
      await claimLegacyDossierPurchase(userId, "owner@example.com", "cs_test_legacy");

      expect(await readAccountDossierUnlock(userId)).toBe(true);
    });
  });

  test("disabled account access preserves the guest-only flow", async () => {
    await withFixture(async ({ stripeCalls }) => {
      process.env["COMPLETE_DOSSIER_ENABLED"] = "false";

      expect(await readAccountDossierUnlock(userId)).toBe(false);
      expect(stripeCalls.length).toBe(0);
    });
  });
});
