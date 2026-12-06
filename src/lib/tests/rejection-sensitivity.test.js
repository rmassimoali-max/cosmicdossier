import { describe, expect, test } from "bun:test";
import { REJECTION_SENSITIVITY_TEST as instrument } from "./rejection-sensitivity";
import { scoreTest, encodeAnswers, decodeAnswers } from "./types";
import { saveAssessmentSchema } from "../saved-assessments-validation";
import { buildProfile } from "../profile";
import { integratedRead } from "../integrated-read";

const answers = (concern, expectancy) =>
  Object.fromEntries(
    instrument.items.map((item) => [item.id, item.dimension === "concern" ? concern : expectancy]),
  );

describe("rejection sensitivity", () => {
  test("18 balanced pairs with unique IDs", () => {
    expect(instrument.items).toHaveLength(36);
    expect(new Set(instrument.items.map((item) => item.id)).size).toBe(36);
    expect(instrument.items.filter((item) => item.dimension === "concern")).toHaveLength(18);
  });

  test("scores endpoints and asymmetric responses", () => {
    expect(scoreTest(instrument, answers(1, 1))).toEqual({ concern: 0, expectancy: 0, overall: 0 });
    expect(scoreTest(instrument, answers(6, 6))).toEqual({
      concern: 100,
      expectancy: 100,
      overall: 100,
    });
    expect(scoreTest(instrument, answers(6, 1))).toEqual({
      concern: 100,
      expectancy: 0,
      overall: 14,
    });
  });

  test("averages products within scenarios rather than multiplying means", () => {
    const input = answers(6, 1);
    for (let i = 10; i <= 18; i++) {
      input[`rs${i}c`] = 1;
      input[`rs${i}e`] = 6;
    }
    expect(scoreTest(instrument, input)).toEqual({ concern: 50, expectancy: 50, overall: 14 });
  });

  test("rejects incomplete and invalid responses", () => {
    expect(scoreTest(instrument, {})).toEqual({});
    expect(scoreTest(instrument, answers(7, 1))).toEqual({});
  });

  test("round trips local answers and validates saved scores", () => {
    const input = answers(6, 1);
    expect(
      decodeAnswers(instrument.items, encodeAnswers(instrument.items, input), instrument.scale),
    ).toEqual(input);
    const scores = scoreTest(instrument, input);
    expect(
      saveAssessmentSchema.safeParse({ assessmentSlug: instrument.slug, scores }).success,
    ).toBe(true);
    expect(
      saveAssessmentSchema.safeParse({ assessmentSlug: instrument.slug, scores: { concern: 100 } })
        .success,
    ).toBe(false);
  });

  test("counts standalone evidence and distinguishes concern from expectancy", () => {
    const profile = buildProfile({
      name: "Example",
      assessmentResults: { [instrument.slug]: scoreTest(instrument, answers(6, 1)) },
    });
    expect(profile.psychometricDomainCount).toBe(1);
    expect(integratedRead(profile)).toContain(
      "Elevated concern alongside lower rejection expectancy",
    );
    expect(integratedRead(buildProfile({ name: "Example", mbti: "INFJ" }))).not.toContain(
      "rejection reflection",
    );
  });
});
