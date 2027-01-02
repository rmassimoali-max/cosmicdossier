// Free assessment attempt journal. Each submission owns a stable UUID, independent
// of scores or slug. The same UUID is also the saved_assessments primary key.
import { z } from "zod";
import {
  assessmentStorageKey,
  createAssessmentCompletion,
  readAssessmentCompletion,
  writeAssessmentCompletion,
  type AssessmentCompletion,
} from "./assessment-completion";
import { saveAssessmentSchema, deriveAssessmentPatch } from "./saved-assessments-validation";
import { testBySlug } from "./tests";
import type { PersonInput, SessionState } from "./session";
import { sameAssessmentScores } from "./assessment-completion";

const prefix = "cosmic-assessment-attempt-v1:";
export const assessmentAttemptsEvent = "cosmic-assessment-attempts";
export const assessmentAttemptsQueuedEvent = "cosmic-assessment-attempt-queued";
const schema = z.object({
  id: z.string().uuid(),
  createdAt: z.string().datetime(),
  slug: z.string(),
  accountId: z.string().uuid().nullable(),
  person: z.union([z.literal(1), z.literal(2)]),
  scores: z.record(z.number().finite()),
  displayLabel: z.string(),
  sourceLabel: z.string(),
  dossierSaved: z.boolean(),
  cloudSaved: z.boolean(),
});
export type AssessmentAttempt = z.infer<typeof schema>;

// Storage may be disabled; keep the current document usable in that case.
const memory = new Map<string, AssessmentAttempt>();
function readOne(raw: string | null) {
  try {
    const attempt = schema.parse(JSON.parse(raw ?? "null"));
    return saveAssessmentSchema.safeParse({
      assessmentSlug: attempt.slug,
      scores: attempt.scores,
    }).success
      ? attempt
      : null;
  } catch {
    return null;
  }
}

export function listAssessmentAttempts(): AssessmentAttempt[] {
  const all = new Map(memory);
  try {
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (!key?.startsWith(prefix)) continue;
      const attempt = readOne(localStorage.getItem(key));
      if (attempt && key === prefix + attempt.id) all.set(attempt.id, attempt);
    }
  } catch {
    // In-memory attempts remain available.
  }
  for (const [id, value] of memory) all.set(id, value);
  return [...all.values()].sort(
    (a, b) => a.createdAt.localeCompare(b.createdAt) || a.id.localeCompare(b.id),
  );
}

export function writeAssessmentAttempt(attempt: AssessmentAttempt) {
  try {
    localStorage.setItem(prefix + attempt.id, JSON.stringify(attempt));
    memory.delete(attempt.id);
  } catch {
    // The account write can still proceed when browser storage is unavailable.
    memory.set(attempt.id, attempt);
  }
  window.dispatchEvent(new Event(assessmentAttemptsEvent));
}

export function updateAssessmentAttempt(id: string, patch: Partial<AssessmentAttempt>) {
  const current = listAssessmentAttempts().find((entry) => entry.id === id);
  if (current) {
    const next = { ...current, ...patch };
    writeAssessmentAttempt(next);
    if (attemptIsSaved(next)) {
      const key = assessmentStorageKey(next.slug, next.accountId, next.person);
      const receipt = readAssessmentCompletion(next.slug, key);
      if (receipt?.id === id) writeAssessmentCompletion(key, { ...receipt, saved: true });
    }
  }
}

