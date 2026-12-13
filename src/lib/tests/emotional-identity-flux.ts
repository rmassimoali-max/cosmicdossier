import type { TestDef, TestItem } from "./types";
import { scoreDimensions } from "./types";

const SCALE = {
  min: 1,
  max: 5,
  labels: ["Strongly Disagree", "Disagree", "Neutral", "Agree", "Strongly Agree"],
};

export const FLUX_DIMENSIONS = ["affective", "identity", "splitting", "abandonment"] as const;

export type FluxDimension = (typeof FLUX_DIMENSIONS)[number];

export const FLUX_LABELS: Record<FluxDimension, string> = {
  affective: "Affective Intensity & Lability",
  identity: "Identity Diffusion & Self-Continuity Flux",
  splitting: "Relational Splitting & All-or-Nothing Valuation",
  abandonment: "Abandonment Sensitivity & Frantic Reassurance",
};

export const FLUX_TIERS = [
  "Low / Anchored Baseline",
  "Moderate Flux",
  "Elevated Flux",
  "Pronounced / High-Reactivity Pattern",
] as const;

export type FluxTier = (typeof FLUX_TIERS)[number];

// Original Cosmic Dossier items informed by object-relations
// theory and affective regulation frameworks.
const ITEM_BANK: Record<FluxDimension, string[]> = {
  affective: [
    "My emotional state shifts sharply within hours in response to changes in my relationships.",
    "Strong emotions reach full intensity before I have time to understand what triggered them.",
    "After an emotionally upsetting interaction, I struggle to return to my usual emotional baseline.",
    "Relatively small interpersonal disappointments produce overwhelming emotional reactions in me.",
    "I experience sudden surges of anger that feel difficult to regulate.",
    "Feelings of sadness or inner emptiness sometimes intensify so rapidly that they dominate my attention.",
  ],

  identity: [
    "My sense of who I am changes substantially depending on whom I am close to.",
    "When I am alone, I struggle to maintain a clear sense of my identity.",
    "My personal goals change considerably when my emotional state changes.",
    "I find myself adopting the values or preferences of people who are important to me.",
    "I struggle to recognize a consistent version of myself across different periods of my life.",
    "Without an important relationship to orient me, I experience a sense of inner emptiness.",
  ],

  splitting: [
    "A single disappointment can transform my view of someone from deeply positive to deeply negative.",
    "When someone hurts me, I struggle to remember the qualities I previously appreciated in them.",
    "My judgments of close others tend to shift between idealization and devaluation.",
    "When I feel betrayed, previous experiences of trust lose their emotional significance.",
    "I struggle to hold affectionate and angry feelings toward the same person at the same time.",
    "After a conflict, I find it difficult to maintain a balanced view of the other person's character.",
  ],

  abandonment: [
    "Delayed replies from someone important to me quickly trigger fears of losing the relationship.",
    "I closely monitor changes in tone or behavior for signs that someone is pulling away.",
    "When I sense emotional distance, I feel an urgent need to restore closeness.",
    "Reassurance loses its comforting effect quickly when I remain uncertain about a relationship.",
    "I feel driven to withdraw first when I anticipate being abandoned.",
    "The possibility of losing an important relationship creates a sense of panic that is difficult to contain.",
  ],
};

// Interleave dimensions while retaining stable item identifiers.
const ITEMS: TestItem[] = Array.from({ length: 6 }, (_, index) =>
  FLUX_DIMENSIONS.map((dimension) => ({
    id: `eif-${dimension}-${index + 1}`,
    text: ITEM_BANK[dimension][index]!,
    dimension,
  })),
).flat();

const BLURBS: Record<FluxDimension, string> = {
  affective:
    "Emotional intensity, rapid affective shifts, and recovery following interpersonal distress.",
  identity:
    "Continuity of self, personal values, goals, and internal identity across changing emotional and relational contexts.",
  splitting:
    "Integration of positive and negative representations of close others during disappointment and conflict.",
  abandonment:
    "Sensitivity to attachment threat, perceived withdrawal, reassurance needs, and protective distancing.",
};

