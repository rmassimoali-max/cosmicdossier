import { describe, expect, test } from "bun:test";
import {
  NARCISSISTIC_DYNAMICS_TEST,
  NARCISSISTIC_SUBTYPES,
  NARCISSISTIC_TIERS,
  narcissisticTier,
  scoreNarcissisticDynamics,
  scoreNarcissisticDynamicsTest,
  narcissisticDynamicsFromScores,
} from "./narcissistic-dynamics";
import { bandFor, encodeAnswers, decodeAnswers, scoreTest } from "./types";

const items = NARCISSISTIC_DYNAMICS_TEST.items;

function answersFor(
  grandiose: number,
  vulnerable: number,
  communal: number,
): Record<string, number> {
  const answers: Record<string, number> = {};
  const totals = { grandiose, vulnerable, communal };

  for (const key of NARCISSISTIC_SUBTYPES) {
    let remaining = totals[key] - 8;

    for (const item of items.filter((entry) => entry.dimension === key)) {
      const extra = Math.min(remaining, 4);
      answers[item.id] = 1 + extra;
      remaining -= extra;
    }
  }

  return answers;
}

describe("Narcissistic Dynamics & Subtypes", () => {
  test("contains 24 unique items with eight per subtype", () => {
    expect(items).toHaveLength(24);
    expect(new Set(items.map((item) => item.id)).size).toBe(24);
    expect(items.some((item) => item.reverse)).toBe(false);

    for (const key of NARCISSISTIC_SUBTYPES) {
      expect(items.filter((item) => item.dimension === key)).toHaveLength(8);
    }
  });

  test("scores minimum, midpoint, and maximum correctly", () => {
    for (const [raw, mean, percentage] of [
      [8, 1, 0],
      [24, 3, 50],
      [40, 5, 100],
    ]) {
      const result = scoreNarcissisticDynamics(answersFor(raw!, raw!, raw!));

      expect(result.overallIndex).toBe(mean!);

      for (const subtype of result.subtypes) {
        expect(subtype.raw).toBe(raw!);
        expect(subtype.mean).toBe(mean!);
        expect(subtype.percentage).toBe(percentage!);
      }
    }
  });

  test("calculates overall index across all 24 items", () => {
    const result = scoreNarcissisticDynamics(answersFor(34, 26, 15));

    expect(result.overallIndex).toBe(75 / 24);
  });

  test("uses exact tier boundaries", () => {
    expect(narcissisticTier(1)).toBe(NARCISSISTIC_TIERS[0]);
    expect(narcissisticTier(2.24)).toBe(NARCISSISTIC_TIERS[0]);
    expect(narcissisticTier(2.25)).toBe(NARCISSISTIC_TIERS[1]);
    expect(narcissisticTier(3.24)).toBe(NARCISSISTIC_TIERS[1]);
    expect(narcissisticTier(3.25)).toBe(NARCISSISTIC_TIERS[2]);
    expect(narcissisticTier(4.14)).toBe(NARCISSISTIC_TIERS[2]);
    expect(narcissisticTier(4.15)).toBe(NARCISSISTIC_TIERS[3]);
    expect(narcissisticTier(5)).toBe(NARCISSISTIC_TIERS[3]);
  });

  test("all attainable scores match the shared interpretation bands", () => {
    for (const dimension of NARCISSISTIC_DYNAMICS_TEST.dimensions) {
      for (let raw = 8; raw <= 40; raw++) {
        const percentage = Math.round(((raw - 8) / 32) * 100);

        expect(bandFor(dimension, percentage).label).toBe(narcissisticTier(raw / 8));
      }
    }
  });

  test("identifies each primary subtype", () => {
    expect(scoreNarcissisticDynamics(answersFor(36, 22, 18)).primary).toBe("grandiose");

    expect(scoreNarcissisticDynamics(answersFor(18, 36, 22)).primary).toBe("vulnerable");

    expect(scoreNarcissisticDynamics(answersFor(22, 18, 36)).primary).toBe("communal");
  });

  test("identifies a distinct secondary subtype", () => {
    const result = scoreNarcissisticDynamics(answersFor(36, 28, 18));

    expect(result.primary).toBe("grandiose");
    expect(result.secondary).toBe("vulnerable");
    expect(result.isMixed).toBe(false);
  });

  test("recognizes all three mixed subtype combinations", () => {
    const cases: {
      totals: readonly [number, number, number];
      expected: (typeof NARCISSISTIC_SUBTYPES)[number][];
    }[] = [
      {
        totals: [34, 32, 18] as const,
        expected: ["grandiose", "vulnerable"],
      },
      {
        totals: [34, 18, 32] as const,
        expected: ["grandiose", "communal"],
      },
      {
        totals: [18, 34, 32] as const,
        expected: ["vulnerable", "communal"],
      },
    ];

    for (const entry of cases) {
      const result = scoreNarcissisticDynamics(answersFor(...entry.totals));

      expect(result.isMixed).toBe(true);
      expect(result.mixedSubtypes).toEqual(entry.expected);
      expect(result.profileLabel).toBe("Mixed / Oscillating Profile");
    }
  });

  test("applies both mixed-profile thresholds exactly", () => {
    expect(scoreNarcissisticDynamics(answersFor(28, 26, 8)).isMixed).toBe(true);

    expect(scoreNarcissisticDynamics(answersFor(29, 26, 8)).isMixed).toBe(false);

    expect(scoreNarcissisticDynamics(answersFor(26, 25, 8)).isMixed).toBe(false);

    expect(scoreNarcissisticDynamics(answersFor(25, 25, 8)).isMixed).toBe(false);
  });

  test("recognizes three-way co-elevation", () => {
    const result = scoreNarcissisticDynamics(answersFor(34, 33, 32));

    expect(result.isMixed).toBe(true);
    expect(result.mixedSubtypes).toHaveLength(3);
  });

  test("does not invent a unique primary when scores tie", () => {
    const result = scoreNarcissisticDynamics(answersFor(34, 34, 18));

    expect(result.primary).toBeNull();
    expect(result.highestSubtypes).toEqual(["grandiose", "vulnerable"]);
    expect(result.isMixed).toBe(true);
  });

  test("does not invent a unique secondary when scores tie", () => {
    const result = scoreNarcissisticDynamics(answersFor(36, 24, 24));

    expect(result.primary).toBe("grandiose");
    expect(result.secondary).toBeNull();
    expect(result.secondarySubtypes).toEqual(["vulnerable", "communal"]);
  });

  test("does not describe low profiles as dominant", () => {
    const result = scoreNarcissisticDynamics(answersFor(17, 15, 10));

    expect(result.primary).toBe("grandiose");
    expect(result.isMixed).toBe(false);
    expect(result.profileLabel).toBe("Low / Unpronounced Profile");
  });

  test("rejects missing and invalid answers", () => {
    expect(() => scoreNarcissisticDynamics({})).toThrow();

    for (const invalid of [0, 6, 2.5, NaN, Infinity]) {
      const answers = answersFor(24, 24, 24);
      answers[items[0]!.id] = invalid;

      expect(() => scoreNarcissisticDynamics(answers)).toThrow();
      expect(() => scoreNarcissisticDynamicsTest(answers)).toThrow();
    }
  });

  test("reconstructs exact results from every attainable saved score", () => {
    for (let raw = 8; raw <= 40; raw++) {
      const answers = answersFor(raw, 40 - (raw - 8), 24);
      const direct = scoreNarcissisticDynamics(answers);
      const stored = scoreNarcissisticDynamicsTest(answers);

      expect(narcissisticDynamicsFromScores(stored)).toEqual(direct);
    }
  });

  test("rejects incomplete or unattainable saved scores", () => {
    expect(() => narcissisticDynamicsFromScores({})).toThrow();

    expect(() =>
      narcissisticDynamicsFromScores({
        grandiose: 1,
        vulnerable: 50,
        communal: 50,
      }),
    ).toThrow();
  });

  test("uses the existing assessment scoring and dossier contract", () => {
    const answers = answersFor(34, 32, 20);
    const scores = scoreTest(NARCISSISTIC_DYNAMICS_TEST, answers);

    expect(scores).toEqual({
      grandiose: 81,
      vulnerable: 75,
      communal: 38,
    });

    expect(NARCISSISTIC_DYNAMICS_TEST.dossierPatch?.(scores)).toEqual({
      assessmentResults: {
        "narcissistic-dynamics": scores,
      },
    });
  });

  test("round-trips shareable assessment answers", () => {
    const answers = answersFor(34, 32, 20);
    const encoded = encodeAnswers(items, answers);

    expect(decodeAnswers(items, encoded, NARCISSISTIC_DYNAMICS_TEST.scale)).toEqual(answers);
  });
});
