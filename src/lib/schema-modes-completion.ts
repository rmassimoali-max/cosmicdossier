import { SCHEMA_MODES_SLUG } from "./tests/schema-modes";
import {
  assessmentStorageKey,
  createAssessmentCompletion,
  readAssessmentCompletion,
  sameAssessmentScores,
  writeAssessmentCompletion,
  type AssessmentCompletion,
} from "./assessment-completion";

export type SchemaModesCompletion = AssessmentCompletion;
export const schemaModesStorageKey = (accountId: string | null, person: 1 | 2) =>
  assessmentStorageKey(SCHEMA_MODES_SLUG, accountId, person);
export const createSchemaModesCompletion = (scores: Record<string, number>) =>
  createAssessmentCompletion(SCHEMA_MODES_SLUG, scores);
export const readSchemaModesCompletion = (key: string) =>
  readAssessmentCompletion(SCHEMA_MODES_SLUG, key);
export const writeSchemaModesCompletion = writeAssessmentCompletion;
export const sameSchemaModeScores = sameAssessmentScores;
