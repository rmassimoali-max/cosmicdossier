// Local browser-test fixture only: no real Supabase requests or credentials.
const fixtureOrigin = "https://signout-fixture.invalid";
const account = { id: "00000000-0000-4000-8000-000000000001", email: "fixture@example.test" };
const access = "fixture-access-token";
let signedIn = false;
const fetchOriginal = globalThis.fetch;

globalThis.fetch = async (input, init) => {
  const url = new URL(input instanceof Request ? input.url : input);
  if (url.origin !== fixtureOrigin) return fetchOriginal(input, init);
  const headers = new Headers(init?.headers ?? (input instanceof Request ? input.headers : {}));
  const authorized = signedIn && headers.get("Authorization") === `Bearer ${access}`;

  if (url.pathname === "/auth/v1/token" && url.searchParams.get("grant_type") === "password") {
    signedIn = true;
    return Response.json({
      access_token: access,
      refresh_token: "fixture-refresh-token",
      expires_in: 3600,
    });
  }
  if (url.pathname === "/auth/v1/user" && authorized) return Response.json(account);
  if (url.pathname === "/auth/v1/logout" && authorized) {
    signedIn = false;
    return Response.json({});
  }
  return Response.json({ message: "Not authorized by browser-test fixture" }, { status: 401 });
};
