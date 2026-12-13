import type { TestDef, TestItem } from "./types";
import { scoreDimensions } from "./types";

const SCALE = {
  min: 1,
  max: 5,
  labels: ["Strongly Disagree", "Disagree", "Neutral", "Agree", "Strongly Agree"],
};

export const NARCISSISTIC_SUBTYPES = ["grandiose", "vulnerable", "communal"] as const;

export type NarcissisticSubtype = (typeof NARCISSISTIC_SUBTYPES)[number];

export const SUBTYPE_LABELS: Record<NarcissisticSubtype, string> = {
  grandiose: "Grandiose / Agentic",
  vulnerable: "Vulnerable / Covert",
  communal: "Communal",
};

export const NARCISSISTIC_TIERS = [
  "Low / Unpronounced",
  "Moderate Expression",
  "Elevated Pattern",
  "Marked / Dominant Pattern",
] as const;

export type NarcissisticTier = (typeof NARCISSISTIC_TIERS)[number];

// Original items informed by contemporary narcissism research.
// These are not items from the PNI, NPI, or CNI.
const ITEM_BANK: Record<NarcissisticSubtype, string[]> = {
  grandiose: [
    "I expect others to recognize me as one of the most capable people in a group.",
    "Being admired by others strengthens my sense of personal worth.",
    "I feel most comfortable in social situations when my influence is greater than that of others.",
    "I believe exceptional people deserve privileges that ordinary people do not.",
    "Being treated as average feels beneath the person I believe myself to be.",
    "I find myself steering conversations toward my accomplishments or abilities.",
    "I feel diminished when someone else receives the recognition I believe I deserve.",
    "I resist criticism that challenges my view of myself as unusually capable.",
  ],
  vulnerable: [
    "Even subtle signs of criticism can leave me feeling deeply diminished.",
    "I privately resent people who receive the recognition I believe should have been mine.",
    "My sense of personal worth changes sharply depending on how others respond to me.",
    "When my shortcomings are exposed, I experience an intense sense of shame.",
    "I withdraw from people when I feel they have failed to appreciate my value.",
    "I often feel misunderstood because others fail to recognize what makes me exceptional.",
    "I conceal my need for recognition because admitting it feels humiliating.",
    "I alternate between feeling inferior to others and privately believing I am superior to them.",
  ],
  communal: [
    "Being recognized as the most caring person in a group is important to my self-esteem.",
    "I feel resentful when my sacrifices for others go unacknowledged.",
    "I take pride in being more morally considerate than most people.",
    "Being indispensable to someone strengthens my sense of personal importance.",
    "I feel diminished when another person receives more praise for helping than I do.",
    "I want others to recognize the exceptional lengths I go to for them.",
    "I feel especially valuable when I am the person who rescues someone from difficulty.",
    "When someone questions my generosity, I experience it as an attack on my personal worth.",
  ],
};

// Interleave subtypes while keeping stable item identifiers.
const ITEMS: TestItem[] = Array.from({ length: 8 }, (_, index) =>
  NARCISSISTIC_SUBTYPES.map((dimension) => ({
    id: `nds-${dimension}-${index + 1}`,
    text: ITEM_BANK[dimension][index]!,
    dimension,
  })),
).flat();

