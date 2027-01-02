import { describe, expect, test } from "bun:test";
import {
  SCHEMA_MODES,
  SCHEMA_MODES_TEST,
  schemaModesFromScores,
  scoreSchemaModes,
} from "./schema-modes";
import { scoreTest, encodeAnswers, decodeAnswers } from "./types";
import { saveAssessmentSchema, deriveAssessmentPatch } from "../saved-assessments-validation";
import { hydrateSavedResults, dossierSnapshot } from "../dossier-state";
import { dossierFor } from "../synthesis";
import { emptyPerson } from "../session";
import { testsInCategory } from "./index";
import { sameSchemaModeScores, schemaModesStorageKey } from "../schema-modes-completion";

function answersFor(values: readonly number[]) {
  return Object.fromEntries(
    SCHEMA_MODES_TEST.items.map((item) => [
      item.id,
      values[SCHEMA_MODES.indexOf(item.dimension as (typeof SCHEMA_MODES)[number])]!,
    ]),
  );
}

describe("Schema Modes Inventory", () => {
  test("36 original interleaved items, six per mode, 1–6 scale, fourth category card", () => {
    expect(SCHEMA_MODES_TEST.items).toHaveLength(36);
    expect(new Set(SCHEMA_MODES_TEST.items.map((i) => i.id)).size).toBe(36);
    expect(new Set(SCHEMA_MODES_TEST.items.map((i) => i.text)).size).toBe(36);
    expect(SCHEMA_MODES_TEST.scale.labels).toHaveLength(6);
    for (const key of SCHEMA_MODES) {
      expect(SCHEMA_MODES_TEST.items.filter((i) => i.dimension === key)).toHaveLength(6);
    }
    expect(testsInCategory("Schemas & Defense Patterns")).toHaveLength(4);
  });
  test("minimum and maximum, tie handling, rank order and Healthy Adult ratio", () => {
    const min = schemaModesFromScores(scoreSchemaModes(answersFor([1, 1, 1, 1, 1, 1])));
    expect(min.ranked.every((x) => x.raw === 6 && x.mean === 1 && x.percentage === 0)).toBe(true);
    expect(min.primary).toHaveLength(5);
    expect(min.secondary).toHaveLength(0);
    expect(min.balanceRatio).toBe(1);
    const max = schemaModesFromScores(scoreSchemaModes(answersFor([6, 6, 6, 6, 6, 6])));
    expect(max.ranked.every((x) => x.raw === 36 && x.mean === 6 && x.percentage === 100)).toBe(
      true,
    );
    const profile = schemaModesFromScores(scoreSchemaModes(answersFor([5, 2, 3, 4, 1, 6])));
    expect(profile.ranked.map((x) => x.mean)).toEqual([6, 5, 4, 3, 2, 1]);
    expect(profile.primary[0]!.key).toBe("vulnerable_child");
    expect(profile.secondary[0]!.key).toBe("detached_protector");
    expect(profile.balanceRatio).toBe(2);
  });
  test("all attainable raw scores reconstruct exactly after percentage normalization", () => {
    for (let raw = 6; raw <= 36; raw++) {
      const answers = Object.fromEntries(
        SCHEMA_MODES_TEST.items.map((item) => {
          const i = Number(item.id.split("-").at(-1)) - 1;
          return [item.id, 1 + Math.max(0, Math.min(5, raw - 6 - i * 5))];
        }),
      );
      const scores = scoreTest(SCHEMA_MODES_TEST, answers);
      expect(schemaModesFromScores(scores).ranked.every((entry) => entry.raw === raw)).toBe(true);
      expect(
        decodeAnswers(
          SCHEMA_MODES_TEST.items,
          encodeAnswers(SCHEMA_MODES_TEST.items, answers),
          SCHEMA_MODES_TEST.scale,
        ),
      ).toEqual(answers);
    }
  });
  test("invalid answer and impossible persisted percentage rejected", () => {
    const answers = answersFor([1, 2, 3, 4, 5, 6]);
    const id = SCHEMA_MODES_TEST.items[0]!.id;
    for (const value of [0, 7, 1.5, NaN])
      expect(() => scoreSchemaModes({ ...answers, [id]: value })).toThrow();
    expect(() => scoreSchemaModes({})).toThrow();
    const scores = scoreSchemaModes(answers);
    expect(saveAssessmentSchema.safeParse({ assessmentSlug: "schema-modes", scores }).success).toBe(
      true,
    );
    expect(
      saveAssessmentSchema.safeParse({
        assessmentSlug: "schema-modes",
        scores: { ...scores, vulnerable_child: 1 },
      }).success,
    ).toBe(false);
    expect(
      saveAssessmentSchema.safeParse({
        assessmentSlug: "schema-modes",
        scores: { ...scores, other: 0 },
      }).success,
    ).toBe(false);
    const completionId = "18496224-1f62-4384-b03d-df3a556c318a";
    const expectedAccountId = "8131b2fc-62e3-4826-96ca-d3a556c318a2";
    expect(
      saveAssessmentSchema.safeParse({
        assessmentSlug: "schema-modes",
        scores,
        completionId,
        expectedAccountId,
      }).success,
    ).toBe(true);
    expect(
      saveAssessmentSchema.safeParse({ assessmentSlug: "schema-modes", scores, completionId })
        .success,
    ).toBe(false);
    expect(deriveAssessmentPatch({ assessmentSlug: "schema-modes", scores })).toEqual({
      assessmentResults: { "schema-modes": scores },
    });
  });
  test("Dossier hydration and conditional report lens preserve sorted mode scores", () => {
    const scores = scoreSchemaModes(answersFor([2, 3, 4, 5, 1, 6]));
    const state = hydrateSavedResults(null, [
      {
        assessment_slug: "schema-modes",
        result_version: 1,
        scores,
        display_label: null,
        source_label: null,
      },
    ]);
    expect(dossierSnapshot(state).p1.assessmentResults?.["schema-modes"]).toEqual(scores);
    const report = dossierFor(state.p1);
    const text = JSON.stringify(report);
    expect(text).toContain("Schema Modes — Assessment Lens");
    expect(text).toContain("Healthy Adult Balance Ratio");
    expect(text).toContain("Primary Activated Mode: Detached Protector Mode");
    expect(JSON.stringify(dossierFor(emptyPerson()))).not.toContain(
      "Schema Modes — Assessment Lens",
    );
  });
  test("local persistence is scoped to account and person and scores compare independently of order", () => {
    expect(schemaModesStorageKey(null, 1)).not.toBe(schemaModesStorageKey("account", 1));
    expect(schemaModesStorageKey("account", 1)).not.toBe(schemaModesStorageKey("account", 2));
    expect(sameSchemaModeScores({ a: 1, b: 2 }, { b: 2, a: 1 })).toBe(true);
    expect(sameSchemaModeScores({ a: 1 }, { a: 2 })).toBe(false);
  });
});
