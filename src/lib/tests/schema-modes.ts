import { bandFor, scoreDimensions, type TestDef, type TestItem } from "./types";

export const SCHEMA_MODES_SLUG = "schema-modes";
export const SCHEMA_MODES = [
  "vulnerable_child",
  "angry_impulsive_child",
  "punitive_demanding_critic",
  "detached_protector",
  "overcompensator",
  "healthy_adult",
] as const;
export type SchemaMode = (typeof SCHEMA_MODES)[number];

const SCALE = {
  min: 1,
  max: 6,
  labels: [
    "Never or Almost Never",
    "Rarely",
    "Sometimes",
    "Often",
    "Very Often",
    "All of the Time",
  ],
};

const LABELS: Record<SchemaMode, string> = {
  vulnerable_child: "Vulnerable Child Mode",
  angry_impulsive_child: "Angry / Impulsive Child Mode",
  punitive_demanding_critic: "Punitive / Demanding Critic Mode",
  detached_protector: "Detached Protector Mode",
  overcompensator: "Overcompensator Mode",
  healthy_adult: "Healthy Adult Mode",
};

const DESCRIPTIONS: Record<SchemaMode, string> = {
  vulnerable_child: "Feeling emotionally exposed, alone, or in need of reassurance when stressed.",
  angry_impulsive_child: "Frustration and rapid reactions when needs or boundaries feel dismissed.",
  punitive_demanding_critic: "Harsh internal judgments and pressure to meet rigid expectations.",
  detached_protector: "Creating emotional distance or shutting down when feelings become painful.",
  overcompensator: "Using control, achievement, or a defensive stance to manage vulnerability.",
  healthy_adult:
    "Responding to needs and difficult emotions with perspective, compassion, and boundaries.",
};

// Original educational statements; not adapted from a proprietary schema-mode inventory.
const BANK: Record<SchemaMode, readonly string[]> = {
  vulnerable_child: [
    "When support feels uncertain, I find myself longing for someone to reassure me.",
    "An unexpected setback leaves me feeling small and unable to manage what comes next.",
    "When I feel overlooked, loneliness can become difficult to put into perspective.",
    "If someone important seems distant, I worry that I have been left to handle everything alone.",
    "In a difficult moment, I find it hard to believe my emotional needs will be met.",
    "When I am overwhelmed, simple decisions feel beyond what I can manage.",
  ],
  angry_impulsive_child: [
    "When my needs are repeatedly dismissed, I respond before thinking through the consequences.",
    "An obstacle to something important can make me want immediate relief from frustration.",
    "When I feel unfairly restricted, I react more sharply than I intended.",
    "During a disagreement, I interrupt because waiting to be heard feels intolerable.",
    "When disappointed, I make quick choices that I reconsider once I have calmed down.",
    "When a boundary is crossed, my urge to express anger can overshadow what I want to communicate.",
  ],
  punitive_demanding_critic: [
    "After a mistake, my inner commentary is harsher than the situation warrants.",
    "I feel guilty taking a break when there is still something I could improve.",
    "I judge myself for having emotional needs that I would accept in someone else.",
    "Even when I meet a goal, I focus on how I should have done more.",
    "I treat an ordinary shortcoming as evidence that I have failed myself.",
    "I pressure myself to meet demanding standards even when the cost is disproportionate.",
  ],
  detached_protector: [
    "When an interaction becomes painful, I switch to discussing facts rather than feelings.",
    "I withdraw from contact when emotional closeness starts to feel difficult.",
    "Under emotional strain, I notice myself becoming numb to what matters to me.",
    "I immerse myself in tasks to avoid sitting with a painful feeling.",
    "When tension builds, my attention can feel distant from what is happening around me.",
    "I put emotional concerns out of mind even when I have time and space to address them.",
  ],
  overcompensator: [
    "When I doubt my competence, I try to prove that I am more capable than others expect.",
    "I take control of situations partly because depending on others feels uncomfortable.",
    "When feedback leaves me feeling vulnerable, my first instinct is to defend my position.",
    "I work to appear exceptionally composed when I privately feel insecure.",
    "When I fear being underestimated, I emphasize my achievements more than I otherwise would.",
    "I impose strict control on details when uncertainty makes me feel exposed.",
  ],
  healthy_adult: [
    "I can acknowledge a painful feeling without deciding it must dictate my next action.",
    "I communicate a limit while recognizing that another person may have a different need.",
    "After a mistake, I distinguish what I can learn from what I do not need to punish myself for.",
    "I make room for rest and support as well as responsibilities.",
    "When I feel threatened, I check my interpretation before deciding how to respond.",
    "I can take practical steps toward my needs while accepting that I cannot control every outcome.",
  ],
};