const INTERPRETATIONS: Record<NarcissisticSubtype, readonly [string, string, string, string]> = {
  grandiose: [
    "Your responses indicate limited reliance on exceptional status, admiration, or interpersonal dominance to establish personal worth. You report little investment in maintaining superiority when recognition is absent or your abilities are challenged.",

    "Your responses indicate a noticeable investment in recognition, competence, and social standing. Admiration contributes to your self-esteem, and unfavorable comparisons register as meaningful frustrations. Status is a source of validation without emerging as an elevated regulation pattern.",

    "You report a pronounced pattern of regulating self-esteem through achievement, admiration, and exceptional standing. Recognition reinforces your preferred self-image, while criticism and unfavorable comparisons challenge it. Interpersonal influence and distinction occupy an important place in how you establish personal value.",

    "Your responses indicate a marked reliance on exceptionalism, admiration, and interpersonal influence. Your reported regulation strategy centers on preserving a distinguished self-image, with criticism, ordinary treatment, and competing recognition carrying substantial emotional weight. Status functions as a central source of validation, creating tension between maintaining personal distinction and recognizing the equal standing of others.",
  ],

  vulnerable: [
    "Your responses indicate limited endorsement of shame-sensitive narcissistic regulation. You report little reliance on concealed superiority, resentful comparison, or withdrawal in response to insufficient recognition. Threats to your social image do not emerge as a pronounced theme in this inventory.",

    "Your responses indicate a noticeable sensitivity to recognition, criticism, and unfavorable comparison. Feeling overlooked carries emotional significance, and private resentment or withdrawal forms part of your reported response to interpersonal disappointment. These tendencies are present without reaching an elevated pattern.",

    "You report a pronounced pattern of self-esteem regulation organized around sensitivity to evaluation, shame, and unmet recognition needs. Personal worth is closely connected to how you experience others' regard. Withdrawal, concealed resentment, and private exceptionalism feature in your reported efforts to protect a threatened self-image.",

    "Your responses indicate a marked pattern of shame-sensitive self-esteem regulation. Recognition carries substantial emotional importance, while criticism, exclusion, and unfavorable comparisons register as threats to personal worth. Your reported pattern combines a strong need to be understood and valued with defensive withdrawal, resentment, and tension between feelings of inadequacy and exceptionalism.",
  ],

  communal: [
    "Your responses indicate limited reliance on being exceptionally caring, generous, or indispensable as a source of personal distinction. You report little need for moral recognition or public acknowledgment of your sacrifices. Helping others does not emerge as a pronounced status-based regulation strategy.",

    "Your responses indicate that recognition for generosity, loyalty, and helpfulness contributes to your self-esteem. Appreciation matters, and insufficient acknowledgment carries some interpersonal frustration. Being valued for your contributions is a noticeable but not elevated source of personal distinction.",

    "You report a pronounced pattern of regulating self-esteem through generosity, moral standing, and interpersonal indispensability. Being recognized as exceptionally caring reinforces your sense of value. Unacknowledged sacrifices and challenges to your helpful identity carry emotional weight, placing recognition and reciprocity at the center of your reported helping relationships.",

    "Your responses indicate a marked reliance on moral distinction, sacrifice, and being indispensable to others. Your reported regulation strategy centers on establishing exceptional worth through what you provide, repair, or endure for other people. Insufficient gratitude and challenges to your moral self-image carry substantial emotional significance. The central interpersonal tension concerns the difference between freely offered care and care that also serves a strong need for recognition.",
  ],
};

const BLURBS: Record<NarcissisticSubtype, string> = {
  grandiose:
    "Self-esteem regulation through status, admiration, exceptionalism, and interpersonal influence.",
  vulnerable:
    "Self-esteem regulation shaped by shame sensitivity, recognition needs, comparison, and defensive withdrawal.",
  communal:
    "Self-esteem regulation through moral distinction, generosity, sacrifice, and indispensability.",
};

// Rounded percentage bands corresponding to attainable eight-item
// raw scores. Exact classification is performed using unrounded means.
const PERCENT_BANDS = [
  { min: 0, max: 30 },
  { min: 31, max: 55 },
  { min: 56, max: 80 },
  { min: 81, max: 100 },
] as const;

export function narcissisticTier(mean: number): NarcissisticTier {
  if (!Number.isFinite(mean) || mean < 1 || mean > 5) {
    throw new RangeError("Subtype mean must be between 1 and 5.");
  }

  if (mean < 2.25) return NARCISSISTIC_TIERS[0];
  if (mean < 3.25) return NARCISSISTIC_TIERS[1];
  if (mean < 4.15) return NARCISSISTIC_TIERS[2];
  return NARCISSISTIC_TIERS[3];
}

export type NarcissisticSubtypeResult = {
  key: NarcissisticSubtype;
  label: string;
  raw: number;
  mean: number;
  percentage: number;
  tier: NarcissisticTier;
  interpretation: string;
};

export type NarcissisticDynamicsResult = {
  subtypes: NarcissisticSubtypeResult[];
  overallIndex: number;
  primary: NarcissisticSubtype | null;
  secondary: NarcissisticSubtype | null;
  highestSubtypes: NarcissisticSubtype[];
  secondarySubtypes: NarcissisticSubtype[];
  mixedSubtypes: NarcissisticSubtype[];
  isMixed: boolean;
  profileLabel: string;
  summary: string;
};

function subtypeResult(key: NarcissisticSubtype, raw: number): NarcissisticSubtypeResult {
  const mean = raw / 8;
  const tier = narcissisticTier(mean);

  return {
    key,
    label: SUBTYPE_LABELS[key],
    raw,
    mean,
    percentage: ((raw - 8) / 32) * 100,
    tier,
    interpretation: INTERPRETATIONS[key][NARCISSISTIC_TIERS.indexOf(tier)]!,
  };
}

