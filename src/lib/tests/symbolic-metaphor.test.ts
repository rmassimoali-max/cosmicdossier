import { describe, expect, test } from "bun:test";
import {
  SYMBOLIC_ORIENTATIONS,
  SYMBOLIC_PROMPTS,
  type SymbolicOrientation,
} from "@/data/assessments/symbolicMetaphor12";
import {
  SYMBOLIC_ITEMS,
  SYMBOLIC_METAPHOR_TEST,
  symbolicProfile,
  scoreSymbolicMetaphor,
  validateSymbolicScores,
} from "./symbolic-metaphor";
import { encodeAnswers, decodeAnswers } from "./types";

function distribution(counts: [number, number, number, number]): Record<string, number> {
  const selections = counts.flatMap((count, index) =>
    Array.from({ length: count }, () => SYMBOLIC_ORIENTATIONS[index]!.key),
  );

  return Object.fromEntries(
    SYMBOLIC_ITEMS.map((item, index) => [
      item.id,
      item.choices.findIndex((choice) => choice.value === selections[index]) + 1,
    ]),
  );
}

function uniform(orientation: SymbolicOrientation): Record<string, number> {
  return Object.fromEntries(
    SYMBOLIC_ITEMS.map((item) => [
      item.id,
      item.choices.findIndex((choice) => choice.value === orientation) + 1,
    ]),
  );
}

