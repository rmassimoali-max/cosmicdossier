import { describe, expect, test } from "bun:test";
import { bandFor, decodeAnswers, encodeAnswers } from "./types";
import {
  DIMENSIONAL_PERSONALITY_STYLE_TEST as inventory,
  dimensionalPersonalityProfile,
  elevationTier,
  scoreDimensionalPersonalityStyle,
} from "./dimensional-personality-style";

const uniform = (value: number) =>
  Object.fromEntries(inventory.items.map((item) => [item.id, value]));

function answersForRawSums(sums: number[]) {
  const answers = uniform(0);

  inventory.dimensions.forEach((domain, index) => {
    let remaining = sums[index]!;
    for (const item of inventory.items.filter((item) => item.dimension === domain.key)) {
      const value = Math.min(3, remaining);
      answers[item.id] = value;
      remaining -= value;
    }
  });

  return answers;
}

describe("Dimensional Personality Style", () => {
  test("contains 25 unique items, five per domain, with no reverse keys", () => {
    expect(inventory.items).toHaveLength(25);
    expect(inventory.dimensions).toHaveLength(5);
    expect(new Set(inventory.items.map((item) => item.id)).size).toBe(25);
    expect(inventory.items.filter((item) => item.reverse)).toHaveLength(0);

    for (const domain of inventory.dimensions) {
      expect(inventory.items.filter((item) => item.dimension === domain.key)).toHaveLength(5);
      expect(domain.bands).toHaveLength(4);
    }
  });

  test("scores uniform responses accurately", () => {
    for (const value of [0, 1, 2, 3]) {
      const scores = scoreDimensionalPersonalityStyle(uniform(value));
      const profile = dimensionalPersonalityProfile(scores);

      expect(profile.overallMean).toBe(value);

      for (const domain of profile.domains) {
        expect(domain.mean).toBe(value);
        expect(domain.percentage).toBeCloseTo((value / 3) * 100);
      }
    }
  });

  test("implements all specified elevation boundaries", () => {
    for (const [mean, tier] of [
      [0, "Low / Adaptive Baseline"],
      [0.79, "Low / Adaptive Baseline"],
      [0.8, "Mild Elevation"],
      [1.49, "Mild Elevation"],
      [1.5, "Moderate Elevation"],
      [2.19, "Moderate Elevation"],
      [2.2, "Marked Elevation"],
      [3, "Marked Elevation"],
    ] as const) {
      expect(elevationTier(mean)).toBe(tier);
    }
  });

  test("recovers every attainable domain mean from stored percentages", () => {
    for (let raw = 0; raw <= 15; raw++) {
      const scores = scoreDimensionalPersonalityStyle(answersForRawSums([raw, raw, raw, raw, raw]));

      const profile = dimensionalPersonalityProfile(scores);

      for (const domain of profile.domains) {
        expect(domain.mean).toBe(raw / 5);
        expect(domain.percentage).toBeCloseTo((raw / 15) * 100);

        const definition = inventory.dimensions.find((dim) => dim.key === domain.key)!;

        expect(bandFor(definition, scores[domain.key]!).label).toBe(domain.tier);
      }
    }
  });

  test("scores domains independently and calculates the overall index", () => {
    const profile = dimensionalPersonalityProfile(
      scoreDimensionalPersonalityStyle(answersForRawSums([15, 10, 5, 0, 12])),
    );

    expect(profile.domains.map((domain) => domain.mean)).toEqual([3, 2, 1, 0, 2.4]);
    expect(profile.overallMean).toBe(42 / 25);
    expect(profile.primary).toEqual(["negativeAffectivity"]);
    expect(profile.secondary).toEqual(["psychoticism"]);
  });

  test("preserves primary and secondary ties", () => {
    const profile = dimensionalPersonalityProfile(
      scoreDimensionalPersonalityStyle(answersForRawSums([12, 12, 8, 8, 0])),
    );

    expect(profile.primary).toEqual(["negativeAffectivity", "detachment"]);
    expect(profile.secondary).toEqual(["antagonism", "disinhibition"]);
  });

  test("does not invent a dominant trait for low profiles", () => {
    const profile = dimensionalPersonalityProfile(
      scoreDimensionalPersonalityStyle(answersForRawSums([3, 2, 1, 0, 2])),
    );

    expect(profile.primary).toEqual([]);
    expect(profile.secondary).toEqual([]);
    expect(profile.label).toBe("Low Trait Elevation");
  });

  test("recognizes equally elevated profiles", () => {
    const profile = dimensionalPersonalityProfile(scoreDimensionalPersonalityStyle(uniform(3)));

    expect(profile.primary).toHaveLength(5);
    expect(profile.secondary).toHaveLength(0);
    expect(profile.label).toBe("Broad Trait Elevation");
  });

  test("rejects incomplete and invalid answers", () => {
    expect(() => scoreDimensionalPersonalityStyle({})).toThrow();

    const first = inventory.items[0]!.id;

    for (const value of [-1, 4, 1.5, NaN, Infinity]) {
      expect(() =>
        scoreDimensionalPersonalityStyle({
          ...uniform(1),
          [first]: value,
        }),
      ).toThrow();
    }
  });

  test("rejects impossible saved percentage increments", () => {
    const scores = scoreDimensionalPersonalityStyle(uniform(1));

    expect(() =>
      dimensionalPersonalityProfile({
        ...scores,
        negativeAffectivity: 31,
      }),
    ).toThrow();
  });

  test("round-trips zero-valued and mixed responses", () => {
    const answers = answersForRawSums([0, 5, 10, 15, 8]);

    expect(
      decodeAnswers(inventory.items, encodeAnswers(inventory.items, answers), inventory.scale),
    ).toEqual(answers);
  });

  test("produces the existing assessmentResults dossier payload", () => {
    const scores = scoreDimensionalPersonalityStyle(uniform(2));

    expect(inventory.dossierPatch?.(scores)).toEqual({
      assessmentResults: {
        "dimensional-personality-style": scores,
      },
    });
  });
});
