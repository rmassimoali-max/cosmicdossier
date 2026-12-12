import { describe, expect, test } from "bun:test";
import { existsSync } from "node:fs";
import {
  RELATIONAL_PLATES,
  RELATIONAL_LENSES,
  type RelationalLens,
} from "@/data/assessments/relationalApperception8";
import {
  RELATIONAL_ITEMS,
  RELATIONAL_APPERCEPTION_TEST,
  relationalProfile,
  scoreRelationalApperception,
  validateRelationalScores,
} from "./relational-apperception";
import { encodeAnswers, decodeAnswers } from "./types";

function uniform(lens: RelationalLens) {
  return Object.fromEntries(
    RELATIONAL_ITEMS.map((item) => [
      item.id,
      item.choices.findIndex((choice) => choice.value === lens) + 1,
    ]),
  );
}

describe("Relational Apperception Inventory", () => {
  test("contains eight plates and sixteen unique items", () => {
    expect(RELATIONAL_PLATES).toHaveLength(8);
    expect(RELATIONAL_ITEMS).toHaveLength(16);
    expect(new Set(RELATIONAL_ITEMS.map((i) => i.id)).size).toBe(16);
  });

  test("all eight SVG assets exist", () => {
    for (const plate of RELATIONAL_PLATES) {
      expect(existsSync(`public${plate.image}`)).toBe(true);
    }
  });

  test("each item offers exactly one choice per lens", () => {
    for (const item of RELATIONAL_ITEMS) {
      expect(item.choices).toHaveLength(4);
      expect(new Set(item.choices.map((c) => c.value)).size).toBe(4);
    }
  });

  for (const lens of RELATIONAL_LENSES) {
    test(`scores sixteen ${lens.key} selections correctly`, () => {
      const profile = relationalProfile(uniform(lens.key));

      expect(profile.primary).toHaveLength(1);
      expect(profile.primary[0]?.key).toBe(lens.key);
      expect(profile.primary[0]?.count).toBe(16);
      expect(profile.primary[0]?.percentage).toBe(100);
      expect(profile.secondary).toHaveLength(0);
      expect(profile.agencyIndex).toBe(lens.key === "grounded" ? 100 : 0);
      expect(profile.ranked.reduce((sum, l) => sum + l.count, 0)).toBe(16);
    });
  }

  test("preserves four-way ties", () => {
    const answers = Object.fromEntries(
      RELATIONAL_ITEMS.map((item, index) => [
        item.id,
        item.choices.findIndex((choice) => choice.value === RELATIONAL_LENSES[index % 4]!.key) + 1,
      ]),
    );

    const profile = relationalProfile(answers);
    expect(profile.primary).toHaveLength(4);
    expect(profile.secondary).toHaveLength(0);
  });

  test("includes secondary lenses within three points", () => {
    const answers = uniform("hypervigilant");

    for (const item of RELATIONAL_ITEMS.slice(0, 7)) {
      answers[item.id] = item.choices.findIndex((c) => c.value === "autonomous") + 1;
    }

    const profile = relationalProfile(answers);
    expect(profile.primary[0]?.count).toBe(9);
    expect(profile.secondary[0]?.count).toBe(7);
  });

  test("excludes secondary lenses outside three points", () => {
    const answers = uniform("hypervigilant");

    for (const item of RELATIONAL_ITEMS.slice(0, 6)) {
      answers[item.id] = item.choices.findIndex((c) => c.value === "autonomous") + 1;
    }

    expect(relationalProfile(answers).secondary).toHaveLength(0);
  });

  test("distinguishes initial threat from constructive resolution", () => {
    const answers = uniform("hypervigilant");

    for (const item of RELATIONAL_ITEMS.filter((item) => item.dimension === "resolution")) {
      answers[item.id] = item.choices.findIndex((c) => c.value === "grounded") + 1;
    }

    const profile = relationalProfile(answers);

    expect(profile.tension.hypervigilant).toBe(8);
    expect(profile.resolution.grounded).toBe(8);
    expect(profile.agencyIndex).toBe(100);
    expect(profile.agencyShift).toBe(8);
    expect(profile.protectiveShift).toBe(-8);
  });

  test("does not classify caretaking as mutual agency or withdrawal", () => {
    const profile = relationalProfile(uniform("caretaking"));

    expect(profile.agencyIndex).toBe(0);
    expect(profile.caretakingResolutions).toBe(8);
    expect(profile.protectiveResolutions).toBe(0);
  });

  test("rejects incomplete and invalid answers", () => {
    expect(() => relationalProfile({})).toThrow();

    for (const invalid of [0, 5, 1.5, NaN]) {
      const answers = uniform("grounded");
      answers[RELATIONAL_ITEMS[0]!.id] = invalid;

      expect(() => relationalProfile(answers)).toThrow();
    }
  });

  test("rejects tampered saved scores", () => {
    const scores = scoreRelationalApperception(uniform("grounded"));

    expect(() => validateRelationalScores(scores)).not.toThrow();
    expect(() => validateRelationalScores({ ...scores, agency: 50 })).toThrow();
    expect(() => validateRelationalScores({ ...scores, extra: 1 })).toThrow();
  });

  test("preserves individual selections through encoding", () => {
    const answers = uniform("autonomous");

    expect(
      decodeAnswers(
        RELATIONAL_ITEMS,
        encodeAnswers(RELATIONAL_ITEMS, answers),
        RELATIONAL_APPERCEPTION_TEST.scale,
      ),
    ).toEqual(answers);
  });

  test("produces the standard dossier payload", () => {
    const scores = scoreRelationalApperception(uniform("grounded"));

    expect(RELATIONAL_APPERCEPTION_TEST.dossierPatch?.(scores)).toEqual({
      assessmentResults: {
        "relational-apperception": scores,
      },
    });
  });
});
