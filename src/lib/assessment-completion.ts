import { z } from "zod";
import { SCHEMA_MODES_SLUG, schemaModesFromScores } from "./tests/schema-modes";
import {
  MACHIAVELLIAN_STRATEGY_SLUG,
  machiavellianStrategyFromScores,
} from "./tests/machiavellian-strategy";

const completionSchema = z.object({
  id: z.string().uuid(),
  createdAt: z.string().datetime(),
  scores: z.record(z.number()),
  saved: z.boolean(),
});

export type AssessmentCompletion = z.infer<typeof completionSchema>;
export function usesAssessmentCompletion(slug: string) {
  return slug === SCHEMA_MODES_SLUG || slug === MACHIAVELLIAN_STRATEGY_SLUG;
}
function validateScores(slug: string, scores: Record<string, number>) {
  if (slug === SCHEMA_MODES_SLUG) schemaModesFromScores(scores);
  else if (slug === MACHIAVELLIAN_STRATEGY_SLUG) machiavellianStrategyFromScores(scores);
  else throw new RangeError("Unsupported automatic assessment completion.");
}

// Keep legacy Schema Modes keys unchanged and prevent cross-account restoration.
export function assessmentStorageKey(slug: string, accountId: string | null, person: 1 | 2) {
  return `cosmic-${slug}-v1:${accountId ?? "guest"}:${person}`;
}
export function createAssessmentCompletion(
  slug: string,
  scores: Record<string, number>,
): AssessmentCompletion {
  validateScores(slug, scores);
  return { id: crypto.randomUUID(), createdAt: new Date().toISOString(), scores, saved: false };
}
export function readAssessmentCompletion(slug: string, key: string): AssessmentCompletion | null {
  try {
    const raw = localStorage.getItem(key + ":completion");
    if (!raw) return null;
    const result = completionSchema.parse(JSON.parse(raw));
    validateScores(slug, result.scores);
    return result;
  } catch {
    return null;
  }
}
export function writeAssessmentCompletion(key: string, completion: AssessmentCompletion) {
  try {
    localStorage.setItem(key + ":completion", JSON.stringify(completion));
  } catch {
    // Results and in-memory saving remain usable if storage is disabled.
  }
}
export function sameAssessmentScores(a: Record<string, number>, b: Record<string, number>) {
  return (
    Object.keys(a).length === Object.keys(b).length &&
    Object.entries(a).every(([key, score]) => b[key] === score)
  );
}
