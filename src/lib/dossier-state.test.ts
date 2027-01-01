import { describe, expect, test } from "bun:test";
import { dossierSnapshot, hydrateSavedResults } from "./dossier-state";
import { canGenerateDossier, emptyPerson } from "./session";
import { TESTS } from "./tests";
import { scoreTest } from "./tests/types";
import { buildDossier } from "./generate";

function result(slug: string, high = true) {
  const assessment = TESTS.find((entry) => entry.slug === slug)!;
  const answers = Object.fromEntries(
    assessment.items.map((item) => [
      item.id,
      high ? (item.choices?.length ?? assessment.scale.max) : assessment.scale.min,
    ]),
  );
  return {
    assessment_slug: slug,
    result_version: 1,
    scores: scoreTest(assessment, answers),
    display_label: null,
    source_label: null,
  };
}

describe("cross-device dossier hydration", () => {
  test("empty account remains empty; name or natal data alone can generate", () => {
    expect(canGenerateDossier(hydrateSavedResults(null, []))).toBe(false);
    expect(
      canGenerateDossier({ p1: { ...emptyPerson(), dob: "2000-01-01", birthPlace: "Nashville" } }),
    ).toBe(true);
  });
  test("fresh device restores saved assessments without a name or birth data", () => {
    const s = hydrateSavedResults(null, [result("mbti"), result("big-five"), result("resilience")]);
    expect(s.p1.name).toBe("");
    expect(s.p1.dob).toBe("");
    expect(s.p1.mbti).toBeTruthy();
    expect(s.p1.bigFive).toBeTruthy();
    expect(s.p1.assessmentResults?.["resilience"]).toBeTruthy();
    expect(canGenerateDossier(s)).toBe(true);
    expect(buildDossier(s.p1).headline).not.toBe("Your Dossier Preview");
  });
  test("all supported results can be hydrated and serialized", () => {
    const state = hydrateSavedResults(
      null,
      TESTS.map((entry) => result(entry.slug)),
    );
    expect(canGenerateDossier(state)).toBe(true);
    expect(dossierSnapshot(state)).toEqual(state);
  });
  test("existing explicit selection, birth information, and Person 2 survive hydration", () => {
    const old = result("resilience", false);
    const recent = result("resilience");
    const initial = hydrateSavedResults(null, [old]);
    const selected = {
      ...initial,
      p1: { ...initial.p1, dob: "2000-01-01", birthPlace: "Nashville", birthTime: "12:00" },
      p2: { ...emptyPerson(), name: "Person 2" },
    };
    const restored = hydrateSavedResults(selected, [recent, result("mbti")]);
    expect(restored.p1.assessmentResults?.["resilience"]).toEqual(old.scores);
    expect(restored.p1.birthPlace).toBe("Nashville");
    expect(restored.p2?.name).toBe("Person 2");
    expect(restored.p1.mbti).toBeTruthy();
  });
  test("newest compatible result wins, incompatible saved rows are ignored", () => {
    const recent = result("resilience");
    expect(
      hydrateSavedResults(null, [
        { ...recent, result_version: 2 },
        recent,
        result("resilience", false),
      ]).p1.assessmentResults?.["resilience"],
    ).toEqual(recent.scores);
  });
  test("derived text, charts, premium summaries and entitlement are never persisted", () => {
    const state = dossierSnapshot({
      p1: {
        ...emptyPerson(),
        evolutionary: { personality: {}, distress: {}, polarities: {}, flagged: false },
      },
      dossier: {
        p1: { headline: "secret", synthesis: "secret", dominantTraits: [], sections: [] },
      },
    });
    expect(state.p1).not.toHaveProperty("evolutionary");
    expect(state).not.toHaveProperty("dossier");
    expect(state).not.toHaveProperty("charts");
  });
});
