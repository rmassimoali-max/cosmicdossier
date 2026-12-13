import { describe, expect, test } from "bun:test";
import {
  EMOTIONAL_IDENTITY_FLUX_TEST,
  FLUX_DIMENSIONS,
  FLUX_TIERS,
  fluxTier,
  scoreEmotionalIdentityFlux,
  scoreEmotionalIdentityFluxTest,
  emotionalIdentityFluxFromScores,
} from "./emotional-identity-flux";
import { bandFor, encodeAnswers, decodeAnswers, scoreTest } from "./types";

const items = EMOTIONAL_IDENTITY_FLUX_TEST.items;

function answersFor(
  affective: number,
  identity: number,
  splitting: number,
  abandonment: number,
): Record<string, number> {
  const answers: Record<string, number> = {};
  const totals = { affective, identity, splitting, abandonment };

  for (const key of FLUX_DIMENSIONS) {
    let remaining = totals[key] - 6;

    for (const item of items.filter((entry) => entry.dimension === key)) {
      const extra = Math.min(remaining, 4);
      answers[item.id] = 1 + extra;
      remaining -= extra;
    }
  }

  return answers;
}

describe("Emotional & Identity Flux Inventory", () => {
  test("contains 24 unique original items with six per dimension", () => {
    expect(items).toHaveLength(24);
    expect(new Set(items.map((item) => item.id)).size).toBe(24);
    expect(new Set(items.map((item) => item.text)).size).toBe(24);
    expect(items.some((item) => item.reverse)).toBe(false);

    for (const key of FLUX_DIMENSIONS) {
      expect(items.filter((item) => item.dimension === key)).toHaveLength(6);
    }
  });

  test("interleaves all four dimensions", () => {
    for (let index = 0; index < 24; index += 4) {
      expect(items.slice(index, index + 4).map((item) => item.dimension)).toEqual([
        ...FLUX_DIMENSIONS,
      ]);
    }
  });

  test("scores minimum, midpoint, and maximum correctly", () => {
    for (const [raw, mean, percentage] of [
      [6, 1, 0],
      [18, 3, 50],
      [30, 5, 100],
    ]) {
      const result = scoreEmotionalIdentityFlux(answersFor(raw!, raw!, raw!, raw!));

      expect(result.overallIndex).toBe(mean!);

      for (const dimension of result.dimensions) {
        expect(dimension.raw).toBe(raw!);
        expect(dimension.mean).toBe(mean!);
        expect(dimension.percentage).toBe(percentage!);
      }
    }
  });

  test("calculates the overall index across all 24 items", () => {
    const result = scoreEmotionalIdentityFlux(answersFor(24, 21, 27, 18));

    expect(result.overallIndex).toBe(90 / 24);
    expect(result.overallTier).toBe(FLUX_TIERS[2]);
  });

  test("uses exact tier boundaries", () => {
    expect(fluxTier(1)).toBe(FLUX_TIERS[0]);
    expect(fluxTier(2.24)).toBe(FLUX_TIERS[0]);
    expect(fluxTier(2.25)).toBe(FLUX_TIERS[1]);
    expect(fluxTier(3.24)).toBe(FLUX_TIERS[1]);
    expect(fluxTier(3.25)).toBe(FLUX_TIERS[2]);
    expect(fluxTier(4.14)).toBe(FLUX_TIERS[2]);
    expect(fluxTier(4.15)).toBe(FLUX_TIERS[3]);
    expect(fluxTier(5)).toBe(FLUX_TIERS[3]);
  });

  test("rejects invalid means", () => {
    for (const invalid of [0, 6, NaN, Infinity]) {
      expect(() => fluxTier(invalid)).toThrow();
    }
  });

  test("all attainable scores match shared interpretation bands", () => {
    for (const dimension of EMOTIONAL_IDENTITY_FLUX_TEST.dimensions) {
      for (let raw = 6; raw <= 30; raw++) {
        const percentage = Math.round(((raw - 6) / 24) * 100);

        expect(bandFor(dimension, percentage).label).toBe(fluxTier(raw / 6));
      }
    }
  });

  test("provides all 16 dimension interpretations", () => {
    for (const dimension of EMOTIONAL_IDENTITY_FLUX_TEST.dimensions) {
      expect(dimension.bands).toHaveLength(4);

      for (const band of dimension.bands) {
        expect(band.text.length).toBeGreaterThan(100);
        expect(band.text).not.toMatch(/\b(you may|you might|could|possibly)\b/i);
      }
    }
  });

  test("identifies each primary dimension", () => {
    expect(scoreEmotionalIdentityFlux(answersFor(30, 18, 12, 10)).primary).toBe("affective");

    expect(scoreEmotionalIdentityFlux(answersFor(12, 30, 18, 10)).primary).toBe("identity");

    expect(scoreEmotionalIdentityFlux(answersFor(12, 18, 30, 10)).primary).toBe("splitting");

    expect(scoreEmotionalIdentityFlux(answersFor(12, 18, 10, 30)).primary).toBe("abandonment");
  });

  test("identifies a distinct secondary driver", () => {
    const result = scoreEmotionalIdentityFlux(answersFor(28, 24, 16, 12));

    expect(result.primary).toBe("affective");
    expect(result.secondary).toBe("identity");
    expect(result.isPervasive).toBe(false);
  });

  test("recognizes pervasive flux at three elevated dimensions", () => {
    const result = scoreEmotionalIdentityFlux(answersFor(20, 20, 20, 19));

    expect(result.isPervasive).toBe(true);
    expect(result.elevatedDimensions).toHaveLength(3);
    expect(result.profileLabel).toBe("Pervasive Relational-Affective Flux Profile");
  });

  test("does not classify two elevated dimensions as pervasive", () => {
    const result = scoreEmotionalIdentityFlux(answersFor(30, 30, 19, 19));

    expect(result.isPervasive).toBe(false);
    expect(result.elevatedDimensions).toHaveLength(2);
  });

  test("recognizes four elevated dimensions", () => {
    const result = scoreEmotionalIdentityFlux(answersFor(25, 26, 27, 28));

    expect(result.isPervasive).toBe(true);
    expect(result.elevatedDimensions).toHaveLength(4);
    expect(result.primary).toBe("abandonment");
  });

  test("does not invent a unique primary when scores tie", () => {
    const result = scoreEmotionalIdentityFlux(answersFor(26, 26, 16, 12));

    expect(result.primary).toBeNull();
    expect(result.highestDimensions).toEqual(["affective", "identity"]);
    expect(result.profileLabel).toBe("Shared Highest Flux Signature");
  });

  test("does not invent a unique secondary when scores tie", () => {
    const result = scoreEmotionalIdentityFlux(answersFor(30, 24, 24, 12));

    expect(result.primary).toBe("affective");
    expect(result.secondary).toBeNull();
    expect(result.secondaryDimensions).toEqual(["identity", "splitting"]);
  });

  test("handles four-way ties", () => {
    const result = scoreEmotionalIdentityFlux(answersFor(18, 18, 18, 18));

    expect(result.primary).toBeNull();
    expect(result.secondary).toBeNull();
    expect(result.highestDimensions).toHaveLength(4);
    expect(result.secondaryDimensions).toHaveLength(0);
  });

  test("does not describe low profiles as dominant", () => {
    const result = scoreEmotionalIdentityFlux(answersFor(13, 12, 10, 8));

    expect(result.primary).toBe("affective");
    expect(result.profileLabel).toBe("Low / Anchored Baseline");
    expect(result.isPervasive).toBe(false);
  });

  test("rejects missing and invalid answers", () => {
    expect(() => scoreEmotionalIdentityFlux({})).toThrow();

    for (const invalid of [0, 6, 2.5, NaN, Infinity]) {
      const answers = answersFor(18, 18, 18, 18);
      answers[items[0]!.id] = invalid;

      expect(() => scoreEmotionalIdentityFlux(answers)).toThrow();
      expect(() => scoreEmotionalIdentityFluxTest(answers)).toThrow();
    }
  });

  test("reconstructs exact results from every attainable saved score", () => {
    for (let raw = 6; raw <= 30; raw++) {
      const answers = answersFor(raw, 36 - raw, raw, 36 - raw);

      const direct = scoreEmotionalIdentityFlux(answers);
      const stored = scoreEmotionalIdentityFluxTest(answers);

      expect(emotionalIdentityFluxFromScores(stored)).toEqual(direct);
    }
  });

  test("rejects incomplete and unattainable saved scores", () => {
    expect(() => emotionalIdentityFluxFromScores({})).toThrow();

    for (const invalid of [1, -1, 101, 50.5, NaN, Infinity]) {
      expect(() =>
        emotionalIdentityFluxFromScores({
          affective: invalid,
          identity: 50,
          splitting: 50,
          abandonment: 50,
        }),
      ).toThrow();
    }
  });

  test("uses the existing assessment and dossier contract", () => {
    const answers = answersFor(24, 21, 27, 18);
    const scores = scoreTest(EMOTIONAL_IDENTITY_FLUX_TEST, answers);

    expect(scores).toEqual({
      affective: 75,
      identity: 63,
      splitting: 88,
      abandonment: 50,
    });

    expect(EMOTIONAL_IDENTITY_FLUX_TEST.dossierPatch?.(scores)).toEqual({
      assessmentResults: {
        "emotional-identity-flux": scores,
      },
    });
  });

  test("round-trips shareable assessment answers", () => {
    const answers = answersFor(24, 21, 27, 18);
    const encoded = encodeAnswers(items, answers);

    expect(decodeAnswers(items, encoded, EMOTIONAL_IDENTITY_FLUX_TEST.scale)).toEqual(answers);
  });
});
