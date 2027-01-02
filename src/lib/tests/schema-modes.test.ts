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
import { buildDossier } from "../generate";
import { buildDossierPdf } from "../pdf";
import { schemaModesLens } from "../schema-modes-lens";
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
    expect(text).toContain("Your leading mode is Detached Protector Mode");
    const lens = report.sections.find(
      (section) => section.title === "Schema Modes — Assessment Lens",
    );
    expect(lens?.bullets).toHaveLength(6);
    expect(lens?.bullets?.[0]).toContain("Healthy Adult Mode: 6.00/6.00 (100%)");
    expect(lens?.footer).toContain("not diagnostic");
    expect(lens?.body).not.toContain("not diagnostic");
    const rendered = buildDossier(state.p1).sections.find(
      (section) => section.title === lens?.title,
    );
    expect(rendered?.body).toContain("• Healthy Adult Mode: 6.00/6.00 (100%)");
    expect(rendered?.footer).toBe(lens?.footer);
    expect(JSON.stringify(dossierFor(emptyPerson()))).not.toContain(
      "Schema Modes — Assessment Lens",
    );
  });
  test("synthesis interprets tied leaders, strongest criticism, secondary coping and lower balance", () => {
    const scores = scoreSchemaModes(answersFor([5, 6, 6, 3, 4, 2]));
    const lens = schemaModesLens(scores);
    expect(lens.body).toContain("Angry / Impulsive Child & Punitive / Demanding Critic (tied)");
    expect(lens.body).toContain("Vulnerable Child (5.00/6.00)");
    expect(lens.body).toContain("tightening standards and self-monitoring");
    expect(lens.body).toContain("Overcompensator Mode may offer a complementary");
    expect(lens.body).toContain("Healthy Adult Balance Ratio of 0.42:1");
    expect(lens.body).toContain("noticeably outpaces");
    expect(lens.bullets?.[0]).toContain("frustration may quickly turn into urgency");
    expect(lens.bullets?.at(-1)).toContain("room to strengthen");
    expect(lens.bullets?.join(" ")).not.toMatch(/frequently endorsed|Moderately endorsed/);
  });
  test("low, moderate and high profiles remain calibrated, with all coping ties represented", () => {
    const low = schemaModesLens(scoreSchemaModes(answersFor([1, 1, 1, 1, 1, 1])));
    expect(low.body).toContain("this low level");
    expect(low.body).toContain("still infrequently endorsed");
    expect(low.body).toContain("rather than strong grounding capacity");
    expect(low.bullets?.every((bullet) => bullet.includes("1.00/6.00 (0%)"))).toBe(true);
    const mixed = schemaModesLens(scoreSchemaModes(answersFor([1, 4, 3, 5, 5, 6])));
    expect(mixed.body).toContain("Detached Protector & Overcompensator (tied)");
    expect(mixed.body).toContain("does not establish concealed vulnerability");
    expect(mixed.body).toContain("relative grounding resource");
    expect(mixed.bullets?.find((bullet) => bullet.startsWith("Angry"))).toContain("sometimes");
    expect(mixed.bullets?.find((bullet) => bullet.startsWith("Detached"))).toContain("frequently");
    expect(mixed.bullets?.find((bullet) => bullet.startsWith("Vulnerable"))).toContain(
      "infrequent",
    );
  });
  test("invalid snapshots do not emit an assessment lens", () => {
    const report = dossierFor({
      ...emptyPerson(),
      assessmentResults: { "schema-modes": { healthy_adult: 100 } },
    });
    expect(
      report.sections.some((section) => section.title === "Schema Modes — Assessment Lens"),
    ).toBe(false);
  });
  test("PDF renders the muted footer only after the six scored mode bullets", async () => {
    const person = {
      ...emptyPerson(),
      assessmentResults: {
        "schema-modes": scoreSchemaModes(answersFor([5, 6, 6, 3, 4, 2])),
      },
    };
    const dossier = buildDossier(person);
    const lens = dossier.sections.find(
      (section) => section.title === "Schema Modes — Assessment Lens",
    )!;
    const doc = await buildDossierPdf({ person, dossier: { ...dossier, sections: [lens] } });
    const output = doc.output();
    const footer = "Unvalidated educational self-report; not diagnostic.";
    expect(output.indexOf(footer)).toBeGreaterThan(output.indexOf("Healthy Adult Mode: 2.00/6.00"));
    expect(output.split(footer)).toHaveLength(2);
    const page = output.split("endstream").find((stream) => stream.includes(footer));
    expect(page).toContain("Healthy Adult Mode: 2.00/6.00");
  });
  test("local persistence is scoped to account and person and scores compare independently of order", () => {
    expect(schemaModesStorageKey(null, 1)).not.toBe(schemaModesStorageKey("account", 1));
    expect(schemaModesStorageKey("account", 1)).not.toBe(schemaModesStorageKey("account", 2));
    expect(sameSchemaModeScores({ a: 1, b: 2 }, { b: 2, a: 1 })).toBe(true);
    expect(sameSchemaModeScores({ a: 1 }, { a: 2 })).toBe(false);
  });
});