export function registerAssessmentAttempt(
  slug: string,
  scores: Record<string, number>,
  accountId: string | null,
  person: 1 | 2,
  sourceLabel: string,
  receipt: AssessmentCompletion = createAssessmentCompletion(slug, scores),
) {
  const test = testBySlug(slug);
  if (!test?.dossierPatch) throw new Error("Unsupported assessment.");
  const displayLabel = slug === "dark-triad" ? "Dark Triad (SD3 · 27 items)" : test.name;
  saveAssessmentSchema.parse({ assessmentSlug: slug, scores, displayLabel });
  const previous = listAssessmentAttempts().find((entry) => entry.id === receipt.id);
  if (previous) {
    if (
      previous.slug !== slug ||
      previous.person !== person ||
      previous.accountId !== accountId ||
      !sameAssessmentScores(previous.scores, scores)
    )
      throw new Error("Completion belongs to a different assessment or profile.");
    retryAssessmentAttempts();
    return receipt;
  }
  writeAssessmentAttempt({
    id: receipt.id,
    createdAt: receipt.createdAt,
    slug,
    accountId,
    person,
    scores,
    displayLabel,
    sourceLabel,
    dossierSaved: false,
    cloudSaved: false,
  });
  retryAssessmentAttempts();
  return receipt;
}

export function claimGuestAttempts(accountId: string) {
  // Claim only explicitly completed Person 1 attempts from this new workflow.
  // Person 2 and pre-upgrade local results retain their existing privacy semantics.
  for (const attempt of listAssessmentAttempts()) {
    if (attempt.accountId === null && attempt.person === 1) {
      writeAssessmentAttempt({ ...attempt, accountId, dossierSaved: false });
      // Move the matching latest-answer pointer, never overwrite a newer result.
      const guestKey = assessmentStorageKey(attempt.slug, null, 1);
      const accountKey = assessmentStorageKey(attempt.slug, accountId, 1);
      try {
        const receipt = readAssessmentCompletion(attempt.slug, guestKey);
        const target = readAssessmentCompletion(attempt.slug, accountKey);
        const answers = localStorage.getItem(guestKey);
        if (receipt?.id === attempt.id && answers) {
          if (!target || target.createdAt <= receipt.createdAt) {
            localStorage.setItem(accountKey, answers);
            writeAssessmentCompletion(accountKey, receipt);
            localStorage.removeItem(accountKey + ":draft");
          }
          localStorage.removeItem(guestKey);
          localStorage.removeItem(guestKey + ":completion");
        }
      } catch {
        // The journal still preserves the completed scores and account ownership.
      }
    }
  }
}

export function applyAssessmentAttempt(
  session: SessionState,
  attempt: AssessmentAttempt,
): SessionState {
  const subject = attempt.person === 2 ? session.p2 : session.p1;
  if (!subject) return session;
  const patch = deriveAssessmentPatch({
    assessmentSlug: attempt.slug,
    scores: attempt.scores,
  });
  const next: PersonInput = {
    ...subject,
    ...patch,
    assessmentResults: { ...subject.assessmentResults, ...patch.assessmentResults },
    assessmentSources: { ...subject.assessmentSources, [attempt.slug]: attempt.sourceLabel },
  };
  return {
    ...session,
    ...(attempt.person === 2 ? { p2: next } : { p1: next }),
    dossier: undefined,
  };
}

/** Remove the local history entry and matching latest-result pointer, not the
 * already selected Dossier profile. Do not permit another account's deletion. */
export function discardAssessmentAttempt(id: string, accountId: string | null) {
  const entry = listAssessmentAttempts().find(
    (attempt) => attempt.id === id && attempt.accountId === accountId,
  );
  if (!entry) return;
  memory.delete(id);
  try {
    localStorage.removeItem(prefix + id);
    const key = assessmentStorageKey(entry.slug, accountId, entry.person);
    if (readAssessmentCompletion(entry.slug, key)?.id === id) {
      localStorage.removeItem(key);
      localStorage.removeItem(key + ":completion");
    }
  } catch {
    // Browser storage may already be unavailable.
  }
  window.dispatchEvent(new Event(assessmentAttemptsEvent));
}

export function attemptNeedsCloud(attempt: AssessmentAttempt) {
  return Boolean(attempt.accountId && attempt.person === 1 && !attempt.cloudSaved);
}

export function attemptIsSaved(attempt: AssessmentAttempt) {
  return attempt.dossierSaved && !attemptNeedsCloud(attempt);
}

export function retryAssessmentAttempts() {
  window.dispatchEvent(new Event(assessmentAttemptsQueuedEvent));
}
