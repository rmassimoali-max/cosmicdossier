// @ts-expect-error Bun provides this module at test runtime.
import { describe, expect, test } from "bun:test";
import { testBySlug } from "./index";
import { decodeAnswers, encodeAnswers, scoreTest, type TestDef } from "./types";
import { deriveAssessmentPatch, saveAssessmentSchema } from "../saved-assessments-validation";

const cases = [
  ["social-anxiety-traits", 24, 4, 6, 5],
  ["self-compassion", 24, 6, 4, 7],
  ["alexithymia", 24, 3, 8, 4],
  ["psychological-flexibility", 36, 6, 6, 7],
  ["defense-mechanisms", 60, 20, 3, 23],
  ["maladaptive-schemas", 90, 18, 5, 23],
] as const;
const answersAt = (def: TestDef, value: number) =>
  Object.fromEntries(def.items.map((item) => [item.id, item.reverse ? 6 - value : value]));

for (const [slug, count, dimensions, perDimension, fields] of cases) {
  describe(slug, () => {
    const def = testBySlug(slug)!;
    test("registered structure, unique items, balanced dimensions and exhaustive bands", () => {
      expect(def.slug).toBe(slug);
      expect(def.items).toHaveLength(count);
      expect(new Set(def.items.map((item) => item.id)).size).toBe(count);
      expect(def.dimensions).toHaveLength(dimensions);
      for (const dim of def.dimensions) {
        expect(def.items.filter((item) => item.dimension === dim.key)).toHaveLength(perDimension);
        for (let score = 0; score <= 100; score++)
          expect(dim.bands.filter((band) => score >= band.min && score <= band.max)).toHaveLength(
            1,
          );
      }
    });
    test("reverse scoring, endpoints, midpoint and score contracts", () => {
      for (const [raw, expected] of [
        [1, 0],
        [3, 50],
        [5, 100],
      ] as const) {
        const answers = answersAt(def, raw);
        const scores = scoreTest(def, answers);
        expect(Object.keys(scores)).toHaveLength(fields);
        for (const dim of def.dimensions) expect(scores[dim.key]).toBe(expected);
        for (const value of Object.values(scores)) expect(value).toBeGreaterThanOrEqual(0);
        for (const value of Object.values(scores)) expect(value).toBeLessThanOrEqual(100);
        if (slug !== "self-compassion")
          expect(Object.values(scores).every((v) => v === expected)).toBe(true);
        const input = { assessmentSlug: slug, scores };
        expect(saveAssessmentSchema.safeParse(input).success).toBe(true);
        expect(deriveAssessmentPatch(input).assessmentResults?.[slug]).toEqual(scores);
        expect(
          saveAssessmentSchema.safeParse({ ...input, scores: { ...scores, extra: 50 } }).success,
        ).toBe(false);
        expect(
          saveAssessmentSchema.safeParse({
            ...input,
            scores: { ...scores, [def.dimensions[0]!.key]: 101 },
          }).success,
        ).toBe(false);
        const incomplete = { ...scores };
        delete incomplete[def.dimensions[0]!.key];
        expect(saveAssessmentSchema.safeParse({ ...input, scores: incomplete }).success).toBe(
          false,
        );
        expect(decodeAnswers(def.items, encodeAnswers(def.items, answers), def.scale)).toEqual(
          answers,
        );
      }
    });
    test("empty answers do not fabricate scores", () => {
      expect(scoreTest(def, {})).toEqual({});
      expect(decodeAnswers(def.items, "v1" + "0".repeat(count), def.scale)).toBeNull();
    });
  });
}

test("self-compassion composite reverses only negative dimensions", () => {
  const def = testBySlug("self-compassion")!;
  const negative = new Set(["judgment", "isolation", "overidentification"]);
  for (const target of [0, 100]) {
    const answers = Object.fromEntries(
      def.items.map((item) => {
        const value = negative.has(item.dimension) === (target === 100) ? 1 : 5;
        return [item.id, item.reverse ? 6 - value : value];
      }),
    );
    const scores = scoreTest(def, answers);
    expect(scores["overall"]).toBe(target);
    expect(scores["judgment"]).toBe(100 - target);
    expect(scores["kindness"]).toBe(target);
  }
});
