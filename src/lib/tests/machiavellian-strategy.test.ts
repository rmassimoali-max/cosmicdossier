import { describe, expect, test } from "bun:test";
import {
  MACHIAVELLIAN_STRATEGY_TEST as inventory,
  machiavellianStrategyFromScores,
  scoreMachiavellianStrategy,
  STRATEGY_DISCLAIMER,
} from "./machiavellian-strategy";
import { scoreTest } from "./types";
import { testsInCategory, testBySlug } from "./index";
import { saveAssessmentSchema, deriveAssessmentPatch } from "../saved-assessments-validation";
import {
  assessmentStorageKey,
  createAssessmentCompletion,
  usesAssessmentCompletion,
} from "../assessment-completion";
import { dossierSnapshot, hydrateSavedResults } from "../dossier-state";
import { emptyPerson } from "../session";
import { dossierFor } from "../synthesis";
import { buildDossier } from "../generate";
import { buildDossierPdf } from "../pdf";
import { machiavellianStrategyLens } from "../machiavellian-strategy-lens";

const keys = inventory.dimensions.map((entry) => entry.key);
const slug = inventory.slug;
const title = "Machiavellian Strategy & Social Chess — Assessment Lens";
const answerFor = (values: number[]) =>
  Object.fromEntries(
    inventory.items.map((item) => {
      const value = values[keys.indexOf(item.dimension)]!;
      return [item.id, item.reverse ? 6 - value : value];
    }),
  );
const scoresFor = (values: number[]) => scoreTest(inventory, answerFor(values));

