import { describe, expect, test } from "bun:test";
import { articleBySlug } from "../articles";
import { agencyReflection } from "../agency-reflection";
import { getAssessmentEntries } from "../assessment-discovery";
import { integratedRead } from "../integrated-read";
import { buildProfile } from "../profile";
import { psychologicalReflection } from "../psychological-reflection";
import { deriveAssessmentPatch, saveAssessmentSchema } from "../saved-assessments-validation";
import { dossierFor, generateCrossSection } from "../synthesis";
import { testBySlug } from "./index";
import {
  agencyProfile,
  LOCUS_OF_CONTROL_AGENCY_TEST as inventory,
} from "./locus-of-control-agency";
import { decodeAnswers, encodeAnswers, scoreTest } from "./types";

const slug = inventory.slug;
const keys = inventory.dimensions.map((d) => d.key);
const person = { name: "Example", dob: "", birthTime: "", birthPlace: "" };
const all = (v: number) => Object.fromEntries(inventory.items.map((item) => [item.id, v]));
const keyed = (v: number) =>
  Object.fromEntries(inventory.items.map((item) => [item.id, item.reverse ? 6 - v : v]));

describe("Locus of Control & Agency Inventory", () => {
  test("registry placement, length, balanced keys and article targets", () => {
    expect(testBySlug(slug)).toBe(inventory);
    expect(inventory.category).toBe("Sensitivity & Emotional Style");
    expect(inventory.items).toHaveLength(16);
    expect(new Set(inventory.items.map((item) => item.id)).size).toBe(16);
    expect(keys).toHaveLength(4);
    for (const key of keys) {
      const items = inventory.items.filter((item) => item.dimension === key);
      expect(items).toHaveLength(4);
      expect(items.filter((item) => item.reverse)).toHaveLength(2);
    }
    for (const source of inventory.articleSlugs ?? []) {
      expect(articleBySlug(source)).toBeDefined();
    }
  });

  test("all adjusted endpoints, neutral, agreement bias and mixed scoring", () => {
    for (const [v, expected] of [
      [1, 0],
      [3, 50],
      [5, 100],
    ] as const) {
      const scores = scoreTest(inventory, keyed(v));
      expect(scores).toEqual(Object.fromEntries(keys.map((key) => [key, expected])));
      expect(agencyProfile(scores).label).toBe("Mixed / Context-Dependent");
    }
    for (const raw of [1, 3, 5]) {
      expect(scoreTest(inventory, all(raw))).toEqual(
        Object.fromEntries(keys.map((key) => [key, 50])),
      );
    }
    const answers = keyed(3);
    answers[inventory.items[0]!.id] = 4; // direct 4, adjusted mean 3.25
    expect(scoreTest(inventory, answers)["internal"]).toBe(56);
    expect(
      decodeAnswers(inventory.items, encodeAnswers(inventory.items, answers), inventory.scale),
    ).toEqual(answers);
    expect(scoreTest(inventory, {})).toEqual({});
    expect(scoreTest(inventory, { ...answers, [inventory.items[0]!.id]: 6 })).toEqual({});
  });

  test("all four named orientations and near ties", () => {
    const labels = [
      "Strategic Internal",
      "External / Circumstance-Attuned",
      "Systemic Realist",
      "Guarded Autonomous",
    ];
    keys.forEach((key, index) => {
      const scores = { ...scoreTest(inventory, keyed(3)), [key]: 88 };
      expect(agencyProfile(scores).label).toBe(labels[index]!);
      expect(inventory.resultDetails?.(scores)).toHaveLength(3);
    });
    expect(
      agencyProfile({ internal: 88, chance: 81, powerfulOthers: 50, autonomyProtection: 50 }).label,
    ).toBe("Mixed / Context-Dependent");
    expect(
      agencyProfile({ internal: 63, chance: 0, powerfulOthers: 0, autonomyProtection: 0 }).label,
    ).toBe("Mixed / Context-Dependent");
  });

  test("account score validation, patch and dashboard entry", () => {
    const scores = scoreTest(inventory, keyed(4));
    const input = { assessmentSlug: slug, scores };
    const saved = saveAssessmentSchema.parse(input);
    const patch = deriveAssessmentPatch(saved);
    expect(patch.assessmentResults?.[slug]).toEqual(scores);
    const entry = getAssessmentEntries({ ...person, ...patch }).find(
      (entry) => entry.slug === slug,
    );
    expect(entry?.completed).toBe(true);
    expect(entry?.detail).toBe("Mixed / Context-Dependent");
    expect(
      saveAssessmentSchema.safeParse({ ...input, scores: { ...scores, internal: 101 } }).success,
    ).toBe(false);
    expect(
      saveAssessmentSchema.safeParse({ ...input, scores: { ...scores, internal: 75.1 } }).success,
    ).toBe(false);
    expect(saveAssessmentSchema.safeParse({ ...input, scores: { internal: 75 } }).success).toBe(
      false,
    );
    expect(
      saveAssessmentSchema.safeParse({ ...input, scores: { ...scores, extra: 50 } }).success,
    ).toBe(false);
  });

  test("standalone and cross-assessment dossier synthesis, including dense profiles", () => {
    const scores = { internal: 88, chance: 25, powerfulOthers: 69, autonomyProtection: 100 };
    const patch = inventory.dossierPatch!(scores);
    const standalone = buildProfile({ ...person, ...patch });
    expect(standalone.psychometricDomainCount).toBe(1);
    expect(agencyReflection(standalone)?.connections).toEqual([]);
    expect(integratedRead(standalone)).toContain("Confidence in personal influence coexists");
    const lens = dossierFor({ ...person, ...patch }).sections.find((section) =>
      section.title.includes(inventory.name),
    );
    expect(lens?.body).toContain("Guarded Autonomous");
    expect(lens?.bullets?.join(" ")).toContain("Hyper-Control & Autonomy Protection (100/100)");
    expect(lens?.bullets?.join(" ")).toContain("Primary Blind Spot");

    const combined = buildProfile({
      ...person,
      bigFive: { Conscientiousness: 83 },
      assessmentResults: {
        [slug]: scores,
        "intolerance-of-uncertainty": { predictability: 90, paralysis: 20, overall: 62 },
        "psychological-flexibility": { action: 88, acceptance: 25, overall: 70 },
        "defense-mechanisms": { anticipation: 88 },
        resilience: { resilience: 80 },
      },
    });
    const connections = psychologicalReflection(combined).connections.join(" ");
    for (const phrase of [
      "desire for predictability",
      "values-guided action",
      "Big Five Conscientiousness",
      "anticipatory coping",
    ])
      expect(connections).toContain(phrase);
    expect(
      generateCrossSection(combined).some((section) =>
        section.bullets?.some((bullet) =>
          bullet.includes("Autonomy protection and desire for predictability"),
        ),
      ),
    ).toBe(true);
    expect(integratedRead(combined)).toContain("Confidence in personal influence coexists");
    expect(integratedRead(combined)).toContain("desire for predictability");

    const absent = buildProfile({ ...person, bigFive: { Conscientiousness: 83 } });
    expect(agencyReflection(absent)).toBeUndefined();
    expect(integratedRead(absent)).not.toContain("agency responses");
    expect(
      agencyReflection(
        buildProfile({ ...person, assessmentResults: { [slug]: { internal: 88 } } }),
      ),
    ).toBeUndefined();
  });
});
