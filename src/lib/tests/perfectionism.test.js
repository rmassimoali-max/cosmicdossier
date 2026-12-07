import { describe, expect, test } from "bun:test";
import { PERFECTIONISM_TEST as assessment, perfectionismReflection } from "./perfectionism";
import { scoreTest } from "./types";
import { saveAssessmentSchema } from "../saved-assessments-validation";

describe("perfectionism", () => {
  test("balanced dimensions and unique items", () => {
    expect(assessment.items).toHaveLength(36);
    expect(new Set(assessment.items.map((i) => i.id)).size).toBe(36);
    for (const d of assessment.dimensions) {
      const items = assessment.items.filter((i) => i.dimension === d.key);
      expect(items).toHaveLength(6);
      expect(items.filter((i) => i.reverse)).toHaveLength(2);
    }
  });
  test("reverse scoring and independent dimensions", () => {
    const answers = Object.fromEntries(
      assessment.items.map((i) => [
        i.id,
        i.dimension === "standards" ? (i.reverse ? 1 : 5) : i.reverse ? 5 : 1,
      ]),
    );
    const scores = scoreTest(assessment, answers);
    expect(scores.standards).toBe(100);
    expect(scores.mistakes).toBe(0);
    expect(scores.doubts).toBe(0);
    expect(Object.keys(scores)).toHaveLength(6);
    expect(perfectionismReflection(scores)).toContain("flexible striving");
    expect(
      saveAssessmentSchema.safeParse({ assessmentSlug: "perfectionism", scores }).success,
    ).toBe(true);
    expect(assessment.dossierPatch(scores).assessmentResults.perfectionism).toEqual(scores);
  });
  test("incomplete answers are rejected", () => {
    expect(assessment.scoreAnswers({})).toEqual({});
  });
});
