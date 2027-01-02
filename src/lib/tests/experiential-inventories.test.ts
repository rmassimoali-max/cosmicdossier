import { describe, expect, test } from "bun:test";
import { buildProfile } from "../profile";
import { integratedRead } from "../integrated-read";
import { generateDossier } from "../synthesis";
import { experientialReflection } from "../experiential-reflection";
import { deriveAssessmentPatch, saveAssessmentSchema } from "../saved-assessments-validation";
import { TESTS, testBySlug } from "./index";
import { bandFor, scoreTest } from "./types";
import { CODEPENDENCY_INVENTORY, DISSOCIATION_INVENTORY } from "./experiential-inventories";

for (const [inventory, n, category] of [
  [DISSOCIATION_INVENTORY, 5, "Projective, State & Perceptual Assessments"],
  [CODEPENDENCY_INVENTORY, 6, "Relationships & Attachment"],
] as const) {
  const def = inventory.test;
  const all = (value: number) => Object.fromEntries(def.items.map((item) => [item.id, value]));
  const keys = def.dimensions.map((dimension) => dimension.key);
  describe(def.name, () => {
    test("registered with four interleaved equal subscales and stable items", () => {
      expect(TESTS).toHaveLength(33);
      expect(testBySlug(def.slug)).toBe(def);
      expect(def.category).toBe(category);
      expect(def.items).toHaveLength(n * 4);
      expect(new Set(def.items.map((item) => item.id)).size).toBe(n * 4);
      expect(new Set(def.items.map((item) => item.text)).size).toBe(n * 4);
      for (let i = 0; i < n; i++) {
        expect(def.items.slice(i * 4, i * 4 + 4).map((item) => item.dimension)).toEqual(keys);
      }
    });
    test("correct endpoints and midpoint, with baseline and ties", () => {
      for (const [answer, expected, band] of [
        [1, 0, "Low"],
        [3, 50, "Moderate"],
        [5, 100, "Elevated"],
      ] as const) {
        const scores = scoreTest(def, all(answer));
        inventory.validate(scores);
        expect(Object.values(scores)).toEqual(Array(4).fill(expected));
        for (const dim of def.dimensions) expect(bandFor(dim, scores[dim.key]!).label).toBe(band);
        expect(def.resultDetails!(scores)).toHaveLength(2);
      }
      expect(def.resultLabel!(scoreTest(def, all(1)))).not.toContain("Shared");
      expect(def.resultLabel!(scoreTest(def, all(3)))).toContain("Shared");
      expect(def.resultLabel!(scoreTest(def, all(5)))).toContain("Shared");
    });
    test("every attainable normalized score round-trips into saved validation", () => {
      for (let total = 0; total <= 4 * n; total++) {
        let rest = total;
        const answers = all(1);
        for (const item of def.items.filter((item) => item.dimension === keys[0])) {
          const increment = Math.min(4, rest);
          answers[item.id] = 1 + increment;
          rest -= increment;
        }
        const scores = scoreTest(def, answers);
        expect(scores[keys[0]!]).toBe(Math.round((total / (4 * n)) * 100));
        const parsed = saveAssessmentSchema.parse({ assessmentSlug: def.slug, scores });
        expect(deriveAssessmentPatch(parsed)).toEqual({
          assessmentResults: { [def.slug]: scores },
        });
      }
    });
    test("each unique leading dimension gets its own distinct profile and prompts", () => {
      const labels = new Set<string>();
      for (const key of keys) {
        const scores = scoreTest(
          def,
          Object.fromEntries(def.items.map((item) => [item.id, item.dimension === key ? 5 : 1])),
        );
        labels.add(def.resultLabel!(scores));
        expect(def.resultSummary!(scores)).toContain(
          def.dimensions.find((d) => d.key === key)!.label,
        );
        expect(def.resultDetails!(scores)).toHaveLength(2);
      }
      expect(labels.size).toBe(4);
    });
    test("rejects incomplete and malformed responses/saved scores", () => {
      expect(() => scoreTest(def, {})).toThrow();
      for (const value of [0, 6, 2.5, NaN])
        expect(() => scoreTest(def, { ...all(3), [def.items[0]!.id]: value })).toThrow();
      const scores = scoreTest(def, all(3));
      const { [keys[0]!]: _omitted, ...partial } = scores;
      for (const invalid of [
        partial,
        { ...scores, extra: 50 },
        { ...scores, [keys[0]!]: 1 },
        { ...scores, [keys[0]!]: 101 },
      ]) {
        expect(
          saveAssessmentSchema.safeParse({ assessmentSlug: def.slug, scores: invalid }).success,
        ).toBe(false);
      }
    });
  });
}

