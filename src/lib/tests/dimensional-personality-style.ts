// Original Cosmic Dossier inventory inspired by the DSM-5 AMPD
// five-domain trait model. Not the official PID-5-BF.

import type { TestDef, TestScale, TestItem, DimensionDef } from "./types";

export const DIMENSIONAL_SCALE: TestScale = {
  min: 0,
  max: 3,
  labels: [
    "Very False or Often False",
    "Sometimes or Somewhat False",
    "Sometimes or Somewhat True",
    "Very True or Often True",
  ],
};

export const ELEVATION_TIERS = [
  "Low / Adaptive Baseline",
  "Mild Elevation",
  "Moderate Elevation",
  "Marked Elevation",
] as const;

export type ElevationTier = (typeof ELEVATION_TIERS)[number];

const DOMAINS = [
  {
    key: "negativeAffectivity",
    label: "Negative Affectivity",
    blurb: "Emotional reactivity, persistent worry and separation insecurity.",
    signature: "heightened emotional sensitivity and difficulty settling distress",
    items: [
      "My emotional state changes sharply over relatively small events.",
      "I spend considerable time worrying about things that have not happened.",
      "Once I become upset, it takes me a long time to feel settled again.",
      "The thought of someone important leaving me causes intense distress.",
      "Uncertainty in my relationships makes it difficult for me to relax.",
    ],
    interpretations: [
      "Your responses indicate limited emotional volatility, persistent worry and separation insecurity. Emotional distress is not a prominent feature of your reported personality style.",
      "You report some emotional sensitivity and difficulty settling distress. These tendencies are present without dominating your overall emotional profile.",
      "Your responses indicate substantial emotional reactivity and sensitivity to uncertainty. Worry, shifting emotions and relationship insecurity occupy a meaningful place in your reported experience.",
      "You report a pronounced pattern of emotional reactivity, persistent distress and sensitivity to interpersonal uncertainty. Emotional regulation represents a central area of difficulty in your profile.",
    ],
  },
  {
    key: "detachment",
    label: "Detachment",
    blurb: "Social withdrawal, reduced pleasure and avoidance of intimacy.",
    signature: "interpersonal distance and reduced engagement with rewarding experiences",
    items: [
      "I deliberately keep emotional distance from people who want to know me well.",
      "Activities that others find enjoyable often leave me feeling indifferent.",
      "I withdraw from social opportunities even when I have time for them.",
      "I feel uncomfortable when relationships become emotionally intimate.",
      "I struggle to feel enthusiasm for experiences that once interested me.",
    ],
    interpretations: [
      "Your responses indicate limited withdrawal, intimacy avoidance and diminished enjoyment. Detachment is not a prominent feature of your reported personality style.",
      "You report some preference for emotional distance and reduced social engagement. Withdrawal is present but remains a relatively limited feature of your profile.",
      "Your responses indicate a substantial tendency toward interpersonal distance and reduced engagement. Emotional closeness and rewarding experiences occupy a more restricted place in your reported life.",
      "You report a pronounced pattern of withdrawal, restricted emotional engagement and diminished enjoyment. Interpersonal distance and reduced participation represent central themes in your profile.",
    ],
  },
  {
    key: "antagonism",
    label: "Antagonism",
    blurb: "Interpersonal manipulation, deceitfulness and entitlement.",
    signature: "self-serving interpersonal strategies and expectations of special treatment",
    items: [
      "I use personal charm strategically to obtain advantages from others.",
      "I deliberately distort the truth when honesty interferes with my goals.",
      "I believe I deserve exceptions to rules that other people must follow.",
      "I emphasize my superiority when I want others to recognize my importance.",
      "I exploit another person's weaknesses when doing so benefits me.",
    ],
    interpretations: [
      "Your responses indicate limited endorsement of manipulation, deceit and entitlement. Self-serving interpersonal tactics are not prominent in your reported style.",
      "You report some willingness to use interpersonal leverage or prioritize special treatment. These tendencies remain relatively limited within your overall profile.",
      "Your responses indicate a substantial orientation toward interpersonal advantage, strategic influence and personal entitlement. Self-interest occupies a meaningful role in your reported interpersonal decisions.",
      "You report a pronounced pattern of instrumental interpersonal behavior, entitlement and willingness to distort information for personal advantage. These tendencies represent a central area of interpersonal difficulty in your profile.",
    ],
  },
  {
    key: "disinhibition",
    label: "Disinhibition",
    blurb: "Impulsivity, distractibility and difficulty maintaining commitments.",
    signature: "immediate impulses taking precedence over sustained commitments",
    items: [
      "I make important decisions before considering their consequences.",
      "I abandon commitments when something more appealing comes along.",
      "I struggle to stay focused on tasks that require sustained effort.",
      "I pursue immediate gratification despite foreseeable negative consequences.",
      "I repeatedly neglect responsibilities that I intended to complete.",
    ],
    interpretations: [
      "Your responses indicate limited impulsivity, distractibility and difficulty maintaining commitments. Behavioral dysregulation is not a prominent feature of your reported style.",
      "You report some difficulty sustaining attention, delaying gratification or following through on commitments. These tendencies remain relatively limited in your overall profile.",
      "Your responses indicate substantial difficulty balancing immediate impulses with longer-term responsibilities. Sustained attention and consistent follow-through represent meaningful areas of difficulty.",
      "You report a pronounced pattern of impulsive decision-making, inconsistent follow-through and difficulty maintaining behavioral control. The tension between immediate gratification and longer-term commitments is central to your profile.",
    ],
  },
  {
    key: "psychoticism",
    label: "Psychoticism",
    blurb: "Unusual perceptual experiences, idiosyncratic beliefs and eccentric thinking.",
    signature: "unusual perceptual experiences and unconventional interpretations of events",
    items: [
      "I notice personal meanings in ordinary events that other people do not recognize.",
      "I experience changes in how familiar surroundings look or feel without an obvious explanation.",
      "I form connections between ideas that other people find difficult to follow.",
      "I hold unusual convictions that others find difficult to understand.",
      "I have sensory experiences that are difficult to explain through my surroundings.",
    ],
    interpretations: [
      "Your responses indicate limited endorsement of unusual perceptual experiences and idiosyncratic beliefs. These experiences are not prominent in your reported personality style.",
      "You report some unconventional interpretations or unusual perceptual experiences. These features remain relatively limited within your overall profile.",
      "Your responses indicate substantial endorsement of unusual perceptions and idiosyncratic interpretations. Differences between your subjective experiences and shared interpretations of events represent a meaningful theme.",
      "You report a pronounced pattern of unusual perceptual experiences, unconventional convictions and idiosyncratic associations. These features occupy a central place in your reported subjective experience.",
    ],
  },
] as const;