const INTERPRETATIONS: Record<FluxDimension, readonly [string, string, string, string]> = {
  affective: [
    "Your responses indicate limited endorsement of rapid emotional shifts and overwhelming affective arousal. Interpersonal distress does not emerge as a prominent source of emotional destabilization. Your reported pattern reflects a relatively anchored emotional baseline and limited difficulty recovering from upsetting interactions.",

    "You report noticeable emotional fluctuations in response to interpersonal events. Emotional arousal sometimes becomes difficult to contain, and recovery requires additional time following meaningful disappointments. These experiences form a recognizable part of your emotional life without reaching an elevated pattern.",

    "Your responses indicate elevated affective reactivity. Interpersonal events carry substantial emotional weight, with rapid changes in mood and difficulty returning to baseline after distress. Your reported emotional experience is characterized by strong immediate reactions that compete with reflective processing.",

    "You report a pronounced pattern of affective intensity and lability. Emotional arousal escalates rapidly, occupies substantial mental attention, and remains difficult to regulate following interpersonal distress. Your reported regulation pattern centers on managing powerful emotional states whose intensity frequently exceeds your immediate capacity for reflective processing.",
  ],

  identity: [
    "Your responses indicate relatively stable self-continuity across changing emotional and interpersonal circumstances. You report limited dependence on close relationships for defining your values, goals, or personal identity. Identity instability and inner emptiness do not emerge as prominent themes in this inventory.",

    "You report noticeable fluctuations in self-definition across emotional and relational contexts. Important relationships influence your preferences and personal direction, while periods of uncertainty disrupt your sense of internal continuity. These shifts are present without reaching an elevated identity diffusion pattern.",

    "Your responses indicate elevated identity flux. Your reported sense of self changes substantially across relationships and emotional states, with personal direction and internal cohesion becoming harder to maintain during relational uncertainty. External relationships occupy an important role in organizing your experience of identity.",

    "You report a pronounced pattern of identity diffusion and disrupted self-continuity. Your sense of personal identity, direction, and internal cohesion is strongly influenced by changing relationships and emotional states. The central tension in your reported experience concerns maintaining a recognizable, internally anchored self when external sources of connection and validation become unstable.",
  ],

  splitting: [
    "Your responses indicate limited reliance on polarized interpersonal judgments. You report relatively little difficulty maintaining positive representations of close others during disappointment or conflict. All-or-nothing valuation does not emerge as a prominent feature of your reported relational experience.",

    "You report noticeable shifts in how you evaluate close others following interpersonal disappointment. Negative emotional experiences sometimes overshadow previously positive impressions. Your responses reflect intermittent difficulty integrating conflicting feelings without establishing a broadly elevated splitting pattern.",

    "Your responses indicate elevated relational polarization. Disappointment and perceived betrayal substantially alter your emotional representation of close others. Positive and negative impressions become difficult to integrate during conflict, reflecting reported strain in object constancy and the maintenance of balanced interpersonal judgments.",

    "You report a pronounced pattern of all-or-nothing relational valuation. Under emotional strain, positive and negative representations of close others become sharply separated. Your reported interpersonal regulation centers on polarized judgments of trust, safety, and personal significance, with substantial difficulty preserving an integrated view of another person during relational rupture.",
  ],

  abandonment: [
    "Your responses indicate limited endorsement of abandonment-related vigilance and relational urgency. Ambiguous interpersonal distance does not emerge as a prominent source of panic, reassurance seeking, or protective withdrawal. Your reported pattern reflects relatively low activation of attachment threat across the situations described.",

    "You report noticeable sensitivity to changes in interpersonal availability. Uncertainty about important relationships creates emotional concern and a desire to restore connection or protect yourself from rejection. These attachment-related responses are present without reaching an elevated pattern.",

    "Your responses indicate elevated abandonment sensitivity. Changes in another person's availability carry substantial emotional significance, and perceived withdrawal activates strong efforts to restore connection or establish protective distance. Your reported attachment regulation is strongly influenced by uncertainty about relational continuity.",

    "You report a pronounced pattern of abandonment-related threat activation. Perceived withdrawal rapidly becomes emotionally urgent, with reassurance seeking, heightened monitoring, and preemptive distancing occupying central positions in your reported relational responses. Maintaining connection and protecting yourself against anticipated loss represent powerful, sometimes competing, interpersonal priorities.",
  ],
};

const PERCENT_BANDS = [
  { min: 0, max: 29 },
  { min: 30, max: 54 },
  { min: 55, max: 75 },
  { min: 76, max: 100 },
] as const;

export function fluxTier(mean: number): FluxTier {
  if (!Number.isFinite(mean) || mean < 1 || mean > 5) {
    throw new RangeError("Flux mean must be between 1 and 5.");
  }

  if (mean < 2.25) return FLUX_TIERS[0];
  if (mean < 3.25) return FLUX_TIERS[1];
  if (mean < 4.15) return FLUX_TIERS[2];
  return FLUX_TIERS[3];
}

export type FluxDimensionResult = {
  key: FluxDimension;
  label: string;
  raw: number;
  mean: number;
  percentage: number;
  tier: FluxTier;
  interpretation: string;
};

