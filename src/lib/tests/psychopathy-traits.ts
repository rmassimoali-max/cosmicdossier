import type { TestDef, TestItem } from "./types";
import { scoreDimensions } from "./types";

const SCALE = {
  min: 1,
  max: 5,
  labels: ["Strongly Disagree", "Disagree", "Neutral", "Agree", "Strongly Agree"],
};

export const PSYCHOPATHY_DIMENSIONS = [
  "coolness",
  "instrumentality",
  "impulsivity",
  "reactivity",
] as const;

export type PsychopathyDimension = (typeof PSYCHOPATHY_DIMENSIONS)[number];

export const PSYCHOPATHY_LABELS: Record<PsychopathyDimension, string> = {
  coolness: "Emotional Coolness & Low Guilt",
  instrumentality: "Instrumental & Strategic Orientation",
  impulsivity: "Impulsivity & Sensation-Seeking",
  reactivity: "Emotional Volatility & Reactive Antagonism",
};

export const PSYCHOPATHY_DISCLAIMER =
  "Original educational self-report inventory exploring subclinical personality traits. Does not measure or diagnose Antisocial Personality Disorder (ASPD) or clinical psychopathy.";

type ItemEntry = {
  text: string;
  reverse?: boolean;
};

// Original Cosmic Dossier items.
// Not reproduced from an existing psychopathy instrument.
const ITEM_BANK: Record<PsychopathyDimension, ItemEntry[]> = {
  coolness: [
    {
      text: "I remain emotionally unmoved in situations that visibly distress other people.",
    },
    {
      text: "When my decisions hurt someone, feelings of remorse tend to fade quickly.",
    },
    {
      text: "I feel personally troubled when my actions cause another person unnecessary distress.",
      reverse: true,
    },
    {
      text: "Social disapproval rarely produces a lasting sense of guilt in me.",
    },
    {
      text: "I can set aside sentimental feelings when making difficult decisions.",
    },
    {
      text: "Recognizing that I have wronged someone creates a strong emotional need to make amends.",
      reverse: true,
    },
  ],
  instrumentality: [
    {
      text: "I often evaluate interpersonal situations in terms of what each person can offer me.",
    },
    {
      text: "During negotiations, another person's emotional investment rarely influences my priorities.",
    },
    {
      text: "I avoid taking unfair advantage of people even when doing so would benefit me.",
      reverse: true,
    },
    {
      text: "I am comfortable bending social expectations when following them would interfere with my objectives.",
    },
    {
      text: "I sometimes treat personal relationships primarily as a means of accomplishing particular goals.",
    },
    {
      text: "I consider the fairness of an agreement important even when I could secure a better outcome for myself.",
      reverse: true,
    },
  ],
  impulsivity: [
    {
      text: "I pursue immediate opportunities before fully considering their consequences.",
    },
    {
      text: "Predictable routines quickly leave me searching for something more stimulating.",
    },
    {
      text: "I usually consider the longer-term consequences before acting on an exciting opportunity.",
      reverse: true,
    },
    {
      text: "The prospect of immediate excitement can outweigh commitments I have already made.",
    },
    {
      text: "I sometimes make risky decisions simply to escape boredom.",
    },
    {
      text: "I can postpone an appealing experience when acting immediately would create problems.",
      reverse: true,
    },
  ],
  reactivity: [
    {
      text: "When I feel cornered, my responses become more antagonistic than I originally intended.",
    },
    {
      text: "Minor frustrations can rapidly develop into intense resentment.",
    },
    {
      text: "Even when I feel provoked, I can usually respond without escalating the conflict.",
      reverse: true,
    },
    {
      text: "Under emotional pressure, I sometimes lash out before understanding what I am feeling.",
    },
    {
      text: "Perceived disrespect can create an immediate urge to retaliate verbally.",
    },
    {
      text: "After an upsetting interaction, I can usually regain enough composure to reconsider my response.",
      reverse: true,
    },
  ],
};

// Interleave dimensions while preserving stable identifiers.
const ITEMS: TestItem[] = Array.from({ length: 6 }, (_, index) =>
  PSYCHOPATHY_DIMENSIONS.map((dimension) => ({
    id: `pst-${dimension}-${index + 1}`,
    dimension,
    ...ITEM_BANK[dimension][index]!,
  })),
).flat();

