// Offline test fixture. Never connect to production Supabase or Stripe.
const origin = "https://evolutionary-fixture.invalid";
const account = { id: "00000000-0000-4000-8000-000000000001", email: "fixture@example.test" };
const accessToken = "fixture-evolutionary-access";
const serviceRole = "fixture-evolutionary-storage";
const attempt = {
  user_id: account.id,
  instrument_version: "evolutionary-v1",
  revision: 1,
  page_index: 0,
  responses: {},
  submitted_at: null,
  result: null,
};
let failedStart = false;
const originalFetch = globalThis.fetch;

globalThis.fetch = async (input, init) => {
  const request = new URL(input instanceof Request ? input.url : input);
  if (request.origin !== origin) return originalFetch(input, init);
  const headers = new Headers(init?.headers ?? (input instanceof Request ? input.headers : {}));
  const method = init?.method ?? "GET";
  if (request.pathname === "/auth/v1/signup") return Response.json({ user: account });
  if (
    request.pathname === "/auth/v1/token" &&
    request.searchParams.get("grant_type") === "password"
  ) {
    return Response.json({
      access_token: accessToken,
      refresh_token: "fixture-evolutionary-refresh",
      expires_in: 3600,
    });
  }
  if (
    request.pathname === "/auth/v1/user" &&
    headers.get("Authorization") === `Bearer ${accessToken}`
  ) {
    return Response.json(account);
  }
  if (
    request.pathname === "/rest/v1/evolutionary_attempts" &&
    headers.get("Authorization") === `Bearer ${serviceRole}`
  ) {
    if (method === "POST" && !failedStart) {
      failedStart = true;
      return Response.json({ message: "Fixture storage temporarily unavailable" }, { status: 503 });
    }
    return Response.json([attempt]);
  }
  return Response.json(
    { message: "Not authorized by evolutionary browser-test fixture" },
    { status: 401 },
  );
};