export type EmotionalIdentityFluxResult = {
  dimensions: FluxDimensionResult[];
  overallIndex: number;
  overallTier: FluxTier;
  primary: FluxDimension | null;
  secondary: FluxDimension | null;
  highestDimensions: FluxDimension[];
  secondaryDimensions: FluxDimension[];
  elevatedDimensions: FluxDimension[];
  isPervasive: boolean;
  profileLabel: string;
  summary: string;
};

function dimensionResult(key: FluxDimension, raw: number): FluxDimensionResult {
  const mean = raw / 6;
  const tier = fluxTier(mean);

  return {
    key,
    label: FLUX_LABELS[key],
    raw,
    mean,
    percentage: ((raw - 6) / 24) * 100,
    tier,
    interpretation: INTERPRETATIONS[key][FLUX_TIERS.indexOf(tier)]!,
  };
}

const FLUX_SIGNATURES: Record<FluxDimension, string> = {
  affective: "Affective Reactivity",
  identity: "Identity Continuity Flux",
  splitting: "Relational Polarization",
  abandonment: "Attachment Threat Sensitivity",
};

const FLUX_DYNAMICS: Record<FluxDimension, string> = {
  affective: "the intensity, speed, and persistence of emotional arousal",
  identity: "fluctuations in self-definition and internal continuity",
  splitting: "polarized evaluations of close others during emotional strain",
  abandonment: "heightened sensitivity to relational distance and anticipated loss",
};

function buildProfile(rawScores: Record<FluxDimension, number>): EmotionalIdentityFluxResult {
  const dimensions = FLUX_DIMENSIONS.map((key) => dimensionResult(key, rawScores[key]));

  const ranked = [...dimensions].sort((a, b) => b.raw - a.raw);
  const first = ranked[0]!;

  const highestDimensions = ranked
    .filter((entry) => entry.raw === first.raw)
    .map((entry) => entry.key);

  const nextDistinct = ranked.find((entry) => entry.raw < first.raw);

  const secondaryDimensions = nextDistinct
    ? ranked.filter((entry) => entry.raw === nextDistinct.raw).map((entry) => entry.key)
    : [];

  const primary = highestDimensions.length === 1 ? first.key : null;

  const secondary =
    highestDimensions.length === 1 && secondaryDimensions.length === 1
      ? secondaryDimensions[0]!
      : null;

  const elevatedDimensions = dimensions
    .filter((entry) => entry.mean >= 3.25)
    .map((entry) => entry.key);

  const isPervasive = elevatedDimensions.length >= 3;

  const overallIndex = dimensions.reduce((sum, entry) => sum + entry.raw, 0) / 24;

  const overallTier = fluxTier(overallIndex);

  let profileLabel: string;
  let summary: string;

  const highestDescription = primary
    ? `Your highest-scoring dimension is ${FLUX_LABELS[primary]}, reflecting ${FLUX_DYNAMICS[primary]}.`
    : `Your highest scores are shared across ${highestDimensions
        .map((key) => FLUX_SIGNATURES[key])
        .join(", ")}.`;

  if (isPervasive) {
    profileLabel = "Pervasive Relational-Affective Flux Profile";

    summary =
      `Your responses indicate elevated or pronounced flux across ${elevatedDimensions.length} of the four dimensions. ` +
      "Your reported pattern spans multiple aspects of emotional regulation, identity continuity, and interpersonal experience rather than concentrating in a single domain. " +
      highestDescription;
  } else if (first.mean < 2.25) {
    profileLabel = "Low / Anchored Baseline";

    summary =
      "Your responses indicate low endorsement across all four flux dimensions. Emotional intensity, identity instability, relational polarization, and abandonment-related urgency do not emerge as prominent themes in your reported experience.";
  } else if (highestDimensions.length > 1) {
    profileLabel = "Shared Highest Flux Signature";

    summary =
      "Your responses indicate equally prominent relative scores across multiple dimensions. " +
      highestDescription +
      " No single dimension occupies a uniquely dominant position in your profile.";
  } else if (first.mean < 3.25) {
    profileLabel = `${FLUX_SIGNATURES[first.key]} - Moderate Flux`;

    summary =
      `Your responses identify ${FLUX_DYNAMICS[first.key]} as your highest relative flux pattern. ` +
      "This dimension contributes to your reported emotional and interpersonal experience without reaching an elevated level.";
  } else {
    profileLabel = `${FLUX_SIGNATURES[first.key]} Pattern`;

    summary =
      `Your responses identify ${FLUX_DYNAMICS[first.key]} as your primary flux signature. ` +
      "This dimension represents the strongest expression of instability or reactivity within your reported profile.";
  }

  summary =
    `Your overall Flux Index is ${overallIndex.toFixed(2)} out of 5.00 (${overallTier}). ` +
    summary;

  return {
    dimensions,
    overallIndex,
    overallTier,
    primary,
    secondary,
    highestDimensions,
    secondaryDimensions,
    elevatedDimensions,
    isPervasive,
    profileLabel,
    summary,
  };
}

