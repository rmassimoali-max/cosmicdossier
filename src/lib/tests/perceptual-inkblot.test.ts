import { saveAssessmentSchema } from "../saved-assessments-validation";
import {
  perceptualCoverage,
  perceptualCoverageReflection,
  hasPerceptualCoverage,
  perceptualUnavailableLabel,
} from "./perceptual-inkblot";
import { describe, expect, test } from "bun:test";
import {
  INKBLOT_PLATES,
  PERCEPTUAL_ARCHETYPES,
  scoreInkblots,
  type LocationChoice,
  type DeterminantChoice,
} from "@/data/assessments/perceptualInkblot10";
import {
  PERCEPTUAL_INKBLOT_TEST,
  inkblotResponsesToAnswers,
  inkblotAnswersToResponses,
  perceptualProfile,
  chromaticReflection,
} from "./perceptual-inkblot";

function responses(location: LocationChoice, determinant: DeterminantChoice) {
  return INKBLOT_PLATES.map((plate) => ({
    plate: plate.id,
    location,
    determinant,
  }));
}

function scores(location: LocationChoice, determinant: DeterminantChoice) {
  return PERCEPTUAL_INKBLOT_TEST.scoreAnswers!(
    inkblotResponsesToAnswers(responses(location, determinant)),
  );
}