export const PSYCHOPATHY_TIERS = ["Low", "Mild", "Moderate", "Elevated", "Marked"] as const;

export type PsychopathyTier = (typeof PSYCHOPATHY_TIERS)[number];

const BANDS = [
  { min: 0, max: 34 },
  { min: 35, max: 54 },
  { min: 55, max: 69 },
  { min: 70, max: 84 },
  { min: 85, max: 100 },
] as const;

export function psychopathyTier(percentage: number): PsychopathyTier {
  if (!Number.isFinite(percentage) || percentage < 0 || percentage > 100) {
    throw new RangeError("Trait percentage must be between 0 and 100.");
  }

  if (percentage < 35) return "Low";
  if (percentage < 55) return "Mild";
  if (percentage < 70) return "Moderate";
  if (percentage < 85) return "Elevated";
  return "Marked";
}

const BLURBS: Record<PsychopathyDimension, string> = {
  coolness: "Emotional distance, reduced guilt sensitivity, and limited sentimental influence.",
  instrumentality:
    "Interpersonal utility, strategic negotiation, fairness, and flexibility around social norms.",
  impulsivity:
    "Immediate reward seeking, stimulation needs, and reduced consideration of consequences.",
  reactivity:
    "Frustration sensitivity, emotionally driven antagonism, and reactive conflict escalation.",
};

const INTERPRETATIONS: Record<PsychopathyDimension, string[]> = {
  coolness: [
    "Emotional concern and remorse remain prominent considerations in your reported responses.",
    "Some emotional distance is present without becoming a prominent pattern.",
    "You report noticeable emotional compartmentalization and reduced sensitivity to guilt.",
    "Emotional distance and limited remorse occupy a substantial place in your reported interpersonal experience.",
    "You strongly endorse emotional detachment and reduced guilt sensitivity. Consider how this affects accountability and responsiveness to others.",
  ],
  instrumentality: [
    "Your responses indicate limited endorsement of instrumental interpersonal strategies.",
    "Strategic considerations are present alongside reported interpersonal restraint.",
    "You report noticeable attention to interpersonal utility and personal advantage.",
    "Strategic advantage and flexibility around interpersonal norms emerge as prominent tendencies.",
    "Your responses strongly emphasize interpersonal utility and personal objectives. Reciprocity, fairness, and respect for boundaries warrant particular attention.",
  ],
  impulsivity: [
    "Immediate rewards and stimulation rarely override reported consideration of consequences.",
    "Occasional spontaneous decisions occur without a prominent impulsive pattern.",
    "You report noticeable stimulation seeking and difficulty delaying some immediate rewards.",
    "Immediate rewards and novelty frequently compete with longer-term priorities.",
    "You strongly endorse impulsive reward seeking. Deliberate decision routines and practical safeguards may be useful.",
  ],
  reactivity: [
    "Reactive antagonism and rapid frustration are not prominent in your reported responses.",
    "Frustration occasionally influences your responses without becoming a dominant tendency.",
    "You report noticeable difficulty maintaining interpersonal restraint under emotional pressure.",
    "Perceived provocation and frustration frequently influence your reported behavior.",
    "You strongly endorse rapid emotional escalation and reactive antagonism. Recovery time, conflict boundaries, and regulation skills warrant attention.",
  ],
};

export type PsychopathySignature =
  "primary-led" | "secondary-led" | "dual-expression" | "low-baseline";

const PROFILES: Record<
  PsychopathySignature,
  {
    profileLabel: string;
    summary: string;
    strengths: string;
    watchOuts: string;
    crossRead: string;
  }