test("both inventories enter the dossier and cross-read without clinical inference", () => {
  const profile = buildProfile({
    name: "Example",
    dob: "",
    birthTime: "",
    birthPlace: "",
    attachment: "anxious",
    bigFive: { Openness: 85 },
    assessmentResults: {
      [DISSOCIATION_INVENTORY.test.slug]: { absorption: 80, drift: 0, blunting: 100, observer: 0 },
      [CODEPENDENCY_INVENTORY.test.slug]: {
        caretaking: 0,
        appeasement: 100,
        approval: 0,
        boundaries: 0,
      },
      "rejection-sensitivity": { overall: 80 },
    },
  });
  expect(experientialReflection(profile).connections.join(" ")).toContain(
    "emotional muting and interpersonal self-silencing",
  );
  expect(integratedRead(profile)).toContain("Read emotional muting alongside");
  const report = generateDossier(profile);
  for (const inventory of [DISSOCIATION_INVENTORY, CODEPENDENCY_INVENTORY]) {
    const lens = report.sections.find(
      (section) => section.title === inventory.test.name + " — Assessment Lens",
    );
    expect(lens?.bullets).toHaveLength(6);
    expect(lens?.body).toContain("educational");
  }
  expect(
    experientialReflection(
      buildProfile({
        ...profile.person,
        assessmentResults: { [DISSOCIATION_INVENTORY.test.slug]: { absorption: 50 } },
      }),
    ).dissociation,
  ).toBeUndefined();
});

test("each experiential profile has punctuated lens copy and distinct section takeaways", () => {
  for (const inventory of [DISSOCIATION_INVENTORY, CODEPENDENCY_INVENTORY]) {
    const def = inventory.test;
    const scoreCases = [
      scoreTest(def, Object.fromEntries(def.items.map((item) => [item.id, 1]))),
      scoreTest(def, Object.fromEntries(def.items.map((item) => [item.id, 3]))),
      ...def.dimensions.flatMap((dimension) =>
        [3, 5].map((answer) =>
          scoreTest(
            def,
            Object.fromEntries(
              def.items.map((item) => [item.id, item.dimension === dimension.key ? answer : 1]),
            ),
          ),
        ),
      ),
    ];
    for (const scores of scoreCases) {
      const p = buildProfile({
        name: "Example",
        dob: "",
        birthTime: "",
        birthPlace: "",
        assessmentResults: { [def.slug]: scores },
      });
      const reflection = experientialReflection(p);
      const result = reflection.dissociation ?? reflection.codependency;
      expect(result).toBeDefined();
      const { profile, takeaways } = result!;
      const report = generateDossier(p);
      const lens = report.sections.find(
        (section) => section.title === def.name + " — Assessment Lens",
      );
      const emotional = report.sections.find(
        (section) => section.title === "Emotional Processing",
      )!.body;
      const integrated = report.sections.find(
        (section) => section.title === "The Integrated Read",
      )!.body;

      expect(lens?.body).toContain(`Primary Profile: ${profile.label} — ${profile.summary}`);
      expect(lens?.body).toContain(def.disclaimer!);
      expect(lens?.bullets).toHaveLength(6);
      expect(report.executiveSummary).toContain(takeaways.synthesis);
      expect(emotional).toContain(takeaways.emotional);
      expect(integrated).toContain(takeaways.integrated);
      for (const [section, intended] of [
        [report.executiveSummary, takeaways.synthesis],
        [emotional, takeaways.emotional],
        [integrated, takeaways.integrated],
      ]) {
        expect(section).not.toContain(profile.summary);
        expect(section).not.toContain(def.disclaimer!);
        for (const other of Object.values(takeaways)) {
          if (other !== intended) expect(section).not.toContain(other);
        }
      }
    }
  }
});

test("combined dossier attributes the low psychopathy traits finding to its inventory", () => {
  const report = generateDossier(
    buildProfile({
      name: "Example",
      dob: "",
      birthTime: "",
      birthPlace: "",
      assessmentResults: {
        [DISSOCIATION_INVENTORY.test.slug]: {
          absorption: 50,
          drift: 50,
          blunting: 25,
          observer: 0,
        },
        [CODEPENDENCY_INVENTORY.test.slug]: {
          caretaking: 25,
          appeasement: 25,
          approval: 25,
          boundaries: 50,
        },
        "psychopathy-traits": {
          coolness: 25,
          instrumentality: 25,
          impulsivity: 25,
          reactivity: 25,
        },
      },
    }),
  );
  expect(report.executiveSummary).not.toContain(DISSOCIATION_INVENTORY.test.name);
  expect(report.executiveSummary).not.toContain(CODEPENDENCY_INVENTORY.test.name);
  expect(report.executiveSummary).toContain("Attention, immersion and emotional presence");
  expect(report.executiveSummary).toContain("Maintaining a distinct sense of your own needs");
  expect(
    report.sections.find((section) => section.title === "The Integrated Read")?.body,
  ).toContain(
    "In the Primary vs. Secondary Psychopathy inventory, neither core trait dimension reaches the moderate expression threshold.",
  );
});
