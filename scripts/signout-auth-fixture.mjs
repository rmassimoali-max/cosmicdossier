// Local browser-test fixture only: no real Supabase requests or credentials.
const fixtureOrigin = "https://signout-fixture.invalid";
const account = { id: "00000000-0000-4000-8000-000000000001", email: "fixture@example.test" };
const access = "fixture-access-token";
let signedIn = false;
let dossier = null;
const saved = [
  {
    assessment_slug: "resilience",
    result_version: 1,
    scores: { resilience: 70 },
    display_label: "Resilience",
    source_label: null,
  },
];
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
  if (authorized && url.pathname === "/rest/v1/saved_assessments") return Response.json(saved);
  if (authorized && url.pathname === "/rest/v1/dossier_state") {
    const method = init?.method ?? "GET";
    if (method === "GET") {
      await new Promise((resolve) => setTimeout(resolve, 200));
      return Response.json(dossier ? [dossier] : []);
    }
    const body = JSON.parse(init.body);
    if (method === "POST" && !dossier) dossier = { state: body.state, revision: body.revision };
    else if (method === "PATCH" && url.searchParams.get("revision") === "eq." + dossier?.revision)
      dossier = { state: body.state, revision: body.revision };
    else return Response.json([]);
    return Response.json([{ revision: dossier.revision }]);
  }
  if (url.pathname === "/auth/v1/logout" && authorized) {
    signedIn = false;
    return Response.json({});
  }
  return Response.json({ message: "Not authorized by browser-test fixture" }, { status: 401 });
};
