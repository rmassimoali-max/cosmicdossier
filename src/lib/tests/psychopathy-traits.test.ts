import { describe, expect, test } from "bun:test";
import {
  PSYCHOPATHY_TRAITS_TEST,
  PSYCHOPATHY_DIMENSIONS,
  psychopathyTier,
  scorePsychopathyTraits,
  scorePsychopathyTraitsTest,
  psychopathyTraitsFromScores,
} from "./psychopathy-traits";
import { bandFor, scoreTest, encodeAnswers, decodeAnswers } from "./types";
import { deriveAssessmentPatch, saveAssessmentSchema } from "../saved-assessments-validation";
import { testBySlug, testsInCategory } from "./index";

const items = PSYCHOPATHY_TRAITS_TEST.items;

function answersFor(
  coolness: number,
  instrumentality: number,
  impulsivity: number,
  reactivity: number,
): Record<string, number> {
  const totals = {
    coolness,
    instrumentality,
    impulsivity,
    reactivity,
  };

  const answers: Record<string, number> = {};

  for (const key of PSYCHOPATHY_DIMENSIONS) {
    let remaining = totals[key] - 6;

    for (const item of items.filter((entry) => entry.dimension === key)) {
      const extra = Math.min(remaining, 4);
      const scored = 1 + extra;

      answers[item.id] = item.reverse ? 6 - scored : scored;
      remaining -= extra;
    }
  }

  return answers;
}

describe("Primary vs. Secondary Psychopathy Traits", () => {
  test("contains 24 unique items and eight reverse-scored items", () => {
    expect(items).toHaveLength(24);
    expect(new Set(items.map((item) => item.id)).size).toBe(24);
    expect(items.filter((item) => item.reverse)).toHaveLength(8);

    for (const key of PSYCHOPATHY_DIMENSIONS) {
      const dimension = items.filter((item) => item.dimension === key);
      expect(dimension).toHaveLength(6);
      expect(dimension.filter((item) => item.reverse)).toHaveLength(2);
    }
  });

  test("scores minimum, midpoint, and maximum correctly", () => {
    for (const raw of [6, 18, 30]) {
      const result = scorePsychopathyTraits(answersFor(raw, raw, raw, raw));

      const expected = ((raw - 6) / 24) * 100;

      expect(result.primary.percentage).toBe(expected);
      expect(result.secondary.percentage).toBe(expected);

      for (const subscale of result.subscales) {
        expect(subscale.raw).toBe(raw);
        expect(subscale.percentage).toBe(expected);
      }
    }
  });

  test("calculates core factors from exact subscale totals", () => {
    const result = scorePsychopathyTraits(answersFor(30, 18, 6, 18));

    expect(result.primary.percentage).toBe(75);
    expect(result.secondary.percentage).toBe(25);
  });

  test("applies reverse scoring exactly once", () => {
    const answers = answersFor(6, 6, 6, 6);
    const reversed = items.find((item) => item.reverse)!;

    answers[reversed.id] = 1;

    const result = scorePsychopathyTraits(answers);
    const subscale = result.subscales.find((entry) => entry.key === reversed.dimension);

    expect(subscale?.raw).toBe(10);
    expect(scorePsychopathyTraitsTest(answers)[reversed.dimension]).toBe(17);
  });

  test("identifies all four signatures", () => {
    expect(scorePsychopathyTraits(answersFor(26, 26, 12, 12)).signature).toBe("primary-led");

    expect(scorePsychopathyTraits(answersFor(12, 12, 26, 26)).signature).toBe("secondary-led");

    expect(scorePsychopathyTraits(answersFor(26, 26, 26, 26)).signature).toBe("dual-expression");

    expect(scorePsychopathyTraits(answersFor(12, 12, 12, 12)).signature).toBe("low-baseline");
  });

  test("applies the moderate signature threshold to unrounded factors", () => {
    expect(scorePsychopathyTraits(answersFor(19, 19, 6, 6)).signature).toBe("low-baseline");

    expect(scorePsychopathyTraits(answersFor(19, 20, 6, 6)).signature).toBe("primary-led");
  });

  test("uses descriptive tier boundaries", () => {
    expect(psychopathyTier(34.99)).toBe("Low");
    expect(psychopathyTier(35)).toBe("Mild");
    expect(psychopathyTier(54.99)).toBe("Mild");
    expect(psychopathyTier(55)).toBe("Moderate");
    expect(psychopathyTier(70)).toBe("Elevated");
    expect(psychopathyTier(85)).toBe("Marked");
  });

  test("matches shared interpretation bands for attainable scores", () => {
    for (const dimension of PSYCHOPATHY_TRAITS_TEST.dimensions) {
      for (let raw = 6; raw <= 30; raw++) {
        const percentage = ((raw - 6) / 24) * 100;

        expect(bandFor(dimension, Math.round(percentage)).label).toBe(psychopathyTier(percentage));
      }
    }
  });

  test("reconstructs every attainable saved subscale score", () => {
    for (let raw = 6; raw <= 30; raw++) {
      const answers = answersFor(raw, 36 - raw, 18, raw);

      expect(psychopathyTraitsFromScores(scorePsychopathyTraitsTest(answers))).toEqual(
        scorePsychopathyTraits(answers),
      );
    }
  });

  test("rejects incomplete and invalid answers", () => {
    expect(() => scorePsychopathyTraits({})).toThrow();

    for (const invalid of [0, 6, 2.5, NaN, Infinity]) {
      const answers = answersFor(18, 18, 18, 18);
      answers[items[0]!.id] = invalid;

      expect(() => scorePsychopathyTraits(answers)).toThrow();
      expect(() => scorePsychopathyTraitsTest(answers)).toThrow();
    }
  });

  test("uses the existing registry and Dark Traits category", () => {
    expect(testBySlug("psychopathy-traits")).toBe(PSYCHOPATHY_TRAITS_TEST);

    expect(testsInCategory("Dark Traits")).toContain(PSYCHOPATHY_TRAITS_TEST);
  });

  test("preserves the existing assessment and dossier contract", () => {
    const scores = scoreTest(PSYCHOPATHY_TRAITS_TEST, answersFor(30, 18, 6, 18));

    expect(scores).toEqual({
      coolness: 100,
      instrumentality: 50,
      impulsivity: 0,
      reactivity: 50,
    });

    const validated = saveAssessmentSchema.parse({
      assessmentSlug: "psychopathy-traits",
      scores,
    });

    expect(deriveAssessmentPatch(validated)).toEqual({
      assessmentResults: {
        "psychopathy-traits": scores,
      },
    });
  });

  test("rejects malformed saved assessment scores", () => {
    const valid = {
      coolness: 100,
      instrumentality: 50,
      impulsivity: 0,
      reactivity: 50,
    };

    for (const scores of [
      {},
      { coolness: 100 },
      { ...valid, coolness: 1 },
      { ...valid, reactivity: 101 },
      { ...valid, impulsivity: 2.5 },
      { ...valid, primary: 75 },
    ]) {
      expect(
        saveAssessmentSchema.safeParse({
          assessmentSlug: "psychopathy-traits",
          scores,
        }).success,
      ).toBe(false);
    }
  });

  test("round-trips shareable assessment answers", () => {
    const answers = answersFor(26, 12, 18, 30);

    expect(
      decodeAnswers(items, encodeAnswers(items, answers), PSYCHOPATHY_TRAITS_TEST.scale),
    ).toEqual(answers);
  });
});
