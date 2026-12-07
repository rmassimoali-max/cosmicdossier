import { describe, expect, test } from "bun:test";
import { COGNITIVE_FUNCTIONS_TEST as instrument } from "./cognitive-functions";
import { scoreTest, encodeAnswers, decodeAnswers } from "./types";
import { cognitiveFunctionReflection } from "../cognitive-function-reflection";
import { saveAssessmentSchema } from "../saved-assessments-validation";
import { buildProfile } from "../profile";
import { integratedRead } from "../integrated-read";

const answers = (value) =>
  Object.fromEntries(instrument.items.map((item) => [item.id, item.reverse ? 6 - value : value]));

describe("cognitive functions", () => {
  test("64 unique items with eight balanced dimensions", () => {
    expect(instrument.items).toHaveLength(64);
    expect(new Set(instrument.items.map((item) => item.id)).size).toBe(64);
    expect(instrument.dimensions).toHaveLength(8);
    for (const dim of instrument.dimensions) {
      const items = instrument.items.filter((item) => item.dimension === dim.key);
      expect(items).toHaveLength(8);
      expect(items.filter((item) => item.reverse)).toHaveLength(2);
    }
  });
  test("independent endpoints and midpoint", () => {
    for (const [value, expected] of [
      [1, 0],
      [3, 50],
      [5, 100],
    ]) {
      expect(Object.values(scoreTest(instrument, answers(value)))).toEqual(Array(8).fill(expected));
    }
    const input = answers(1);
    for (const item of instrument.items.filter((item) => item.dimension === "Ni")) {
      input[item.id] = item.reverse ? 1 : 5;
    }
    expect(scoreTest(instrument, input)).toMatchObject({ Ni: 100, Ne: 0, Fe: 0 });
  });
  test("rejects incomplete or invalid answers", () => {
    expect(scoreTest(instrument, {})).toEqual({});
    expect(scoreTest(instrument, { ...answers(3), [instrument.items[0].id]: 6 })).toEqual({});
  });
  test("local encoding and account score validation", () => {
    const input = answers(3);
    expect(
      decodeAnswers(instrument.items, encodeAnswers(instrument.items, input), instrument.scale),
    ).toEqual(input);
    expect(
      saveAssessmentSchema.safeParse({
        assessmentSlug: instrument.slug,
        scores: scoreTest(instrument, input),
      }).success,
    ).toBe(true);
    expect(
      saveAssessmentSchema.safeParse({ assessmentSlug: instrument.slug, scores: { Ni: 50 } })
        .success,
    ).toBe(false);
  });
  test("type comparison never changes independent scores", () => {
    const scores = scoreTest(instrument, answers(5));
    expect(cognitiveFunctionReflection(scores, "INFJ")).toContain("Ni, Fe, Ti, Se");
    expect(cognitiveFunctionReflection(scores, "INFJ")).toContain(
      "neither confirms nor invalidates",
    );
    expect(cognitiveFunctionReflection(scores, "UNKNOWN")).not.toContain("conventional model");
    expect(cognitiveFunctionReflection({ Ni: 100 }, "INFJ")).toBeUndefined();
    expect(Object.values(scores)).toEqual(Array(8).fill(100));
  });
  test("standalone evidence enters dossier synthesis", () => {
    const profile = buildProfile({
      name: "Example",
      assessmentResults: { [instrument.slug]: scoreTest(instrument, answers(5)) },
    });
    expect(profile.psychometricDomainCount).toBe(1);
    expect(integratedRead(profile)).toContain("broad endorsement across all eight preferences");
  });
});
