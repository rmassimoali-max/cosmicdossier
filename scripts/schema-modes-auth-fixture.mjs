// Local-only account fixture. No real account credentials or database requests.
const origin = "https://schema-modes-fixture.invalid";
const account = { id: "00000000-0000-4000-8000-000000000001", email: "fixture@example.test" };
let dossier = null;
const saved = [];
const assessmentSlug = process.env.FIXTURE_ASSESSMENT_SLUG || "schema-modes";
let simulateLostResponse = true;
let simulateUnavailable = process.env.FIXTURE_FAIL_FIRST_SAVE === "1";
const originalFetch = globalThis.fetch;

globalThis.fetch = async (input, init) => {
  const url = new URL(input instanceof Request ? input.url : input);
  if (url.origin !== origin) return originalFetch(input, init);
  const headers = new Headers(init?.headers ?? (input instanceof Request ? input.headers : {}));
  if (headers.get("Authorization") !== "Bearer fixture-schema-modes") {
    return Response.json({ message: "Unauthorized" }, { status: 401 });
  }
  const method = init?.method ?? "GET";
  if (url.pathname === "/auth/v1/user") return Response.json(account);
  if (url.pathname === "/rest/v1/saved_assessments") {
    if (method === "GET") {
      const id = url.searchParams.get("id");
      return Response.json(
        id ? saved.filter((row) => "eq." + row.id === id) : [...saved].reverse(),
      );
    }
    if (method === "POST") {
      const body = JSON.parse(init.body);
      if (body.user_id !== account.id || !body.id || body.assessment_slug !== assessmentSlug) {
        return Response.json({ message: "Invalid record" }, { status: 400 });
      }
      if (saved.some((row) => row.id === body.id)) {
        return Response.json({ message: "Duplicate primary key" }, { status: 409 });
      }
      if (simulateUnavailable) {
        simulateUnavailable = false;
        return Response.json({ message: "Temporarily unavailable" }, { status: 503 });
      }
      const row = {
        ...body,
        created_at: body.created_at ?? new Date().toISOString(),
        source_label: body.source_label ?? null,
      };
      saved.push(row);
      if (simulateLostResponse) {
        simulateLostResponse = false;
        // The insert succeeded but the client did not receive its response.
        return Response.json({ message: "Lost response" }, { status: 503 });
      }
      return Response.json([row]);
    }
  }
  if (url.pathname === "/rest/v1/dossier_state") {
    if (method === "GET") return Response.json(dossier ? [dossier] : []);
    const body = JSON.parse(init.body);
    if (method === "POST" && !dossier) dossier = { state: body.state, revision: body.revision };
    else if (method === "PATCH" && url.searchParams.get("revision") === "eq." + dossier?.revision)
      dossier = { state: body.state, revision: body.revision };
    else return Response.json([]);
    return Response.json([{ revision: dossier.revision }]);
  }
  return Response.json({ message: "Unexpected fixture request" }, { status: 404 });
};
