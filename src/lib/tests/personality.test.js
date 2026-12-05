import { describe, expect, test } from "bun:test";
import { MBTI_QUESTIONS, ENNEAGRAM_QUESTIONS, scoreMbti, scoreEnneagram } from "../assessments";
import { ARCHETYPES } from "../archetypes";
import { LEGACY_MBTI_TEST, MBTI_TEST } from "./mbti";
import { ENNEAGRAM_TEST, LEGACY_ENNEAGRAM_TEST } from "./enneagram";
import { BIG_FIVE_TEST } from "./big-five";
import { ATTACHMENT_TEST, LEGACY_ATTACHMENT_TEST } from "./attachment-style";
import { DARK_TRIAD_TEST } from "./dark-triad";
import { HSP_TEST } from "./highly-sensitive-person";
import { decodeAnswers, encodeAnswers, scoreDimensions, scoreTest } from "./types";

describe("legacy personality adapters", () => {
  test("36 MBTI choices reuse question objects, scoring and Person 1 patch", () => {
    expect(MBTI_TEST.items).toHaveLength(36);
    const answers = Object.fromEntries(MBTI_QUESTIONS.map((q) => [q.id, 1]));
    const original = scoreMbti(Object.fromEntries(MBTI_QUESTIONS.map((q) => [q.id, q.a.value])));
    expect(original[0]?.label).toBe("INTJ");
    expect(MBTI_TEST.items[0]?.choices?.[0]).toBe(MBTI_QUESTIONS[0]?.a);
    expect(MBTI_TEST.dossierPatch?.(scoreTest(MBTI_TEST, answers))).toEqual({
      mbti: "INTJ",
      mbtiEstimates: original,
    });
  });
  test("MBTI has nine items per axis and correctly identifies all 16 unanimous profiles", () => {
    for (const pair of ["IE", "NS", "TF", "JP"]) {
      expect(MBTI_QUESTIONS.filter((q) => pair.includes(q.a.value))).toHaveLength(9);
    }
    for (const i of "IE") {
      for (const n of "NS") {
        for (const t of "TF") {
          for (const j of "JP") {
            const type = i + n + t + j;
            const answers = Object.fromEntries(
              MBTI_QUESTIONS.map((q) => [q.id, type.includes(q.a.value) ? 1 : 2]),
            );
            expect(MBTI_TEST.resultProfileType(scoreTest(MBTI_TEST, answers))).toBe(type);
          }
        }
      }
    }
  });
  test("historical MBTI links retain their original question count and scoring", () => {
    const encoded = "v1" + "1".repeat(20);
    const answers = decodeAnswers(LEGACY_MBTI_TEST.items, encoded, LEGACY_MBTI_TEST.scale);
    expect(answers).not.toBeNull();
    expect(LEGACY_MBTI_TEST.resultProfileType(scoreTest(LEGACY_MBTI_TEST, answers))).toBe("INTJ");
    expect(decodeAnswers(MBTI_TEST.items, encoded, MBTI_TEST.scale)).toBeNull();
  });
  test("27 Enneagram responses preserve numeric core and wing as saved strings", () => {
    expect(ENNEAGRAM_TEST.items).toHaveLength(27);
    const answers = Object.fromEntries(
      ENNEAGRAM_QUESTIONS.map((q) => [q.id, q.type === 9 ? 5 : q.type === 8 ? 4 : 1]),
    );
    const original = scoreEnneagram(answers);
    expect(original.label).toBe("9w8");
    expect(ENNEAGRAM_TEST.dossierPatch?.(scoreTest(ENNEAGRAM_TEST, answers))).toEqual({
      enneagramType: "9",
      enneagramWing: "8",
      enneagramEstimates: original.estimates,
    });
  });
  test("all 16 MBTI types derive matching NT NF SJ SP archetypes", () => {
    for (const type of [
      "INTJ",
      "INTP",
      "ENTJ",
      "ENTP",
      "INFJ",
      "INFP",
      "ENFJ",
      "ENFP",
      "ISTJ",
      "ISFJ",
      "ESTJ",
      "ESFJ",
      "ISTP",
      "ISFP",
      "ESTP",
      "ESFP",
    ]) {
      const code = type[1] === "N" ? type.slice(1, 3) : `S${type[3]}`;
      expect(MBTI_TEST.archetypeNote({ [type]: 100 }).slugs).toEqual(
        ARCHETYPES.filter((a) => a.flavor.mbti.includes(code)).map((a) => a.slug),
      );
    }
  });
  test("Type 1 has no unrelated archetype card", () => {
    expect(ENNEAGRAM_TEST.archetypeNote({ core: 1 }).slugs).toEqual([]);
    expect(ENNEAGRAM_TEST.archetypeNote({ core: 4 }).slugs).toEqual(["the-empath"]);
  });
  test("compact MBTI and Enneagram links round-trip and reject broken values", () => {
    for (const definition of [MBTI_TEST, ENNEAGRAM_TEST]) {
      const answers = Object.fromEntries(definition.items.map((q) => [q.id, definition.scale.max]));
      const encoded = encodeAnswers(definition.items, answers);
      expect(encoded.length).toBe(definition.items.length + 2);
      expect(decodeAnswers(definition.items, encoded, definition.scale)).toEqual(answers);
      for (const broken of [
        "",
        "v1",
        encoded + "1",
        "v1" + "0".repeat(definition.items.length),
        "v1" + "z".repeat(definition.items.length),
        "v1" + "!".repeat(definition.items.length),
      ]) {
        expect(decodeAnswers(definition.items, broken, definition.scale)).toBeNull();
      }
    }
  });
  test("four existing tests retain scale scoring and shared answer behavior", () => {
    for (const definition of [BIG_FIVE_TEST, ATTACHMENT_TEST, DARK_TRIAD_TEST, HSP_TEST]) {
      for (const value of [definition.scale.min, 3, definition.scale.max]) {
        const answers = Object.fromEntries(definition.items.map((q) => [q.id, value]));
        expect(scoreTest(definition, answers)).toEqual(
          scoreDimensions(definition.items, definition.scale, answers),
        );
        expect(
          decodeAnswers(
            definition.items,
            encodeAnswers(definition.items, answers),
            definition.scale,
          ),
        ).toEqual(answers);
      }
    }
  });
});

