import type { TestDef } from "./types";
import {
  RELATIONAL_DISCLAIMER,
  RELATIONAL_LENSES,
  RELATIONAL_PLATES,
  type RelationalLens,
} from "@/data/assessments/relationalApperception8";

export const RELATIONAL_ITEMS = RELATIONAL_PLATES.flatMap((plate) => [
  {
    id: `rel-${plate.id}-tension`,
    dimension: "tension",
    text: "What is the central tension in this scene?",
    choices: plate.tension,
  },
  {
    id: `rel-${plate.id}-resolution`,
    dimension: "resolution",
    text: "How does this moment resolve?",
    choices: plate.resolution,
  },
]);

function emptyCounts(): Record<RelationalLens, number> {
  return {
    hypervigilant: 0,
    autonomous: 0,
    caretaking: 0,
    grounded: 0,
  };
}

export function relationalProfile(answers: Record<string, number>) {
  const tension = emptyCounts();
  const resolution = emptyCounts();

  const responses: Record<string, number> = {};

  for (const item of RELATIONAL_ITEMS) {
    const answer = answers[item.id];

    if (typeof answer !== "number" || !Number.isInteger(answer) || answer < 1 || answer > 4) {
      throw new Error("Sixteen complete relational responses are required.");
    }

    const choice = item.choices[answer - 1]!;
    responses[item.id] = answer;

    const target = item.dimension === "tension" ? tension : resolution;
    target[choice.value]++;
  }

  const ranked = RELATIONAL_LENSES.map((lens) => {
    const count = tension[lens.key] + resolution[lens.key];

    return {
      ...lens,
      count,
      percentage: (count / 16) * 100,
      tension: tension[lens.key],
      resolution: resolution[lens.key],
    };
  }).sort((a, b) => b.count - a.count);

  const highest = ranked[0]!.count;
  const primary = ranked.filter((lens) => lens.count === highest);

  const nextScore = ranked.find((lens) => lens.count < highest)?.count;

  const secondary =
    nextScore !== undefined && nextScore > 0 && highest - nextScore <= 3
      ? ranked.filter((lens) => lens.count === nextScore)
      : [];

  const agencyIndex = (resolution.grounded / 8) * 100;

  const protectiveResolutions = resolution.hypervigilant + resolution.autonomous;

  const protectiveTensions = tension.hypervigilant + tension.autonomous;

  const agencyShift = resolution.grounded - tension.grounded;
  const protectiveShift = protectiveResolutions - protectiveTensions;

  const shiftSummary = [
    agencyShift > 0
      ? "Your expected outcomes introduce mutual agency more frequently than your initial interpretations."
      : agencyShift < 0
        ? "Your expected outcomes emphasize mutual agency less frequently than your initial interpretations."
        : "Mutual agency receives equal emphasis in your initial interpretations and expected outcomes.",
    protectiveShift > 0
      ? "Rejection and self-protective distance receive greater emphasis in the expected resolutions."
      : protectiveShift < 0
        ? "Rejection and self-protective distance receive less emphasis in the expected resolutions."
        : "The combined emphasis on rejection and self-protective distance remains unchanged.",
  ].join(" ");

  const label = primary.map((lens) => lens.name).join(" / ");

  const summary = [
    primary.length > 1
      ? "Your responses distribute the strongest emphasis across " +
        primary.map((lens) => lens.label).join(" and ") +
        ". These lenses share the leading position in this session."
      : primary[0]!.interpretation,
    secondary.length
      ? "Your secondary narrative emphasis is " +
        secondary.map((lens) => lens.label).join(" and ") +
        "."
      : "",
    shiftSummary,
  ]
    .filter(Boolean)
    .join(" ");

  return {
    responses,
    ranked,
    primary,
    secondary,
    tension,
    resolution,
    agencyIndex,
    protectiveResolutions,
    caretakingResolutions: resolution.caretaking,
    agencyShift,
    protectiveShift,
    shiftSummary,
    label,
    summary,
  };
}

export function scoreRelationalApperception(
  answers: Record<string, number>,
): Record<string, number> {
  const profile = relationalProfile(answers);

  return {
    ...profile.responses,
    ...Object.fromEntries(profile.ranked.map((lens) => [lens.key, Math.round(lens.percentage)])),
    agency: profile.agencyIndex,
  };
}

export function validateRelationalScores(scores: Record<string, number>) {
  const expected = scoreRelationalApperception(scores);

  if (
    Object.keys(scores).length !== Object.keys(expected).length ||
    Object.entries(expected).some(([key, value]) => scores[key] !== value)
  ) {
    throw new Error("Invalid or inconsistent relational scores.");
  }

  return relationalProfile(scores);
}

export const RELATIONAL_APPERCEPTION_TEST: TestDef = {
  slug: "relational-apperception",
  name: "Relational Apperception Inventory",
  category: "Projective, State & Perceptual Assessments",
  tagline:
    "Eight ambiguous interpersonal scenes. Explore the hidden narratives you project onto closeness, distance, and tension.",
  metaDescription:
    "Explore how you interpret closeness, distance and interpersonal tension through eight illustrated scenes in this free 16-item relational apperception inventory.",
  whatItMeasures:
    "Selected interpretations of interpersonal ambiguity, relational responsibility, anticipated rejection, autonomy and mutual agency.",
  background:
    "Inspired by thematic apperception and object-relations approaches to interpersonal representation, this original inventory uses structured narrative choices across eight illustrated scenes.",
  minutes: "~4 minutes",
  disclaimer: RELATIONAL_DISCLAIMER,
  scale: {
    min: 1,
    max: 4,
    labels: ["First", "Second", "Third", "Fourth"],
  },
  answerMode: "choice",
  items: RELATIONAL_ITEMS,
  dimensions: RELATIONAL_LENSES.map((lens) => ({
    key: lens.key,
    label: lens.label,
    blurb: lens.interpretation,
    bands: [
      {
        min: 0,
        max: 0,
        label: "Not selected",
        text: "This narrative lens was not selected in your responses.",
      },
      {
        min: 1,
        max: 100,
        label: "Selected narrative lens",
        text: lens.interpretation,
      },
    ],
  })),
  scoreAnswers: scoreRelationalApperception,
  resultLabel: (scores) => relationalProfile(scores).label,
  resultSummary: (scores) => relationalProfile(scores).summary,
  resultDetails: (scores) => {
    const profile = relationalProfile(scores);

    return [
      ...[...profile.primary, ...profile.secondary].map((lens) => ({
        label: `${lens.label} (${lens.count}/16)`,
        text: lens.interpretation,
      })),
      {
        label: "Narrative Agency Index",
        text:
          `${profile.resolution.grounded}/8 resolutions emphasize mutual agency ` +
          `(${profile.agencyIndex}%). ` +
          `${profile.caretakingResolutions}/8 emphasize caretaking and ` +
          `${profile.protectiveResolutions}/8 emphasize rejection or self-protective distance.`,
      },
      {
        label: "Tension vs. Resolution Shift",
        text: profile.shiftSummary,
      },
    ];
  },
  archetypeNote: () => ({
    slugs: [],
    text: "Explore your narrative lenses as descriptive patterns in your selected stories.",
  }),
  dossierPatch: (scores) => {
    validateRelationalScores(scores);

    return {
      assessmentResults: {
        "relational-apperception": scores,
      },
    };
  },
};