> = {
  "primary-led": {
    profileLabel: "Calm Detachment Signature",
    summary:
      "Your responses emphasize affective-interpersonal detachment more than impulsive-reactive dysregulation. Emotional distance and strategic considerations may be more characteristic of your reported pattern than rapid emotional escalation. This does not establish the causes of detachment or imply an absence of empathy.",
    strengths:
      "Where accompanied by empathy and ethical restraint, emotional composure and deliberate decision-making may support crisis management, independent judgment, and resistance to interpersonal pressure.",
    watchOuts:
      "Monitor whether emotional distance becomes dismissiveness, whether strategic decisions neglect reciprocity, and whether limited guilt interferes with accountability or repair.",
    crossRead:
      "Compare this pattern with Dark Triad psychopathy, agreeableness, attachment, and emotional awareness. Outward warmth and internal emotional distance can coexist, but these scores cannot establish hidden motives.",
  },
  "secondary-led": {
    profileLabel: "Reactive Dysregulation Signature",
    summary:
      "Your responses emphasize impulsivity and emotional reactivity more than affective-interpersonal detachment. Antagonistic responses may be associated with emotional overload, frustration, or immediate reward seeking rather than sustained emotional coolness. The inventory cannot establish the underlying cause.",
    strengths:
      "When regulated constructively, responsiveness, spontaneity, and willingness to act may support adaptability and rapid engagement with changing circumstances.",
    watchOuts:
      "Consider how perceived provocation, boredom, and emotional urgency affect decisions, relationships, and longer-term commitments. Allow time for recovery before consequential responses.",
    crossRead:
      "Compare this pattern with neuroticism, negative affectivity, attachment sensitivity, conscientiousness, and Emotional & Identity Flux to explore possible regulation needs.",
  },
  "dual-expression": {
    profileLabel: "Dual-Expression Signature",
    summary:
      "Your responses indicate prominent tendencies across both affective-interpersonal detachment and impulsive-reactive dysregulation. Strategic emotional distance may coexist with frustration sensitivity and immediate reward seeking. Different situations may bring different aspects of this profile forward.",
    strengths:
      "Composure, decisiveness, and responsiveness may be useful when supported by emotional regulation, empathy, and consistent ethical boundaries.",
    watchOuts:
      "Pay attention to the combination of interpersonal distance, reduced consideration of others, and emotionally driven decisions. Accountability and reflective pauses may help reduce relational harm.",
    crossRead:
      "Read this pattern alongside Dark Triad, dimensional personality traits, attachment, and Emotional & Identity Flux. Neither detachment nor reactivity alone adequately summarizes the reported profile.",
  },
  "low-baseline": {
    profileLabel: "Low / Adaptive Baseline",
    summary:
      "Neither core factor reaches the descriptive moderate threshold. Affective-interpersonal detachment and impulsive-reactive dysregulation are not prominent at the factor level, although individual subscales may still differ.",
    strengths:
      "Your responses are consistent with relatively greater interpersonal restraint and consideration of consequences within the situations sampled by this inventory.",
    watchOuts:
      "Low scores do not establish psychological health or rule out difficulties in particular situations. Review individual subscales rather than treating the signature as a global judgment.",
    crossRead:
      "Compare individual subscales with other assessments to identify context-specific differences. A low overall pattern does not invalidate difficulties reported elsewhere.",
  },
};

function scoreEntry(key: string, label: string, raw: number, count: number) {
  const mean = raw / count;
  const percentage = ((raw - count) / (count * 4)) * 100;

  return {
    key,
    label,
    raw,
    mean,
    percentage,
    tier: psychopathyTier(percentage),
  };
}

function buildProfile(rawScores: Record<PsychopathyDimension, number>) {
  const subscales = PSYCHOPATHY_DIMENSIONS.map((key) => ({
    ...scoreEntry(key, PSYCHOPATHY_LABELS[key], rawScores[key], 6),
    key,
    interpretation:
      INTERPRETATIONS[key][
        PSYCHOPATHY_TIERS.indexOf(psychopathyTier(((rawScores[key] - 6) / 24) * 100))
      ]!,
  }));

  const primary = scoreEntry(
    "primary",
    "Primary Traits - Affective-Interpersonal Detachment",
    rawScores.coolness + rawScores.instrumentality,
    12,
  );

  const secondary = scoreEntry(
    "secondary",
    "Secondary Traits - Impulsive-Reactive Dysregulation",
    rawScores.impulsivity + rawScores.reactivity,
    12,
  );

  const primaryActive = primary.percentage >= 55;
  const secondaryActive = secondary.percentage >= 55;

  const signature: PsychopathySignature = primaryActive
    ? secondaryActive
      ? "dual-expression"
      : "primary-led"
    : secondaryActive
      ? "secondary-led"
      : "low-baseline";

  return {
    primary,
    secondary,
    subscales,
    signature,
    ...PROFILES[signature],
  };
}

export type PsychopathyTraitsResult = ReturnType<typeof buildProfile>;