describe("Symbolic Metaphor & Archetypal Projection", () => {
  test("contains twelve unique symbolic prompts", () => {
    expect(SYMBOLIC_PROMPTS).toHaveLength(12);
    expect(SYMBOLIC_ITEMS).toHaveLength(12);
    expect(new Set(SYMBOLIC_ITEMS.map((item) => item.id)).size).toBe(12);
  });

  test("contains exactly 48 choices", () => {
    expect(SYMBOLIC_ITEMS.reduce((sum, item) => sum + item.choices.length, 0)).toBe(48);
  });

  test("each prompt offers exactly one choice per orientation", () => {
    const expected = SYMBOLIC_ORIENTATIONS.map((orientation) => orientation.key).sort();

    for (const item of SYMBOLIC_ITEMS) {
      expect(item.choices).toHaveLength(4);
      expect(item.choices.map((choice) => choice.value).sort()).toEqual(expected);
    }
  });

  test("canonical choice positions are balanced across prompts", () => {
    for (const orientation of SYMBOLIC_ORIENTATIONS) {
      const positions = [0, 0, 0, 0];

      for (const item of SYMBOLIC_ITEMS) {
        const index = item.choices.findIndex((choice) => choice.value === orientation.key);

        positions[index] = positions[index]! + 1;
      }

      expect(positions).toEqual([3, 3, 3, 3]);
    }
  });

  for (const orientation of SYMBOLIC_ORIENTATIONS) {
    test(`scores twelve ${orientation.key} selections correctly`, () => {
      const profile = symbolicProfile(uniform(orientation.key));

      expect(profile.primary).toHaveLength(1);
      expect(profile.primary[0]?.key).toBe(orientation.key);
      expect(profile.primary[0]?.count).toBe(12);
      expect(profile.primary[0]?.percentage).toBe(100);
      expect(profile.secondary).toHaveLength(0);
      expect(profile.balanced).toBe(false);

      expect(profile.ranked.reduce((sum, entry) => sum + entry.count, 0)).toBe(12);
    });
  }

  test("includes a secondary orientation exactly two points behind", () => {
    const profile = symbolicProfile(distribution([6, 4, 1, 1]));

    expect(profile.primary[0]?.key).toBe("architect");
    expect(profile.secondary[0]?.key).toBe("seeker");
    expect(profile.label).toBe("The Architect–Seeker");
  });

  test("excludes secondary orientations more than two points behind", () => {
    const profile = symbolicProfile(distribution([7, 3, 1, 1]));

    expect(profile.secondary).toHaveLength(0);
    expect(profile.label).toBe("The Architect / Sovereign");
  });

  test("preserves two-way shared dominance", () => {
    const profile = symbolicProfile(distribution([5, 5, 1, 1]));

    expect(profile.primary).toHaveLength(2);
    expect(profile.secondary).toHaveLength(0);
    expect(profile.label).toBe("The Architect–Seeker");
  });

  test("preserves three-way shared dominance", () => {
    const profile = symbolicProfile(distribution([4, 4, 4, 0]));

    expect(profile.primary).toHaveLength(3);
    expect(profile.secondary).toHaveLength(0);
  });

  test("preserves equally ranked secondary orientations", () => {
    const profile = symbolicProfile(distribution([5, 3, 3, 1]));

    expect(profile.primary).toHaveLength(1);
    expect(profile.secondary).toHaveLength(2);
  });

  test("preserves a balanced four-way distribution", () => {
    const profile = symbolicProfile(distribution([3, 3, 3, 3]));

    expect(profile.primary).toHaveLength(4);
    expect(profile.secondary).toHaveLength(0);
    expect(profile.balanced).toBe(true);
    expect(profile.label).toBe("Balanced Archetypal Distribution");
  });

  test("percentage shares total 100 before rounding", () => {
    const profile = symbolicProfile(distribution([6, 4, 1, 1]));

    expect(profile.ranked.reduce((sum, entry) => sum + entry.percentage, 0)).toBeCloseTo(100);
  });

  test("scoring is deterministic", () => {
    const answers = distribution([6, 4, 1, 1]);

    expect(scoreSymbolicMetaphor(answers)).toEqual(scoreSymbolicMetaphor(answers));

    expect(symbolicProfile(answers)).toEqual(symbolicProfile(answers));
  });

  test("rejects incomplete and invalid answers", () => {
    expect(() => symbolicProfile({})).toThrow();

    const incomplete = uniform("architect");
    delete incomplete[SYMBOLIC_ITEMS[0]!.id];

    expect(() => symbolicProfile(incomplete)).toThrow();

    for (const invalid of [0, 5, 1.5, NaN, Infinity]) {
      const answers = uniform("architect");
      answers[SYMBOLIC_ITEMS[0]!.id] = invalid;

      expect(() => symbolicProfile(answers)).toThrow();
    }
  });

  test("rejects tampered or unexpected saved scores", () => {
    const scores = scoreSymbolicMetaphor(uniform("architect"));

    expect(Object.keys(scores)).toHaveLength(16);
    expect(() => validateSymbolicScores(scores)).not.toThrow();

    expect(() =>
      validateSymbolicScores({
        ...scores,
        architect: 50,
      }),
    ).toThrow();

    expect(() =>
      validateSymbolicScores({
        ...scores,
        extra: 1,
      }),
    ).toThrow();

    expect(() =>
      validateSymbolicScores({
        ...scores,
        [SYMBOLIC_ITEMS[0]!.id]: 0,
      }),
    ).toThrow();
  });

  test("preserves individual selections through encoding", () => {
    const answers = distribution([6, 4, 1, 1]);

    expect(
      decodeAnswers(
        SYMBOLIC_ITEMS,
        encodeAnswers(SYMBOLIC_ITEMS, answers),
        SYMBOLIC_METAPHOR_TEST.scale,
      ),
    ).toEqual(answers);
  });

  test("provides all three archetypal interpretation sections", () => {
    for (const orientation of SYMBOLIC_ORIENTATIONS) {
      expect(orientation.gravity.length).toBeGreaterThan(100);
      expect(orientation.defense.length).toBeGreaterThan(100);
      expect(orientation.shadow.length).toBeGreaterThan(100);
    }
  });

  test("produces the standard dossier payload", () => {
    const scores = scoreSymbolicMetaphor(distribution([6, 4, 1, 1]));

    expect(SYMBOLIC_METAPHOR_TEST.dossierPatch?.(scores)).toEqual({
      assessmentResults: {
        "symbolic-metaphor": scores,
      },
    });
  });

  test("rejects invalid scores before generating a dossier patch", () => {
    expect(() => SYMBOLIC_METAPHOR_TEST.dossierPatch?.({})).toThrow();
  });
});