describe("expanded attachment and Enneagram contracts", () => {
  test("attachment dimensions retain equal coverage and all four quadrants", () => {
    expect(ATTACHMENT_TEST.items).toHaveLength(28);
    for (const dimension of ["anxiety", "avoidance"]) {
      expect(ATTACHMENT_TEST.items.filter((q) => q.dimension === dimension)).toHaveLength(14);
    }
    for (const anxiety of [0, 100]) {
      for (const avoidance of [0, 100]) {
        const expected = { anxiety, avoidance };
        const answers = Object.fromEntries(
          ATTACHMENT_TEST.items.map((q) => [
            q.id,
            (expected[q.dimension] === 100) !== Boolean(q.reverse) ? 7 : 1,
          ]),
        );
        expect(scoreTest(ATTACHMENT_TEST, answers)).toEqual(expected);
        expect(ATTACHMENT_TEST.dossierPatch(expected).attachmentEstimates).toEqual([
          { label: "Anxiety", percent: anxiety },
          { label: "Avoidance", percent: avoidance },
        ]);
      }
    }
    for (const value of [1, 4, 7]) {
      const scores = scoreTest(
        ATTACHMENT_TEST,
        Object.fromEntries(ATTACHMENT_TEST.items.map((q) => [q.id, value])),
      );
      expect(Object.values(scores).every((v) => Number.isFinite(v) && v >= 0 && v <= 100)).toBe(
        true,
      );
    }
  });
  test("Enneagram has three items per type and deterministic adjacent wings", () => {
    for (let type = 1; type <= 9; type++) {
      expect(ENNEAGRAM_QUESTIONS.filter((q) => q.type === type)).toHaveLength(3);
      const result = scoreEnneagram(
        Object.fromEntries(ENNEAGRAM_QUESTIONS.map((q) => [q.id, q.type === type ? 5 : 1])),
      );
      expect(result.core).toBe(type);
      expect(result.wing).toBe(type === 1 ? 9 : type - 1);
      expect(result.estimates.reduce((sum, e) => sum + e.percent, 0)).toBe(100);
    }
    for (const value of [1, 3, 5]) {
      const result = scoreEnneagram(
        Object.fromEntries(ENNEAGRAM_QUESTIONS.map((q) => [q.id, value])),
      );
      expect(result.core).toBe(1);
      expect(result.wing).toBe(9);
      expect(
        result.estimates.every(
          (e) => Number.isFinite(e.percent) && e.percent >= 0 && e.percent <= 100,
        ),
      ).toBe(true);
    }
  });
  test("historical 18-item links still decode and score", () => {
    for (const definition of [LEGACY_ATTACHMENT_TEST, LEGACY_ENNEAGRAM_TEST]) {
      expect(definition.items).toHaveLength(18);
      const encoded = "v1" + "3".repeat(18);
      const answers = decodeAnswers(definition.items, encoded, definition.scale);
      expect(answers).not.toBeNull();
      expect(Object.values(scoreTest(definition, answers)).every(Number.isFinite)).toBe(true);
    }
  });
});