describe("Machiavellian Strategy & Social Chess Inventory", () => {
  test("four original interleaved subscales, six items and three reverse items each", () => {
    expect(inventory.items).toHaveLength(24);
    expect(new Set(inventory.items.map((item) => item.id)).size).toBe(24);
    expect(new Set(inventory.items.map((item) => item.text)).size).toBe(24);
    expect(inventory.scale.labels).toHaveLength(5);
    for (const key of keys) {
      expect(inventory.items.filter((item) => item.dimension === key)).toHaveLength(6);
      expect(inventory.items.filter((item) => item.dimension === key && item.reverse)).toHaveLength(
        3,
      );
    }
    expect(testsInCategory("Dark Traits").map((entry) => entry.slug)).toEqual([
      "dark-triad",
      "narcissistic-dynamics",
      "psychopathy-traits",
      slug,
    ]);
    expect(testBySlug(slug)).toBe(inventory);
  });

  test("reverse scoring, exact raw means, percentage range, and index", () => {
    const profile = machiavellianStrategyFromScores(scoresFor([2, 5, 4, 3]));
    expect(profile.ranked.map((entry) => entry.mean)).toEqual([5, 4, 3, 2]);
    expect(profile.ranked.map((entry) => entry.percentage)).toEqual([100, 75, 50, 25]);
    expect(profile.overallMean).toBe(3.5);
    expect(profile.overallPercentage).toBe(62.5);
    expect(profile.primaryLabel).toBe("Strategic Calculation");
    expect(profile.secondaryLabel).toBe("Emotional Detachment");
    for (const n of [1, 5]) {
      const extremum = machiavellianStrategyFromScores(scoresFor([n, n, n, n]));
      expect(extremum.overallMean).toBe(n);
      expect(extremum.overallPercentage).toBe(n === 1 ? 0 : 100);
      expect(extremum.primary).toHaveLength(4);
      expect(extremum.secondaryLabel).toBe("No distinct secondary style");
    }
    expect(
      machiavellianStrategyFromScores(
        scoreTest(inventory, Object.fromEntries(inventory.items.map((item) => [item.id, 5]))),
      ).overallMean,
    ).toBe(3);
  });

  test("every attainable raw total reconstructs exactly; tied ranked groups are distinct", () => {
    for (let raw = 6; raw <= 30; raw++) {
      const answers = Object.fromEntries(
        inventory.items.map((item) => {
          const position = inventory.items
            .filter((other) => other.dimension === item.dimension)
            .indexOf(item);
          const adjusted = 1 + Math.max(0, Math.min(4, raw - 6 - position * 4));
          return [item.id, item.reverse ? 6 - adjusted : adjusted];
        }),
      );
      expect(
        machiavellianStrategyFromScores(scoreMachiavellianStrategy(answers)).ranked.every(
          (entry) => entry.raw === raw,
        ),
      ).toBe(true);
    }
    const tied = machiavellianStrategyFromScores(scoresFor([5, 5, 3, 3]));
    expect(tied.primaryLabel).toBe("Cynical Worldview & Strategic Calculation");
    expect(tied.secondaryLabel).toBe("Emotional Detachment & Impression & Alliance Management");
  });

  test("rejects missing, fractional, impossible and unknown scores, accepts scoped receipts", () => {
    const scores = scoresFor([1, 5, 3, 2]);
    expect(() => scoreMachiavellianStrategy({})).toThrow();
    for (const value of [0, 6, 1.5, NaN])
      expect(() =>
        scoreMachiavellianStrategy({ ...answerFor([1, 5, 3, 2]), [inventory.items[0]!.id]: value }),
      ).toThrow();
    expect(saveAssessmentSchema.safeParse({ assessmentSlug: slug, scores }).success).toBe(true);
    for (const broken of [
      { ...scores, [keys[0]!]: 1 },
      { ...scores, extra: 0 },
      { ...scores, [keys[0]!]: 12.5 },
    ]) {
      expect(saveAssessmentSchema.safeParse({ assessmentSlug: slug, scores: broken }).success).toBe(
        false,
      );
    }
    const receipt = createAssessmentCompletion(slug, scores);
    expect(usesAssessmentCompletion(slug)).toBe(true);
    expect(receipt.saved).toBe(false);
    const expectedAccountId = "8131b2fc-62e3-4826-96ca-d3a556c318a2";
    expect(
      saveAssessmentSchema.safeParse({
        assessmentSlug: slug,
        scores,
        completionId: receipt.id,
        expectedAccountId,
      }).success,
    ).toBe(true);
    expect(
      saveAssessmentSchema.safeParse({ assessmentSlug: slug, scores, completionId: receipt.id })
        .success,
    ).toBe(false);
    expect(assessmentStorageKey(slug, null, 1)).not.toBe(
      assessmentStorageKey(slug, expectedAccountId, 1),
    );
    expect(assessmentStorageKey(slug, null, 1)).not.toBe(
      assessmentStorageKey("schema-modes", null, 1),
    );
    expect(assessmentStorageKey(slug, null, 1)).not.toBe(assessmentStorageKey(slug, null, 2));
  });

  test("lens is synthesis first, sorted, tier-calibrated, with a single footer and integrated cross-read", () => {
    const scores = scoresFor([1, 5, 4, 3]);
    const dark = { machiavellianism: 80, narcissism: 50, psychopathy: 33 };
    const lens = machiavellianStrategyLens(scores, { "dark-triad": dark });
    expect(lens.body).toContain("Strategic Calculation");
    expect(lens.body).toContain("Emotional Detachment");
    expect(lens.body).toContain("Dark Triad");
    expect(lens.body).not.toContain(STRATEGY_DISCLAIMER);
    expect(lens.bullets).toHaveLength(4);
    expect(lens.bullets?.[0]).toStartWith("Strategic Calculation: 5.00/5.00 (100%).");
    expect(lens.bullets?.[1]).toStartWith("Emotional Detachment: 4.00/5.00 (75%).");
    expect(lens.bullets?.at(-1)).toStartWith("Cynical Worldview: 1.00/5.00 (0%).");
    expect(lens.footer).toBe(STRATEGY_DISCLAIMER);
    const low = machiavellianStrategyLens(scoresFor([1, 1, 1, 1]));
    expect(low.body).toContain("relatively little endorsement");
    expect(low.bullets?.every((entry) => entry.includes("1.00/5.00 (0%)"))).toBe(true);
    const person = { ...emptyPerson(), assessmentResults: { [slug]: scores, "dark-triad": dark } };
    const report = dossierFor(person);
    expect(report.sections.find((section) => section.title === title)).toEqual(lens);
    expect(
      report.sections.find((section) => section.title === "The Integrated Read")?.body,
    ).toContain("Machiavellian Strategy & Social Chess");
    expect(dossierFor(emptyPerson()).sections.some((section) => section.title === title)).toBe(
      false,
    );
    expect(
      dossierFor({ ...person, assessmentResults: { [slug]: { bogus: 3 } } }).sections.some(
        (section) => section.title === title,
      ),
    ).toBe(false);
    const patch = deriveAssessmentPatch({ assessmentSlug: slug, scores });
    expect(patch.assessmentResults?.[slug]).toEqual(scores);
    const hydrated = hydrateSavedResults(dossierSnapshot({ p1: emptyPerson() }), [
      {
        assessment_slug: slug,
        display_label: inventory.name,
        scores,
        result_version: 1,
        source_label: null,
      },
    ]);
    expect(hydrated.p1.assessmentResults?.[slug]).toEqual(scores);
  });

  test("cross-reads valid narcissistic, psychopathy and agency snapshots only when present", () => {
    const neutral = (testSlug: string) => {
      const test = testBySlug(testSlug)!;
      return scoreTest(test, Object.fromEntries(test.items.map((item) => [item.id, 3])));
    };
    const scores = scoresFor([4, 5, 3, 2]);
    const results = {
      [slug]: scores,
      "narcissistic-dynamics": neutral("narcissistic-dynamics"),
      "psychopathy-traits": neutral("psychopathy-traits"),
      "locus-of-control-agency": neutral("locus-of-control-agency"),
    };
    const report = dossierFor({ ...emptyPerson(), assessmentResults: results });
    const lens = report.sections.find((section) => section.title === title)!;
    expect(lens.body).toContain("Narcissistic Dynamics");
    expect(lens.body).toContain("Psychopathy Traits");
    const integrated = report.sections.find(
      (section) => section.title === "The Integrated Read",
    )!.body;
    expect(integrated).toContain("Machiavellian Strategy & Social Chess");
    expect(integrated).toContain("Locus of Control / Agency");
    const isolated = dossierFor({ ...emptyPerson(), assessmentResults: { [slug]: scores } });
    expect(
      isolated.sections.find((section) => section.title === "The Integrated Read")?.body,
    ).not.toContain("Machiavellian Strategy & Social Chess");
  });

  test("PDF retains compact lens, last bullet and footer on the same page", async () => {
    const person = { ...emptyPerson(), assessmentResults: { [slug]: scoresFor([1, 5, 4, 3]) } };
    const dossier = buildDossier(person);
    const lens = dossier.sections.find((section) => section.title === title)!;
    expect(lens.body).toContain("• Strategic Calculation: 5.00/5.00 (100%)");
    const doc = await buildDossierPdf({ person, dossier: { ...dossier, sections: [lens] } });
    const output = doc.output();
    const footer = "Unvalidated educational self-report; not diagnostic.";
    expect(output.split(footer)).toHaveLength(2);
    const page = output.split("endstream").find((stream) => stream.includes(footer));
    expect(page).toContain("Cynical Worldview: 1.00/5.00");
    expect(page).toContain("Strategic Calculation: 5.00/5.00");
  });
});
