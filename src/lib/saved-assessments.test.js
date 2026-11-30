import { describe, expect, test } from "bun:test";
import { TESTS } from "./tests";
import { scoreTest } from "./tests/types";
import { deriveAssessmentPatch, saveAssessmentSchema } from "./saved-assessments-validation";

describe("saved assessment compatibility", () => {
  for (const assessment of TESTS) {
    test(assessment.slug + " accepts actual scoring output", () => {
      for (const high of [false, true]) {
        const answers = Object.fromEntries(
          assessment.items.map((item) => [
            item.id,
            high ? (item.choices?.length ?? assessment.scale.max) : assessment.scale.min,
          ]),
        );
        const scores = scoreTest(assessment, answers);
        const input = saveAssessmentSchema.parse({ assessmentSlug: assessment.slug, scores });
        expect(deriveAssessmentPatch(input)).toEqual(assessment.dossierPatch(scores));
      }
    });
  }

  test("rejects browser-supplied ownership and patches", () => {
    const input = { assessmentSlug: "resilience", scores: { resilience: 50 } };
    expect(saveAssessmentSchema.safeParse({ ...input, user_id: "other" }).success).toBe(false);
    expect(saveAssessmentSchema.safeParse({ ...input, dossier_patch: {} }).success).toBe(false);
    expect(saveAssessmentSchema.safeParse({ ...input, scores: { resilience: 101 } }).success).toBe(
      false,
    );
  });
});