describe("Bilateral Perceptual Inventory", () => {
  test("ten unique plates and twenty structured choices", () => {
    expect(INKBLOT_PLATES).toHaveLength(10);
    expect(new Set(INKBLOT_PLATES.map((p) => p.id)).size).toBe(10);
    expect(PERCEPTUAL_INKBLOT_TEST.items).toHaveLength(20);
    expect(INKBLOT_PLATES.filter((p) => p.chromatic)).toHaveLength(5);
  });

  test("all four archetypes retain expanded interpretations", () => {
    expect(PERCEPTUAL_ARCHETYPES).toHaveLength(4);

    for (const archetype of PERCEPTUAL_ARCHETYPES) {
      expect(archetype.interpretation.length).toBeGreaterThan(200);
      expect(archetype.ambiguity.length).toBeGreaterThan(100);
      expect(archetype.strengths).toHaveLength(3);
      expect(archetype.blindSpots).toHaveLength(3);
    }
  });

  test("scoring endpoints remain unchanged", () => {
    expect(scoreInkblots(responses("W", "M")).dimensions.holistic).toBe(100);
    expect(scoreInkblots(responses("W", "M")).dimensions.imaginative).toBe(100);
    expect(scoreInkblots(responses("D", "F")).dimensions.structural).toBe(100);
    expect(scoreInkblots(responses("D", "C")).dimensions.structural).toBe(0);
    expect(scoreInkblots(responses("S", "T")).dimensions.flexibility).toBe(100);
  });

  test("incomplete responses are rejected", () => {
    expect(() => scoreInkblots(responses("W", "M").slice(0, 9))).toThrow();
    expect(PERCEPTUAL_INKBLOT_TEST.scoreAnswers!({})).toEqual({});
  });

  test("all twenty selections round-trip", () => {
    const original = responses("Dd", "T");
    expect(inkblotAnswersToResponses(inkblotResponsesToAnswers(original))).toEqual(original);
  });

  test("unobserved dimensions retain explicit flags", () => {
    const result = scores("S", "T");

    expect(result["holisticUnobserved"]).toBe(1);
    expect(result["structuralUnobserved"]).toBe(1);
  });

  test("zero-count comparisons do not fabricate equal preferences", () => {
    const result = scores("S", "T");
    const summary = PERCEPTUAL_INKBLOT_TEST.resultSummary!(result);

    expect(summary.toLowerCase()).toContain("negative space");
    expect(summary).not.toContain(
      "Whole-image and detail-focused selections occurred equally often",
    );
    expect(summary).not.toContain("Recognizable form and atmosphere received equal emphasis");
  });

  test("summary uses real paragraph separators", () => {
    const summary = PERCEPTUAL_INKBLOT_TEST.resultSummary!(scores("W", "C"));

    expect(summary).toContain("\n\n");
    expect(summary).not.toContain("\\n");
  });

  test("secondary-style evidence uses singular and plural selection counts", () => {
    const selections = INKBLOT_PLATES.map((plate, index) => ({
      plate: plate.id,
      location: index === 0 ? ("D" as const) : index < 8 ? ("W" as const) : ("S" as const),
      determinant: index < 5 ? ("F" as const) : index < 8 ? ("C" as const) : ("T" as const),
    }));
    const result = PERCEPTUAL_INKBLOT_TEST.scoreAnswers!(inkblotResponsesToAnswers(selections));
    const narrative = PERCEPTUAL_INKBLOT_TEST.resultSummary!(result);
    expect(narrative).toContain("1 prominent-detail selection and 5 form selections");
    expect(narrative).not.toContain("1 prominent-detail selections");
  });

  test("tied archetypes remain visible", () => {
    const result = scores("W", "C");
    const label = PERCEPTUAL_INKBLOT_TEST.resultLabel!(result);

    expect(label).toContain("The Systems Synthesizer");
    expect(label).toContain("The Nuanced Empath");
  });

  test("expanded result details are connected", () => {
    const details = PERCEPTUAL_INKBLOT_TEST.resultDetails!(scores("W", "M"));

    expect(details.some((d) => d.label.startsWith("Archetype Read"))).toBe(true);
    expect(details.some((d) => d.label.startsWith("How You Process Ambiguity"))).toBe(true);
    expect(details.filter((d) => d.label.startsWith("Potential Strength"))).toHaveLength(3);
    expect(details.filter((d) => d.label.startsWith("Potential Blind Spot"))).toHaveLength(3);
  });

  test("legacy results retain interpretation without invented responses", () => {
    const legacy = Object.fromEntries(
      Object.entries(scores("W", "M")).filter(([key]) => !key.startsWith("ink-")),
    );

    expect(perceptualProfile(legacy)).toBeUndefined();
    expect(PERCEPTUAL_INKBLOT_TEST.resultDetails!(legacy).length).toBeGreaterThan(0);
  });

  test("chromatic comparisons distinguish direction and absence", () => {
    expect(
      chromaticReflection({
        achromaticAtmosphere: 20,
        chromaticAtmosphere: 80,
      }),
    ).toContain("considerably more prominent");

    expect(
      chromaticReflection({
        achromaticAtmosphere: 80,
        chromaticAtmosphere: 20,
      }),
    ).toContain("monochromatic compositions");

    expect(
      chromaticReflection({
        achromaticAtmosphere: 0,
        chromaticAtmosphere: 0,
      }),
    ).toContain("Other visual qualities");
  });
});

