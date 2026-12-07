import { describe, expect, test } from "bun:test";
import { COGNITIVE_FUNCTIONS_TEST as instrument } from "./cognitive-functions";
import { scoreTest, encodeAnswers, decodeAnswers } from "./types";
import {
  compareCognitiveStacks,
  cognitiveFunctionReflection,
  leadingCognitiveComparisons,
} from "../cognitive-function-reflection";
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

describe("theoretical stack comparison", () => {
  const example = { Fi: 97, Fe: 91, Si: 81, Ni: 75, Ne: 75, Ti: 75, Te: 50, Se: 47 };
  test("compares all sixteen types without changing scores", () => {
    const original = { ...example };
    const candidates = compareCognitiveStacks(example);
    expect(candidates).toHaveLength(16);
    expect(new Set(candidates.map((candidate) => candidate.type)).size).toBe(16);
    expect(candidates[0].type).toBe("INFP");
    expect(
      candidates.every(
        (candidate, index) => index === 0 || candidate.fit <= candidates[index - 1].fit,
      ),
    ).toBe(true);
    expect(example).toEqual(original);
  });
  test("near ties at the cutoff remain visible", () => {
    expect(leadingCognitiveComparisons(example).map((candidate) => candidate.type)).toEqual([
      "INFP",
      "ESFJ",
      "ISFJ",
      "INFJ",
    ]);
  });
  test("flat profiles tie rather than imply meaningful differences", () => {
    const candidates = compareCognitiveStacks(
      Object.fromEntries(Object.keys(example).map((key) => [key, 50])),
    );
    expect(new Set(candidates.map((candidate) => candidate.fit)).size).toBe(1);
  });
  test("invalid or missing scores do not generate comparisons", () => {
    expect(compareCognitiveStacks(undefined)).toEqual([]);
    expect(compareCognitiveStacks({ Fi: 97 })).toEqual([]);
    expect(compareCognitiveStacks({ ...example, Fi: 101 })).toEqual([]);
    expect(cognitiveFunctionReflection(example, "constructor")).not.toContain("conventional model");
  });
});