export type DimensionalDomainKey = (typeof DOMAINS)[number]["key"];

export type DimensionalDomainResult = {
  key: DimensionalDomainKey;
  label: string;
  mean: number;
  percentage: number;
  tier: ElevationTier;
  interpretation: string;
};

export type DimensionalProfile = {
  domains: DimensionalDomainResult[];
  overallMean: number;
  overallPercentage: number;
  overallTier: ElevationTier;
  primary: DimensionalDomainKey[];
  secondary: DimensionalDomainKey[];
  label: string;
  summary: string;
};

const items: TestItem[] = DOMAINS.flatMap((domain, domainIndex) =>
  domain.items.map((text, itemIndex) => ({
    id: `dps-${domainIndex * 5 + itemIndex + 1}`,
    text,
    dimension: domain.key,
  })),
);

export function elevationTierIndex(mean: number): number {
  if (!Number.isFinite(mean) || mean < 0 || mean > 3) {
    throw new Error("Invalid dimensional personality mean.");
  }
  if (mean < 0.8) return 0;
  if (mean < 1.5) return 1;
  if (mean < 2.2) return 2;
  return 3;
}

export function elevationTier(mean: number): ElevationTier {
  return ELEVATION_TIERS[elevationTierIndex(mean)]!;
}

// Integer percentage bands match the existing shared test framework.
// With five 0–3 items, domain means occur in increments of 0.20.
const BAND_RANGES = [
  { min: 0, max: 26 },
  { min: 27, max: 49 },
  { min: 50, max: 72 },
  { min: 73, max: 100 },
];

const dimensions: DimensionDef[] = DOMAINS.map((domain) => ({
  key: domain.key,
  label: domain.label,
  blurb: domain.blurb,
  bands: BAND_RANGES.map((range, index) => ({
    ...range,
    label: ELEVATION_TIERS[index]!,
    text: domain.interpretations[index]!,
  })),
}));

function percentageFromRaw(raw: number): number {
  return Math.round((raw / 15) * 100);
}

// Keep the persisted payload compatible with the library's 0–100 scores.
export function scoreDimensionalPersonalityStyle(
  answers: Record<string, number>,
): Record<string, number> {
  for (const item of items) {
    const value = answers[item.id];
    if (typeof value !== "number" || !Number.isInteger(value) || value < 0 || value > 3) {
      throw new Error(`Missing or invalid response: ${item.id}`);
    }
  }

  return Object.fromEntries(
    DOMAINS.map((domain) => {
      const raw = items
        .filter((item) => item.dimension === domain.key)
        .reduce((sum, item) => sum + answers[item.id]!, 0);

      return [domain.key, percentageFromRaw(raw)];
    }),
  );
}

// Each possible raw domain sum maps to a unique integer percentage,
// allowing exact means to be recovered from existing saved results.
function rawFromPercentage(value: number | undefined): number {
  if (typeof value !== "number" || !Number.isInteger(value) || value < 0 || value > 100) {
    throw new Error("Missing or invalid dimensional personality score.");
  }

  const raw = Math.round((value / 100) * 15);

  if (percentageFromRaw(raw) !== value) {
    throw new Error("Invalid dimensional personality score increment.");
  }

  return raw;
}