const REGULATION_STRATEGIES: Record<NarcissisticSubtype, string> = {
  grandiose: "status, admiration, and exceptional standing",
  vulnerable: "sensitivity to evaluation, shame, and unmet recognition",
  communal: "moral distinction, sacrifice, and interpersonal indispensability",
};

function buildProfile(rawScores: Record<NarcissisticSubtype, number>): NarcissisticDynamicsResult {
  const subtypes = NARCISSISTIC_SUBTYPES.map((key) => subtypeResult(key, rawScores[key]));

  const ranked = [...subtypes].sort((a, b) => b.raw - a.raw);
  const first = ranked[0]!;
  const second = ranked[1]!;

  const highestSubtypes = ranked
    .filter((entry) => entry.raw === first.raw)
    .map((entry) => entry.key);

  const nextDistinct = ranked.find((entry) => entry.raw < first.raw);

  const secondarySubtypes = nextDistinct
    ? ranked.filter((entry) => entry.raw === nextDistinct.raw).map((entry) => entry.key)
    : [];

  // Eight items yield mean increments of 0.125.
  // A raw difference of 2 is 0.25; 3 is 0.375.
  // Therefore <= 2 exactly implements the requested <= 0.35.
  const isMixed = second.raw >= 26 && first.raw - second.raw <= 2;

  const mixedSubtypes = isMixed
    ? ranked
        .filter((entry) => entry.raw >= 26 && first.raw - entry.raw <= 2)
        .map((entry) => entry.key)
    : [];

  const primary = highestSubtypes.length === 1 ? first.key : null;

  const secondary =
    highestSubtypes.length === 1 && secondarySubtypes.length === 1 ? secondarySubtypes[0]! : null;

  let profileLabel: string;
  let summary: string;

  if (isMixed) {
    profileLabel = "Mixed / Oscillating Profile";

    if (mixedSubtypes.length === 3) {
      summary =
        "Your responses indicate a co-elevated pattern across all three regulation strategies. Exceptional standing, sensitivity to recognition, and moral indispensability each contribute to your reported self-esteem regulation. Your profile combines multiple routes to personal validation rather than concentrating on a single subtype.";
    } else if (mixedSubtypes.includes("grandiose") && mixedSubtypes.includes("vulnerable")) {
      summary =
        "Your responses indicate a combined grandiose and vulnerable regulation pattern. Exceptional standing and admiration coexist with pronounced sensitivity to criticism, shame, and insufficient recognition. Your reported self-esteem dynamics contain both self-enhancing and self-protective tendencies.";
    } else if (mixedSubtypes.includes("grandiose") && mixedSubtypes.includes("communal")) {
      summary =
        "Your responses indicate a combined grandiose and communal regulation pattern. Exceptional standing is pursued through both personal achievement and moral distinction. Admiration for your abilities and recognition for your contributions operate as parallel sources of validation.";
    } else {
      summary =
        "Your responses indicate a combined vulnerable and communal regulation pattern. Sensitivity to criticism and insufficient recognition coexists with a strong investment in being caring, generous, and indispensable. Your reported self-esteem dynamics connect interpersonal contribution with the need to feel appreciated.";
    }
  } else if (first.mean < 2.25) {
    profileLabel = "Low / Unpronounced Profile";
    summary =
      "Your responses indicate low endorsement across all three narcissistic regulation patterns. Status-based, shame-sensitive, and communal validation strategies do not emerge as pronounced themes in your reported self-esteem regulation.";
  } else if (highestSubtypes.length > 1) {
    profileLabel = "Shared Highest Expression";
    summary = `Your responses indicate equal relative expression of ${highestSubtypes
      .map((key) => SUBTYPE_LABELS[key])
      .join(
        " and ",
      )} dynamics. These patterns share the highest position in your profile without meeting the criteria for a co-elevated mixed pattern.`;
  } else if (first.mean < 3.25) {
    profileLabel = `${first.label} - Moderate Expression`;
    summary = `Your responses identify ${first.label.toLowerCase()} dynamics as your highest relative pattern. ${REGULATION_STRATEGIES[first.key]} contribute to your reported self-esteem regulation without reaching an elevated level.`;
  } else {
    profileLabel = `${first.label} Pattern`;
    summary = `Your responses identify ${first.label.toLowerCase()} dynamics as your primary regulation signature. Your reported self-esteem strategy centers on ${REGULATION_STRATEGIES[first.key]}. ${first.interpretation}`;
  }

  return {
    subtypes,
    overallIndex: subtypes.reduce((sum, entry) => sum + entry.raw, 0) / 24,
    primary,
    secondary,
    highestSubtypes,
    secondarySubtypes,
    mixedSubtypes,
    isMixed,
    profileLabel,
    summary,
  };
}