// Reject incomplete, fractional, or out-of-range responses.
export function scoreEmotionalIdentityFlux(
  answers: Record<string, number>,
): EmotionalIdentityFluxResult {
  const rawScores: Record<FluxDimension, number> = {
    affective: 0,
    identity: 0,
    splitting: 0,
    abandonment: 0,
  };

  for (const item of ITEMS) {
    const value = answers[item.id];

    if (typeof value !== "number" || !Number.isInteger(value) || value < 1 || value > 5) {
      throw new RangeError(`Invalid response for ${item.id}.`);
    }

    rawScores[item.dimension as FluxDimension] += value;
  }

  return buildProfile(rawScores);
}

// Existing TestDef and Dossier contract: rounded percentages.
export function scoreEmotionalIdentityFluxTest(
  answers: Record<string, number>,
): Record<string, number> {
  scoreEmotionalIdentityFlux(answers);
  return scoreDimensions(ITEMS, SCALE, answers);
}

// Reconstruct exact raw scores from attainable saved percentages.
export function emotionalIdentityFluxFromScores(
  scores: Record<string, number>,
): EmotionalIdentityFluxResult {
  const rawScores: Record<FluxDimension, number> = {
    affective: 0,
    identity: 0,
    splitting: 0,
    abandonment: 0,
  };

  for (const key of FLUX_DIMENSIONS) {
    const value = scores[key];

    if (typeof value !== "number" || !Number.isInteger(value) || value < 0 || value > 100) {
      throw new RangeError(`Invalid saved score for ${key}.`);
    }

    const raw = Math.round((value / 100) * 24) + 6;

    if (Math.round(((raw - 6) / 24) * 100) !== value) {
      throw new RangeError(`Unattainable saved score for ${key}.`);
    }

    rawScores[key] = raw;
  }

  return buildProfile(rawScores);
}

export const EMOTIONAL_IDENTITY_FLUX_TEST: TestDef = {
  slug: "emotional-identity-flux",
  name: "Emotional & Identity Flux",
  category: "Schemas & Defense Patterns",
  tagline:
    "Explore emotional intensity, identity continuity, relational splitting, and abandonment sensitivity.",
  metaDescription:
    "Explore emotional intensity, identity continuity, relational splitting, and abandonment sensitivity with a free 24-item multidimensional self-report inventory.",
  whatItMeasures:
    "Four dimensions of emotional and relational flux: affective intensity, identity continuity, polarized interpersonal valuation, and abandonment-related threat activation.",
  background:
    "The Emotional & Identity Flux Inventory is an original Cosmic Dossier assessment informed by object-relations theory, attachment dynamics, and affective regulation frameworks. Its descriptive scoring bands have not undergone formal psychometric validation.",
  citation:
    "Kernberg, O. F. (1984). Severe Personality Disorders: Psychotherapeutic Strategies. Yale University Press; Linehan, M. M. (1993). Cognitive-Behavioral Treatment of Borderline Personality Disorder. Guilford Press; Zanarini et al. (2003). Journal of Personality Disorders.",
  minutes: "~4 minutes",
  scale: SCALE,
  disclaimer:
    "This educational self-report inventory describes emotional, identity, and relational tendencies and does not diagnose any mental health condition.",
  items: ITEMS,
  dimensions: FLUX_DIMENSIONS.map((key) => ({
    key,
    label: FLUX_LABELS[key],
    blurb: BLURBS[key],
    bands: PERCENT_BANDS.map((band, index) => ({
      ...band,
      label: FLUX_TIERS[index]!,
      text: INTERPRETATIONS[key][index]!,
    })),
  })),
  scoreAnswers: scoreEmotionalIdentityFluxTest,
  resultLabel: (scores) => emotionalIdentityFluxFromScores(scores).profileLabel,
  resultSummary: (scores) => emotionalIdentityFluxFromScores(scores).summary,
  archetypeNote: () => ({
    slugs: [],
    text: "These dimensions describe patterns of emotional regulation, self-continuity, and interpersonal experience rather than assigning a fixed personality archetype.",
  }),
  dossierPatch: (scores) => ({
    assessmentResults: {
      "emotional-identity-flux": scores,
    },
  }),
};