export function dimensionalPersonalityProfile(scores: Record<string, number>): DimensionalProfile {
  let total = 0;

  const domains: DimensionalDomainResult[] = DOMAINS.map((domain) => {
    const raw = rawFromPercentage(scores[domain.key]);
    total += raw;

    const mean = raw / 5;

    return {
      key: domain.key,
      label: domain.label,
      mean,
      percentage: (raw / 15) * 100,
      tier: elevationTier(mean),
      interpretation: domain.interpretations[elevationTierIndex(mean)]!,
    };
  });

  const overallMean = total / 25;

  const ranked = domains.filter((domain) => domain.mean >= 0.8).sort((a, b) => b.mean - a.mean);

  const highest = ranked[0]?.mean;
  const primary = ranked.filter((domain) => domain.mean === highest);
  const remaining = ranked.filter((domain) => domain.mean !== highest);
  const secondHighest = remaining[0]?.mean;
  const secondary = remaining.filter((domain) => domain.mean === secondHighest);

  const names = (group: DimensionalDomainResult[]) =>
    group.map((domain) => domain.label).join(" and ");

  const signatures = (group: DimensionalDomainResult[]) =>
    group.map((domain) => DOMAINS.find((spec) => spec.key === domain.key)!.signature).join("; ");

  let label = "Low Trait Elevation";
  let summary =
    "Your responses indicate low elevation across all five personality trait domains. No single maladaptive trait pattern dominates your reported profile.";

  if (primary.length > 0) {
    label = primary.length === 5 ? "Broad Trait Elevation" : names(primary);

    summary =
      primary.length === 1
        ? `Your responses identify ${names(primary)} as your most elevated trait domain (${primary[0]!.tier.toLowerCase()}). Your leading personality pattern centers on ${signatures(primary)}.`
        : `Your responses identify equally elevated scores in ${names(primary)} (${primary[0]!.tier.toLowerCase()}). Your leading personality patterns center on ${signatures(primary)}.`;

    if (secondary.length > 0) {
      summary += ` Your secondary trait signature involves ${names(secondary)} (${secondary[0]!.tier.toLowerCase()}), adding ${signatures(secondary)} to the overall profile.`;
    } else if (primary.length < 5) {
      summary +=
        " The remaining domains show low elevation, concentrating your reported difficulties within the leading trait pattern.";
    }
  }

  summary += ` Your overall Trait Elevation Index is ${overallMean.toFixed(2)} out of 3.00 (${elevationTier(overallMean).toLowerCase()}).`;

  return {
    domains,
    overallMean,
    overallPercentage: (total / 75) * 100,
    overallTier: elevationTier(overallMean),
    primary: primary.map((domain) => domain.key),
    secondary: secondary.map((domain) => domain.key),
    label,
    summary,
  };
}

export const DIMENSIONAL_PERSONALITY_STYLE_TEST: TestDef = {
  slug: "dimensional-personality-style",
  name: "Dimensional Personality Style",
  category: "Personality",
  tagline: "Five maladaptive trait domains from the DSM-5 dimensional personality model.",
  whatItMeasures:
    "Explore Negative Affectivity, Detachment, Antagonism, Disinhibition and Psychoticism through 25 original self-report items.",
  background:
    "The DSM-5 Alternative Model for Personality Disorders describes personality pathology through dimensional traits rather than relying exclusively on categorical labels. This original Cosmic Dossier inventory draws on its five broad trait domains and uses descriptive, non-normative elevation bands.",
  citation:
    "Krueger, R. F., et al. (2012). Initial construction of a maladaptive personality trait model and inventory for DSM-5. Psychological Medicine, 42(9), 1879–1890. American Psychiatric Association (2022). DSM-5-TR, Section III.",
  metaDescription:
    "Explore five DSM-5 personality trait domains with a free 25-item assessment. Discover your trait elevations, personality patterns and integrated insights.",
  articleSlugs: ["personality-traits-vs-personality-disorders"],
  minutes: "~4 minutes",
  scale: DIMENSIONAL_SCALE,
  disclaimer:
    "This original educational self-report inventory is not a validated clinical instrument and does not diagnose personality disorders or other mental health conditions.",
  items,
  dimensions,
  scoreAnswers: scoreDimensionalPersonalityStyle,
  resultLabel: (scores) => dimensionalPersonalityProfile(scores).label,
  resultSummary: (scores) => dimensionalPersonalityProfile(scores).summary,
  archetypeNote: () => ({
    slugs: [],
    text: "Read these dimensional traits alongside your broader personality profile. Trait elevation and Cosmic Dossier archetypes describe different aspects of personality.",
  }),
  dossierPatch: (scores) => {
    dimensionalPersonalityProfile(scores);
    return {
      assessmentResults: {
        "dimensional-personality-style": scores,
      },
    };
  },
};