const ITEMS: TestItem[] = Array.from({ length: 6 }, (_, index) =>
  SCHEMA_MODES.map((dimension) => ({
    id: `sm-${dimension}-${index + 1}`,
    dimension,
    text: BANK[dimension][index]!,
  })),
).flat();

const PROMPTS: Record<SchemaMode, string> = {
  vulnerable_child: "Notice which situations bring up a need for safety, support, or reassurance.",
  angry_impulsive_child:
    "Consider what need or boundary is involved and what response would communicate it clearly.",
  punitive_demanding_critic:
    "Compare the standard you apply to yourself with a fair, workable standard.",
  detached_protector:
    "Notice when distance gives you useful breathing room and when it leaves needs unaddressed.",
  overcompensator:
    "Consider when control or proving competence is useful and when asking for support might be an option.",
  healthy_adult:
    "Notice the conditions that help you stay grounded and respond to yourself and others with flexibility.",
};

const dimensions = SCHEMA_MODES.map((key) => ({
  key,
  label: LABELS[key],
  blurb: DESCRIPTIONS[key],
  bands: [
    {
      min: 0,
      max: 33,
      label: "Less frequently endorsed",
      text: `You report relatively infrequent experiences in this mode. ${PROMPTS[key]}`,
    },
    {
      min: 34,
      max: 66,
      label: "Moderately endorsed",
      text: `You report some experiences in this mode. ${PROMPTS[key]}`,
    },
    {
      min: 67,
      max: 100,
      label: "More frequently endorsed",
      text: `You report comparatively frequent experiences in this mode. ${PROMPTS[key]}`,
    },
  ],
}));

export function scoreSchemaModes(answers: Record<string, number>): Record<string, number> {
  for (const item of ITEMS) {
    const value = answers[item.id];
    if (typeof value !== "number" || !Number.isInteger(value) || value < 1 || value > 6) {
      throw new RangeError(`Invalid response for ${item.id}.`);
    }
  }
  return scoreDimensions(ITEMS, SCALE, answers);
}

export function schemaModesFromScores(scores: Record<string, number>) {
  if (Object.keys(scores).length !== SCHEMA_MODES.length)
    throw new RangeError("Invalid mode scores.");
  const ranked = SCHEMA_MODES.map((key) => {
    const score = scores[key];
    if (typeof score !== "number" || !Number.isInteger(score) || score < 0 || score > 100) {
      throw new RangeError(`Invalid saved score for ${key}.`);
    }
    const raw = Math.round((score / 100) * 30) + 6;
    const percentage = ((raw - 6) / 30) * 100;
    if (Math.round(percentage) !== score) throw new RangeError(`Unattainable score for ${key}.`);
    const band = bandFor(
      dimensions.find((dimension) => dimension.key === key)!,
      score,
    );
    return { key, label: LABELS[key], raw, mean: raw / 6, percentage, band };
  }).sort((a, b) => b.raw - a.raw);

  const activated = ranked.filter((mode) => mode.key !== "healthy_adult");
  const primary = activated.filter((mode) => mode.raw === activated[0]!.raw);
  // The two explicitly protective coping modes form the secondary coping lens.
  // Exclude a primary mode rather than present the same result twice.
  const coping = activated.filter(
    (mode) =>
      (mode.key === "detached_protector" || mode.key === "overcompensator") &&
      !primary.some((entry) => entry.key === mode.key),
  );
  const secondary = coping.filter((mode) => mode.raw === coping[0]?.raw);
  const healthy = ranked.find((mode) => mode.key === "healthy_adult")!;
  const nonHealthyMean = activated.reduce((sum, mode) => sum + mode.mean, 0) / activated.length;
  // Ratio of mean frequencies (not clinical cutoffs; denominator is always >= 1).
  const balanceRatio = healthy.mean / nonHealthyMean;
  const primaryLabel = primary.map((mode) => mode.label).join(" / ");
  const secondaryLabel =
    secondary.map((mode) => mode.label).join(" / ") || "No distinct coping mode";
  const summary =
    `Primary Activated Mode: ${primaryLabel}${primary.length > 1 ? " (tied)" : ""}. ` +
    `Secondary Coping Mode: ${secondaryLabel}${secondary.length > 1 ? " (tied)" : ""}. ` +
    `Healthy Adult Balance Ratio: ${balanceRatio.toFixed(2)}:1 (Healthy Adult mean ${healthy.mean.toFixed(2)} versus other-mode mean ${nonHealthyMean.toFixed(2)}). ` +
    "Rankings describe relative self-reported frequency, even when all endorsements are low; they do not establish fixed modes, clinical severity, or a diagnosis.";
  return {
    ranked,
    primary,
    secondary,
    healthy,
    nonHealthyMean,
    balanceRatio,
    primaryLabel,
    secondaryLabel,
    summary,
  };
}

