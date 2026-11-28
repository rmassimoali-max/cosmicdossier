import { issueFreshAuthFlow } from "./deletion-fresh-auth-issue.server";
import { requireFreshAuthRequest } from "./deletion-fresh-auth-request-guard.server";
import { resolveFreshAuthOriginalSession } from "./deletion-fresh-auth-session.server";
import { createFreshAuthCsrf } from "./deletion-fresh-auth-csrf.server";
import { createFreshAuthRateReservation } from "./deletion-fresh-auth-rate.server";
import type { DeletionSqlExecutor } from "./deletion-store.server";

// Staged composition only. All configuration and the access token must be
// supplied by the trusted server boundary, never by request JSON.
export async function issueGuardedFreshAuthFlow(input: {
  request: Request;
  expectedOrigin: string;
  csrfKey: string;
  auth: Parameters<typeof resolveFreshAuthOriginalSession>[0];
  store: Parameters<typeof issueFreshAuthFlow>[0]["store"];
  rateDb: DeletionSqlExecutor;
}) {
  const identity = await resolveFreshAuthOriginalSession(input.auth);
  const csrf = createFreshAuthCsrf({ key: input.csrfKey, ...identity });
  await requireFreshAuthRequest({
    request: input.request,
    expectedOrigin: input.expectedOrigin,
    verifyCsrf: csrf.verify,
    reserveAttempt: createFreshAuthRateReservation(input.rateDb, identity.userId),
  });
  // Reverification must not switch the identity that was rate limited.
  return issueFreshAuthFlow({
    auth: input.auth,
    store: {
      async issue(flow) {
        if (flow.userId !== identity.userId || flow.sessionId !== identity.sessionId) {
          throw new Error("Fresh authentication identity changed.");
        }
        return input.store.issue(flow);
      },
    },
  });
}