// Full scoring contract: reject incomplete or invalid responses.
export function scoreNarcissisticDynamics(
  answers: Record<string, number>,
): NarcissisticDynamicsResult {
  const rawScores: Record<NarcissisticSubtype, number> = {
    grandiose: 0,
    vulnerable: 0,
    communal: 0,
  };

  for (const item of ITEMS) {
    const value = answers[item.id];

    if (typeof value !== "number" || !Number.isInteger(value) || value < 1 || value > 5) {
      throw new RangeError(`Invalid response for ${item.id}.`);
    }

    rawScores[item.dimension as NarcissisticSubtype] += value;
  }

  return buildProfile(rawScores);
}

// Existing assessment engine and Dossier persistence contract:
// three rounded percentages, each on the 0-100 scale.
export function scoreNarcissisticDynamicsTest(
  answers: Record<string, number>,
): Record<string, number> {
  scoreNarcissisticDynamics(answers);
  return scoreDimensions(ITEMS, SCALE, answers);
}

// Every attainable rounded percentage maps uniquely to an
// eight-item raw score, allowing exact saved-result reconstruction.
export function narcissisticDynamicsFromScores(
  scores: Record<string, number>,
): NarcissisticDynamicsResult {
  const rawScores: Record<NarcissisticSubtype, number> = {
    grandiose: 0,
    vulnerable: 0,
    communal: 0,
  };

  for (const key of NARCISSISTIC_SUBTYPES) {
    const value = scores[key];

    if (typeof value !== "number" || !Number.isInteger(value) || value < 0 || value > 100) {
      throw new RangeError(`Invalid saved score for ${key}.`);
    }

    const raw = Math.round((value / 100) * 32) + 8;

    if (Math.round(((raw - 8) / 32) * 100) !== value) {
      throw new RangeError(`Unattainable saved score for ${key}.`);
    }

    rawScores[key] = raw;
  }

  return buildProfile(rawScores);
}

export const NARCISSISTIC_DYNAMICS_TEST: TestDef = {
  slug: "narcissistic-dynamics",
  name: "Narcissistic Dynamics & Subtypes",
  category: "Dark Traits",
  tagline:
    "Explore how you regulate self-esteem, status, and validation across Grandiose, Vulnerable, and Communal patterns.",
  metaDescription:
    "Explore grandiose, vulnerable, and communal narcissistic dynamics with a free 24-item self-report inventory and detailed self-esteem regulation profile.",
  whatItMeasures:
    "This inventory examines three overlapping strategies of narcissistic self-esteem regulation: exceptional status and admiration, shame-sensitive recognition needs, and moral distinction through helping others.",
  background:
    "The Narcissistic Dynamics & Subtypes Inventory is an original Cosmic Dossier assessment informed by contemporary research on grandiose, vulnerable, and communal narcissism. Its items and descriptive scoring bands were developed for educational self-reflection and have not undergone formal psychometric validation.",
  citation:
    "Pincus et al. (2009), Psychological Assessment, 21(3), 365-379; Miller et al. (2011), Journal of Personality, 79(5), 1013-1042; Gebauer et al. (2012), Journal of Personality and Social Psychology, 103(5), 854-878.",
  minutes: "~4 minutes",
  scale: SCALE,
  disclaimer:
    "This educational self-report inventory describes personality tendencies and does not diagnose narcissistic personality disorder or any other mental health condition.",
  items: ITEMS,
  dimensions: NARCISSISTIC_SUBTYPES.map((key) => ({
    key,
    label: SUBTYPE_LABELS[key],
    blurb: BLURBS[key],
    bands: PERCENT_BANDS.map((band, index) => ({
      ...band,
      label: NARCISSISTIC_TIERS[index]!,
      text: INTERPRETATIONS[key][index]!,
    })),
  })),
  scoreAnswers: scoreNarcissisticDynamicsTest,
  resultLabel: (scores) => narcissisticDynamicsFromScores(scores).profileLabel,
  resultSummary: (scores) => narcissisticDynamicsFromScores(scores).summary,
  archetypeNote: () => ({
    slugs: [],
    text: "These regulation strategies describe how personal worth is maintained across different interpersonal contexts, rather than assigning a fixed personality archetype.",
  }),
  dossierPatch: (scores) => ({
    assessmentResults: {
      "narcissistic-dynamics": scores,
    },
  }),
};