export const SCHEMA_MODES_TEST: TestDef = {
  slug: SCHEMA_MODES_SLUG,
  name: "Schema Modes Inventory",
  category: "Schemas & Defense Patterns",
  tagline:
    "Explore shifting emotional states, protective responses, inner criticism, and grounded self-regulation.",
  metaDescription:
    "Explore six schema modes with a free 36-item reflection on emotional needs, coping responses, inner criticism and Healthy Adult balance. No diagnosis.",
  whatItMeasures:
    "Self-reported frequency of six broad emotional and coping modes, including Healthy Adult responses. Reflect on your typical experiences in recent weeks.",
  background:
    "Inspired by general schema-therapy mode concepts. Modes are theoretical descriptions of changing states and responses, not personality types. This original educational inventory is not the Schema Mode Inventory (SMI), is not affiliated with its authors, and has not undergone psychometric validation.",
  minutes: "~6 minutes",
  scale: SCALE,
  disclaimer:
    "Educational self-reflection only. Not a validated instrument, diagnostic screen, or substitute for professional care. Percentages describe the possible score range, not population percentiles. No score establishes trauma, dissociation, or a mental health condition.",
  items: ITEMS,
  dimensions,
  scoreAnswers: scoreSchemaModes,
  resultLabel: (scores) => schemaModesFromScores(scores).primaryLabel,
  resultSummary: (scores) => schemaModesFromScores(scores).summary,
  archetypeNote: () => ({
    slugs: [],
    text: "Schema modes describe shifting states rather than fixed archetypes. Compare the conditions in which each response appears with your other completed reflections.",
  }),
  articleSlugs: ["schema-therapy", "defense-mechanisms-examples"],
  dossierPatch: (scores) => ({ assessmentResults: { [SCHEMA_MODES_SLUG]: scores } }),
};

export const schemaModesFaq = [
  {
    question: "What are schema modes?",
    answer:
      "In schema therapy, modes describe shifting emotional states and coping responses that may become more noticeable in particular situations. This reflection groups experiences into six broad modes.",
  },
  {
    question: "How is the Schema Modes Inventory scored?",
    answer:
      "Each mode has six items rated 1 to 6. Raw totals range from 6 to 36, means from 1 to 6, and normalized scores from 0 to 100. The highest non-Healthy mode is primary; the secondary coping mode is the highest remaining Detached Protector or Overcompensator score. Equal scores are shown as ties.",
  },
  {
    question: "What is the Healthy Adult Balance Ratio?",
    answer:
      "It divides the Healthy Adult mean by the average mean of the other five modes. A ratio of 1:1 indicates equal reported frequency; it is descriptive, not a validated clinical threshold.",
  },
  {
    question: "Is this the clinical Schema Mode Inventory?",
    answer:
      "No. This is a free, original 36-item educational reflection. It is not the SMI, has not been psychometrically validated, and cannot diagnose a disorder or establish trauma.",
  },
  {
    question: "Can I save my Schema Modes results?",
    answer:
      "Yes. Completed results are automatically added to your Dossier and saved to your account if signed in; guests can keep their latest result in this browser.",
  },
];
