import { expect, test } from "bun:test";
import { issueGuardedFreshAuthFlow } from "./deletion-fresh-auth-guarded-issue.server";
import { createFreshAuthCsrf } from "./deletion-fresh-auth-csrf.server";
import { FRESH_AUTH_RESERVE_SQL } from "./deletion-fresh-auth-rate.server";

const userId = "11111111-1111-4111-8111-111111111111";
const sessionId = "22222222-2222-4222-8222-222222222222";
const flowId = "a".repeat(64);

function auth(status = 200) {
  const claims = {
    sub: userId,
    session_id: sessionId,
    exp: Math.floor(Date.now() / 1000) + 60,
  };
  return {
    authUrl: "https://example.supabase.co",
    publishableKey: "test",
    accessToken: "e30." + Buffer.from(JSON.stringify(claims)).toString("base64url") + ".sig",
    fetcher: async () =>
      new Response(
        JSON.stringify({
          id: userId,
          email: "test@example.com",
          email_confirmed_at: "2026-01-01T00:00:00Z",
        }),
        { status },
      ),
  };
}

const expectedOrigin = "https://example.com";
const csrfKey = "b".repeat(64);

function fixture({ origin = expectedOrigin, token, reserved = true, rejectSecond = false } = {}) {
  const events = [];
  const provider = auth();
  const fetcher = provider.fetcher;
  const csrf = createFreshAuthCsrf({ key: csrfKey, userId, sessionId });
  const input = {
    request: new Request(expectedOrigin, {
      method: "POST",
      headers: {
        origin,
        host: "example.com",
        "x-csrf-token": token ?? csrf.token,
      },
    }),
    expectedOrigin,
    csrfKey,
    auth: {
      ...provider,
      async fetcher() {
        events.push("verify");
        if (rejectSecond && events.filter((event) => event === "verify").length === 2) {
          return new Response(null, { status: 401 });
        }
        return fetcher();
      },
    },
    rateDb: {
      async query(statement, params) {
        events.push("reserve");
        expect(statement).toBe(FRESH_AUTH_RESERVE_SQL);
        expect(params).toEqual([userId]);
        return { rows: [{ reserved }] };
      },
    },
    store: {
      async issue(flow) {
        events.push("issue");
        expect(flow.userId).toBe(userId);
        expect(flow.sessionId).toBe(sessionId);
        expect(flow.browserBinding).toMatch(/^[0-9a-f]{64}$/);
        return flowId;
      },
    },
  };
  return { input, events };
}

test("guarded issuance verifies identity, reserves and reverifies before storage", async () => {
  const { input, events } = fixture();
  const result = await issueGuardedFreshAuthFlow(input);
  expect(result.flowId).toBe(flowId);
  expect(events).toEqual(["verify", "reserve", "verify", "issue"]);
});

test("invalid origin or CSRF cannot reserve or issue", async () => {
  for (const options of [{ origin: "https://evil.example" }, { token: "c".repeat(64) }]) {
    const { input, events } = fixture(options);
    await expect(issueGuardedFreshAuthFlow(input)).rejects.toThrow();
    expect(events).toEqual(["verify"]);
  }
});

test("rate denial prevents issuance", async () => {
  const { input, events } = fixture({ reserved: false });
  await expect(issueGuardedFreshAuthFlow(input)).rejects.toThrow();
  expect(events).toEqual(["verify", "reserve"]);
});

test("failed reverification prevents issuance after reservation", async () => {
  const { input, events } = fixture({ rejectSecond: true });
  await expect(issueGuardedFreshAuthFlow(input)).rejects.toThrow();
  expect(events).toEqual(["verify", "reserve", "verify"]);
});
