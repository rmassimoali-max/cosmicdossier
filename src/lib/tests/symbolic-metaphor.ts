import type { TestDef } from "./types";
import {
  SYMBOLIC_DISCLAIMER,
  SYMBOLIC_ORIENTATIONS,
  SYMBOLIC_PROMPTS,
  type SymbolicOrientation,
} from "@/data/assessments/symbolicMetaphor12";

export const SYMBOLIC_ITEMS = SYMBOLIC_PROMPTS.map((prompt) => ({
  id: prompt.id,
  dimension: "symbolic",
  text: prompt.text,
  choices: prompt.choices,
}));

export const SYMBOLIC_ITEM_COUNT = SYMBOLIC_ITEMS.length;

function emptyCounts(): Record<SymbolicOrientation, number> {
  return {
    architect: 0,
    seeker: 0,
    sentinel: 0,
    wayfarer: 0,
  };
}

export function symbolicProfile(answers: Record<string, number>) {
  const counts = emptyCounts();
  const responses: Record<string, number> = {};

  for (const item of SYMBOLIC_ITEMS) {
    const answer = answers[item.id];

    if (typeof answer !== "number" || !Number.isInteger(answer) || answer < 1 || answer > 4) {
      throw new Error("Twelve complete symbolic responses are required.");
    }

    const choice = item.choices[answer - 1]!;

    responses[item.id] = answer;
    counts[choice.value]++;
  }

  const ranked = SYMBOLIC_ORIENTATIONS.map((orientation) => ({
    ...orientation,
    count: counts[orientation.key],
    percentage: (counts[orientation.key] / SYMBOLIC_ITEM_COUNT) * 100,
  })).sort((a, b) => b.count - a.count);

  const highest = ranked[0]!.count;
  const primary = ranked.filter((entry) => entry.count === highest);

  const nextScore = ranked.find((entry) => entry.count < highest)?.count;

  const secondary =
    nextScore !== undefined && nextScore > 0 && highest - nextScore <= 2
      ? ranked.filter((entry) => entry.count === nextScore)
      : [];

  const balanced = primary.length === SYMBOLIC_ORIENTATIONS.length;

  const signature = [...primary, ...secondary];

  const label = balanced
    ? "Balanced Archetypal Distribution"
    : signature.length > 2
      ? "The " + signature.map((entry) => entry.shortName).join("–")
      : signature.length === 2
        ? "The " + signature.map((entry) => entry.shortName).join("–")
        : primary[0]!.name;

  const summary = [
    balanced
      ? "Your symbolic choices distribute equal emphasis across order, meaning, connection and autonomy. All four orientations share the leading position in this session."
      : primary.length > 1
        ? "Your symbolic choices share their strongest emphasis across " +
          primary.map((entry) => entry.name).join(" and ") +
          ". These orientations hold equal prominence within your selected metaphors."
        : primary[0]!.gravity,
    secondary.length
      ? "Your complementary symbolic emphasis centers on " +
        secondary.map((entry) => entry.label.toLowerCase()).join(" and ") +
        ". These orientations contribute a secondary perspective to your archetypal signature."
      : "",
  ]
    .filter(Boolean)
    .join(" ");

  return {
    responses,
    counts,
    ranked,
    primary,
    secondary,
    balanced,
    label,
    summary,
  };
}

export function scoreSymbolicMetaphor(answers: Record<string, number>): Record<string, number> {
  const profile = symbolicProfile(answers);

  return {
    ...profile.responses,
    ...Object.fromEntries(profile.ranked.map((entry) => [entry.key, Math.round(entry.percentage)])),
  };
}

export function validateSymbolicScores(scores: Record<string, number>) {
  const expected = scoreSymbolicMetaphor(scores);

  if (
    Object.keys(scores).length !== Object.keys(expected).length ||
    Object.entries(expected).some(([key, value]) => scores[key] !== value)
  ) {
    throw new Error("Invalid or inconsistent symbolic scores.");
  }

  return symbolicProfile(scores);
}

export const SYMBOLIC_METAPHOR_TEST: TestDef = {
  slug: "symbolic-metaphor",
  name: "Symbolic Metaphor & Archetypal Projection",
  category: "Projective, State & Perceptual Assessments",
  tagline:
    "Twelve symbolic choices. Explore the archetypal motifs and implicit drives you project onto space, shadow, and pressure.",
  metaDescription:
    "Explore your symbolic preferences across twelve evocative scenarios and discover your Architect, Seeker, Sentinel or Wayfarer archetypal signature.",
  whatItMeasures:
    "Relative preferences for symbolic themes of structure, meaning, connection and autonomy across twelve forced-choice scenarios.",
  background:
    "Inspired by Jungian symbolic amplification and research distinguishing implicit from self-attributed motives, this original inventory uses structured metaphor selections to support reflection on personally meaningful themes.",
  minutes: "~3 minutes",
  disclaimer: SYMBOLIC_DISCLAIMER,
  scale: {
    min: 1,
    max: 4,
    labels: ["First", "Second", "Third", "Fourth"],
  },
  answerMode: "choice",
  items: SYMBOLIC_ITEMS,
  dimensions: SYMBOLIC_ORIENTATIONS.map((orientation) => ({
    key: orientation.key,
    label: orientation.name,
    blurb: orientation.gravity,
    bands: [
      {
        min: 0,
        max: 0,
        label: "Not selected",
        text: "This orientation was not selected in your symbolic responses.",
      },
      {
        min: 1,
        max: 100,
        label: "Selected symbolic orientation",
        text: orientation.gravity,
      },
    ],
  })),
  scoreAnswers: scoreSymbolicMetaphor,
  resultLabel: (scores) => validateSymbolicScores(scores).label,
  resultSummary: (scores) => validateSymbolicScores(scores).summary,
  resultDetails: (scores) => {
    const profile = validateSymbolicScores(scores);

    return [
      ...[...profile.primary, ...profile.secondary].flatMap((orientation) => [
        {
          label: `${orientation.name}: Core Symbolic Gravity`,
          text: orientation.gravity,
        },
        {
          label: `${orientation.name}: Defensive Instinct Under Pressure`,
          text: orientation.defense,
        },
        {
          label: `${orientation.name}: Shadow Blind Spot`,
          text: orientation.shadow,
        },
      ]),
      {
        label: "Symbolic Distribution",
        text:
          profile.ranked
            .map((entry) => `${entry.name}: ${entry.count}/12 (${entry.percentage.toFixed(1)}%)`)
            .join(". ") + ".",
      },
    ];
  },
  archetypeNote: () => ({
    slugs: [],
    text: "Explore your archetypal signature through the relationship between structure, meaning, connection and autonomy.",
  }),
  dossierPatch: (scores) => {
    validateSymbolicScores(scores);

    return {
      assessmentResults: {
        "symbolic-metaphor": scores,
      },
    };
  },
};
