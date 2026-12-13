import { describe, expect, test } from "bun:test";
import { deriveAssessmentPatch, saveAssessmentSchema } from "../saved-assessments-validation";

describe("narcissistic dynamics persistence", () => {
  const input = {
    assessmentSlug: "narcissistic-dynamics",
    scores: {
      grandiose: 22,
      vulnerable: 56,
      communal: 41,
    },
  };

  test("accepts valid subtype scores and derives the dossier patch", () => {
    const validated = saveAssessmentSchema.parse(input);

    expect(deriveAssessmentPatch(validated)).toEqual({
      assessmentResults: {
        "narcissistic-dynamics": input.scores,
      },
    });
  });

  test("rejects incomplete, unattainable and unexpected scores", () => {
    for (const scores of [
      { grandiose: 22, vulnerable: 56 },
      { ...input.scores, grandiose: 1 },
      { ...input.scores, extra: 50 },
      { ...input.scores, vulnerable: 101 },
    ]) {
      expect(saveAssessmentSchema.safeParse({ ...input, scores }).success).toBe(false);
    }
  });
});