export function scorePsychopathyTraits(answers: Record<string, number>): PsychopathyTraitsResult {
  const rawScores: Record<PsychopathyDimension, number> = {
    coolness: 0,
    instrumentality: 0,
    impulsivity: 0,
    reactivity: 0,
  };

  for (const item of ITEMS) {
    const value = answers[item.id];

    if (typeof value !== "number" || !Number.isInteger(value) || value < 1 || value > 5) {
      throw new RangeError(`Invalid response for ${item.id}.`);
    }

    rawScores[item.dimension as PsychopathyDimension] += item.reverse ? 6 - value : value;
  }

  return buildProfile(rawScores);
}

export function scorePsychopathyTraitsTest(
  answers: Record<string, number>,
): Record<string, number> {
  scorePsychopathyTraits(answers);
  return scoreDimensions(ITEMS, SCALE, answers);
}

// Reconstruct exact raw totals from the four saved percentages.
export function psychopathyTraitsFromScores(
  scores: Record<string, number>,
): PsychopathyTraitsResult {
  const rawScores: Record<PsychopathyDimension, number> = {
    coolness: 0,
    instrumentality: 0,
    impulsivity: 0,
    reactivity: 0,
  };

  if (Object.keys(scores).length !== PSYCHOPATHY_DIMENSIONS.length) {
    throw new RangeError("Unexpected psychopathy trait score keys.");
  }

  for (const key of PSYCHOPATHY_DIMENSIONS) {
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

export const PSYCHOPATHY_TRAITS_TEST: TestDef = {
  slug: "psychopathy-traits",
  name: "Primary vs. Secondary Psychopathy Traits",
  category: "Dark Traits",
  tagline:
    "Distinguish affective detachment and strategic orientation from impulsivity and emotionally driven antagonism.",
  metaDescription:
    "Explore primary and secondary psychopathy-related traits with a free 24-item educational inventory covering emotional detachment, strategy, impulsivity, and reactivity.",
  whatItMeasures:
    "Two descriptive trait dimensions: affective-interpersonal detachment and impulsive-reactive dysregulation, examined through four complementary subscales.",
  background:
    "This original Cosmic Dossier inventory draws conceptual inspiration from primary and secondary psychopathy research. Its items, scoring bands, and profile signatures have not undergone formal psychometric validation. Scores are descriptive response indices, not population percentiles, clinical classifications, or estimates of dangerousness.",
  citation:
    "Levenson, Kiehl, & Fitzpatrick (1995), Journal of Personality and Social Psychology, 68(1), 151-158; Skeem et al. (2007), Journal of Abnormal Psychology, 116(2), 395-409.",
  minutes: "~4 minutes",
  scale: SCALE,
  disclaimer: PSYCHOPATHY_DISCLAIMER,
  items: ITEMS,
  dimensions: PSYCHOPATHY_DIMENSIONS.map((key) => ({
    key,
    label: PSYCHOPATHY_LABELS[key],
    blurb: BLURBS[key],
    bands: BANDS.map((band, index) => ({
      ...band,
      label: PSYCHOPATHY_TIERS[index]!,
      text: INTERPRETATIONS[key][index]!,
    })),
  })),
  scoreAnswers: scorePsychopathyTraitsTest,
  resultLabel: (scores) => psychopathyTraitsFromScores(scores).profileLabel,
  resultSummary: (scores) => psychopathyTraitsFromScores(scores).summary,
  resultDetails: (scores) => {
    const profile = psychopathyTraitsFromScores(scores);

    return [
      {
        label: "Primary Traits",
        text: `${profile.primary.percentage.toFixed(1)}/100 - ${profile.primary.tier}`,
      },
      {
        label: "Secondary Traits",
        text: `${profile.secondary.percentage.toFixed(1)}/100 - ${profile.secondary.tier}`,
      },
      {
        label: "Contextual Strengths",
        text: profile.strengths,
      },
      {
        label: "Relational & Behavioral Watch-Outs",
        text: profile.watchOuts,
      },
      {
        label: "Dossier Cross-Read Prompt",
        text: profile.crossRead,
      },
    ];
  },
  archetypeNote: () => ({
    slugs: [],
    text: "These descriptive dimensions explore reported emotional and behavioral tendencies rather than assigning a fixed personality identity.",
  }),
  dossierPatch: (scores) => ({
    assessmentResults: {
      "psychopathy-traits": scores,
    },
  }),
};