describe("perceptual response coverage", () => {
  test("one whole-image selection does not establish a broad holistic preference", () => {
    const selections = INKBLOT_PLATES.map((plate, index) => ({
      plate: plate.id,
      location: index === 0 ? ("W" as const) : ("S" as const),
      determinant: "F" as const,
    }));

    const result = PERCEPTUAL_INKBLOT_TEST.scoreAnswers!(inkblotResponsesToAnswers(selections));

    expect(result["holistic"]).toBe(100);
    expect(result["structural"]).toBe(100);

    expect(perceptualCoverage(result, "holistic")).toBe(1);
    expect(perceptualCoverage(result, "structural")).toBe(10);

    expect(hasPerceptualCoverage(result, "holistic")).toBe(false);
    expect(hasPerceptualCoverage(result, "structural")).toBe(true);

    expect(perceptualCoverageReflection(result, "holistic")).toContain("negative space");
    expect(perceptualUnavailableLabel(result, "holistic")).toBe("N/A (Negative-Space Dominant)");

    expect(PERCEPTUAL_INKBLOT_TEST.resultSummary!(result)).toContain("The Lateral Investigator");

    expect(PERCEPTUAL_INKBLOT_TEST.resultSummary!(result)).toContain("on 9 of 10 plates");
  });

  test("zero qualifying responses remain unobserved", () => {
    const result = scores("S", "M");

    expect(perceptualCoverage(result, "holistic")).toBe(0);
    expect(perceptualCoverage(result, "structural")).toBe(0);

    expect(hasPerceptualCoverage(result, "holistic")).toBe(false);
    expect(hasPerceptualCoverage(result, "structural")).toBe(false);
  });

  test("complete response coverage retains the existing interpretation", () => {
    const result = scores("W", "F");

    expect(perceptualCoverage(result, "holistic")).toBe(10);
    expect(perceptualCoverage(result, "structural")).toBe(10);

    expect(hasPerceptualCoverage(result, "holistic")).toBe(true);
    expect(hasPerceptualCoverage(result, "structural")).toBe(true);

    expect(perceptualCoverageReflection(result, "holistic")).toBeUndefined();
    expect(perceptualCoverageReflection(result, "structural")).toBeUndefined();
  });

  test("legacy snapshots cannot establish response coverage", () => {
    const result = scores("W", "F");

    const legacy = Object.fromEntries(
      Object.entries(result).filter(([key]) => !key.startsWith("ink-")),
    );

    expect(perceptualCoverage(legacy, "holistic")).toBeUndefined();
    expect(hasPerceptualCoverage(legacy, "holistic")).toBe(false);

    expect(perceptualCoverageReflection(legacy, "holistic")).toContain("earlier saved result");
  });
});

describe("holistic score availability boundaries", () => {
  for (const count of [0, 1, 2, 3, 4, 5, 10]) {
    test(`correct availability with ${count} qualifying responses`, () => {
      const selections = INKBLOT_PLATES.map((plate, index) => ({
        plate: plate.id,
        location: index < count ? ("W" as const) : ("S" as const),
        determinant: "F" as const,
      }));

      const result = PERCEPTUAL_INKBLOT_TEST.scoreAnswers!(inkblotResponsesToAnswers(selections));

      expect(result["holisticUnobserved"]).toBe(count < 3 ? 1 : 0);
      expect(perceptualUnavailableLabel(result, "holistic")).toBe(
        count < 3 ? "N/A (Negative-Space Dominant)" : undefined,
      );
      expect(hasPerceptualCoverage(result, "holistic")).toBe(count >= 5);

      if (count === 1 || count === 2) {
        const historical = { ...result, holisticUnobserved: 0 };
        expect(perceptualUnavailableLabel(historical, "holistic")).toBe(
          "N/A (Negative-Space Dominant)",
        );
      }
    });
  }
});

describe("historical perceptual result compatibility", () => {
  for (const count of [1, 2]) {
    test(`accepts historical flags with ${count} qualifying responses`, () => {
      const selections = INKBLOT_PLATES.map((plate, index) => ({
        plate: plate.id,
        location: index < count ? ("W" as const) : ("S" as const),
        determinant: "F" as const,
      }));

      const current = PERCEPTUAL_INKBLOT_TEST.scoreAnswers!(inkblotResponsesToAnswers(selections));

      const historical = { ...current, holisticUnobserved: 0 };

      for (const result of [current, historical]) {
        expect(
          saveAssessmentSchema.safeParse({
            assessmentSlug: "perceptual-inkblot",
            scores: result,
          }).success,
        ).toBe(true);
      }

      expect(perceptualUnavailableLabel(historical, "holistic")).toBe(
        "N/A (Negative-Space Dominant)",
      );

      expect(
        saveAssessmentSchema.safeParse({
          assessmentSlug: "perceptual-inkblot",
          scores: { ...historical, structural: 50 },
        }).success,
      ).toBe(false);
    });
  }
});
