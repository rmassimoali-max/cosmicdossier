import { z } from "zod";
import { SCHEMA_MODES_SLUG, schemaModesFromScores } from "./tests/schema-modes";

const completionSchema = z.object({
  id: z.string().uuid(),
  createdAt: z.string().datetime(),
  scores: z.record(z.number()),
  saved: z.boolean(),
});

export type SchemaModesCompletion = z.infer<typeof completionSchema>;

// Do not restore a different account's or guest's answers when signing in.
export function schemaModesStorageKey(accountId: string | null, person: 1 | 2) {
  return `cosmic-${SCHEMA_MODES_SLUG}-v1:${accountId ?? "guest"}:${person}`;
}

export function createSchemaModesCompletion(scores: Record<string, number>): SchemaModesCompletion {
  schemaModesFromScores(scores);
  return { id: crypto.randomUUID(), createdAt: new Date().toISOString(), scores, saved: false };
}

export function readSchemaModesCompletion(key: string): SchemaModesCompletion | null {
  try {
    const raw = localStorage.getItem(key + ":completion");
    if (!raw) return null;
    const result = completionSchema.parse(JSON.parse(raw));
    schemaModesFromScores(result.scores);
    return result;
  } catch {
    return null;
  }
}

export function writeSchemaModesCompletion(key: string, completion: SchemaModesCompletion) {
  try {
    localStorage.setItem(key + ":completion", JSON.stringify(completion));
  } catch {
    // Results and in-memory saving remain usable if storage is disabled.
  }
}

export function sameSchemaModeScores(a: Record<string, number>, b: Record<string, number>) {
  return (
    Object.keys(a).length === Object.keys(b).length &&
    Object.entries(a).every(([key, score]) => b[key] === score)
  );
}
