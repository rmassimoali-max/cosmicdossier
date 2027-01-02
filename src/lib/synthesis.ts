import { psy5Reflection } from "./psy5-reflection";
import { agencyProfile, validAgencyScores } from "./tests/locus-of-control-agency";
import { psychopathyFactorTakeaway, psychopathyReflection } from "./psychopathy-reflection";
import { narcissisticDynamicsFromScores } from "./tests/narcissistic-dynamics";
import { experientialInventory } from "./tests/experiential-inventories";
import { experientialReflection } from "./experiential-reflection";
import { MACHIAVELLIAN_STRATEGY_SLUG } from "./tests/machiavellian-strategy";
import { machiavellianStrategyLens } from "./machiavellian-strategy-lens";
import { SCHEMA_MODES_SLUG } from "./tests/schema-modes";
import { schemaModesExecutiveRead, schemaModesLens } from "./schema-modes-lens";
import { emotionalIdentityFluxFromScores } from "./tests/emotional-identity-flux";
import { validateRelationalScores } from "./tests/relational-apperception";
import { validateSymbolicScores } from "./tests/symbolic-metaphor";
import { dimensionalPersonalityProfile } from "./tests/dimensional-personality-style";
import { psychologicalReflection } from "./psychological-reflection";
import {
  perceptualCoverageReflection,
  perceptualUnavailableLabel,
} from "./tests/perceptual-inkblot";
import { hasPerceptualCoverage } from "./tests/perceptual-inkblot";
// Deterministic cross-sectional synthesis engine.
// Same interface an AI provider could implement later: generateDossier(profile).

import { GROUPS, type Report, type ReportSection } from "./report";
import {
  buildProfile,
  dominantTraits,
  headlineFor,
  isBand,
  isL,
  score,
  type Profile,
} from "./profile";
import { BIG_FIVE, bigFiveEntry, BAND_LABEL, BIG_FIVE_BLURB } from "./interpret/bigfive";
import { mbtiDimensionText } from "./interpret/mbti";
import { wingText } from "./interpret/enneagram";
import {
  ASTROLOGY_DISCLAIMER,
  aspectText,
  elementText,
  modalityText,
  placementText,
} from "./interpret/astrology";
import type { NatalChart } from "./astro";
import type { PersonInput } from "./session";
import { TESTS } from "./tests";
import { bandFor } from "./tests/types";
import { integratedRead } from "./integrated-read";
import { leadingCognitiveComparisons } from "./cognitive-function-reflection";

/* ------------------------------- rule engine ------------------------------ */

type RuleKind =
  | "convergence"
  | "construct_overlap"
  | "complementary"
  | "tension"
  | "unresolved"
  | "contradiction"
  | "amplifier"
  | "hidden";
type Rule = { kind: RuleKind; when: (p: Profile) => boolean; text: (p: Profile) => string };

const R = (kind: RuleKind, when: Rule["when"], text: string | Rule["text"]): Rule => ({
  kind,
  when,
  text: typeof text === "string" ? () => text : text,
});

export const RULES: Rule[] = [
  R(
    "convergence",
    (p) => Boolean(psychopathyReflection(p)?.convergence),
    (p) => psychopathyReflection(p)?.convergence ?? "",
  ),
  R(
    "convergence",
    (p) => Boolean(psychopathyReflection(p)?.regulation),
    (p) => psychopathyReflection(p)?.regulation ?? "",
  ),
  R(
    "tension",
    (p) => Boolean(psychopathyReflection(p)?.tension),
    (p) => psychopathyReflection(p)?.tension ?? "",
  ),
  /* ---- MBTI <-> Big Five ---- */
  R(
    "convergence",
    (p) => isL(p, "I") && isBand(p, "Extraversion", "low"),
    "Your MBTI introversion and low Big Five Extraversion may point toward a similar pattern: solitude could be especially useful as recovery time. This is a possible interpretation rather than a fixed rule.",
  ),
  R(
    "unresolved",
    (p) => isL(p, "I") && isBand(p, "Extraversion", "high"),
    "MBTI introversion and high Big Five Extraversion differ on how social energy is described. This may reflect differences between preference and measured behavior, but the available results cannot determine why.",
  ),
  R(
    "convergence",
    (p) => isL(p, "N") && isBand(p, "Openness", "high"),
    "Intuition and high Openness converge on the same appetite: you would rather understand a pattern than memorize a procedure, and unfamiliar territory reliably interests you more than mastery of the known.",
  ),
  R(
    "unresolved",
    (p) => isL(p, "N") && isBand(p, "Openness", "low"),
    "Abstract preference sits beside low measured Openness. The frameworks may describe different modes or contexts, but this difference is unresolved rather than proof that either result is wrong.",
  ),
  R(
    "convergence",
    (p) => isL(p, "J") && isBand(p, "Conscientiousness", "high"),
    "Judging preference and high Conscientiousness reinforce each other: closure calms you, and unfinished things carry a low background hum until they are handled.",
  ),
  R(
    "tension",
    (p) => isL(p, "J") && isBand(p, "Conscientiousness", "low"),
    "You want things settled but do not reliably execute the structure that would settle them. The gap between intended order and actual order is likely a recurring source of self-criticism.",
  ),
  R(
    "convergence",
    (p) => isL(p, "F") && isBand(p, "Agreeableness", "high"),
    "Feeling preference and high Agreeableness stack: the relational cost of a decision registers before its logic does.",
  ),
  R(
    "unresolved",
    (p) => isL(p, "F") && isBand(p, "Agreeableness", "low"),
    "Feeling preference and low measured Agreeableness differ in emphasis. They may describe values and interpersonal behavior in different contexts, but the available evidence cannot explain the difference.",
  ),
  R(
    "unresolved",
    (p) => isL(p, "T") && isBand(p, "Agreeableness", "high"),
    "Thinking preference and high Agreeableness may describe decision style and interpersonal warmth together. They do not establish a fixed contradiction; context may explain a difference in style or delivery.",
  ),

  /* ---- MBTI <-> Enneagram ---- */
  R(
    "amplifier",
    (p) => isL(p, "I") && [4, 5, 9].includes(p.ennea?.type ?? 0),
    (p) =>
      `Introversion and a possible Type ${p.ennea?.type} withdrawal pattern may reinforce one another. Consider whether retreat helps you recover and whether it can also become avoidance; the two are not always easy to distinguish.`,
  ),
  R(
    "amplifier",
    (p) => isL(p, "J") && [1, 3, 6].includes(p.ennea?.type ?? 0),
    (p) =>
      `Your Judging preference sharpens the Type ${p.ennea?.type} drive: standards become schedules, and self-worth quietly attaches to whether the plan was met.`,
  ),
  R(
    "tension",
    (p) => isL(p, "P") && [1, 3].includes(p.ennea?.type ?? 0),
    "You hold high internal standards while resisting fixed structure, so you often judge unstructured output by structured criteria — a reliable recipe for feeling behind.",
  ),
  R(
    "hidden",
    (p) => isL(p, "N") && p.ennea?.type === 5,
    "Intuition plus a Five's conservation of energy produces someone who can build an entire model of a situation without entering it. The risk is a rich understanding of things you never actually did.",
  ),
  R(
    "hidden",
    (p) => isL(p, "E") && p.ennea?.type === 7,
    "Extraversion and Type 7 make momentum your anaesthetic: nothing hurts while there is a next thing.",
  ),

  /* ---- Attachment <-> Big Five ---- */
  R(
    "amplifier",
    (p) => p.attachment?.style === "Anxious" && isBand(p, "Neuroticism", "high"),
    "Anxious attachment on top of high Neuroticism is the sharpest combination in your profile: ambiguity does not stay neutral for long, and a delayed reply can generate a full narrative before any facts arrive.",
  ),
  R(
    "convergence",
    (p) => p.attachment?.style === "Secure" && isBand(p, "Neuroticism", ["low", "moderate"]),
    "Secure attachment with a settled threat system means you can usually stay in a hard conversation without needing it resolved immediately.",
  ),
  R(
    "tension",
    (p) => p.attachment?.style === "Avoidant" && isBand(p, "Agreeableness", "high"),
    "High Agreeableness with avoidant attachment produces conflict suppression: you accommodate rather than argue, then create distance instead of stating the objection. The complaint never gets made, only enacted.",
  ),
  R(
    "hidden",
    (p) => p.attachment?.style === "Fearful-Avoidant" && isBand(p, "Openness", "high"),
    "Fearful-avoidance with high Openness gives you unusual insight into your own cycle — you can narrate the approach-and-retreat pattern accurately while still inside it. Insight is not yet regulation.",
  ),
  R(
    "amplifier",
    (p) => p.attachment?.style === "Avoidant" && isBand(p, "Extraversion", "low"),
    "Low Extraversion and avoidant attachment reinforce the same move: withdrawal reads to you as rest and to a partner as disappearance.",
  ),
  R(
    "convergence",
    (p) => p.attachment?.style === "Anxious" && isBand(p, "Agreeableness", "high"),
    "Anxious attachment plus high Agreeableness means you tend to over-adapt inside relationships and only notice the cost once resentment has already collected.",
  ),

  /* ---- Enneagram <-> Attachment ---- */
  R(
    "convergence",
    (p) => p.ennea?.type === 2 && p.attachment?.style === "Anxious",
    "Type 2 and anxious attachment describe the same engine from two angles: closeness secured by usefulness, with your own needs filed last.",
  ),
  R(
    "convergence",
    (p) => p.ennea?.type === 5 && p.attachment?.style === "Avoidant",
    "Type 5 and avoidant attachment converge on conservation: intimacy is priced in energy, and the price feels high before it feels worth it.",
  ),
  R(
    "convergence",
    (p) => p.ennea?.type === 6 && p.attachment?.style === "Anxious",
    "Type 6 vigilance and anxious attachment reinforce each other into relational scanning: you check for inconsistency and then feel guilty for checking.",
  ),
  R(
    "contradiction",
    (p) => p.ennea?.type === 8 && p.attachment?.style === "Fearful-Avoidant",
    "Type 8's refusal to be vulnerable sits over fearful-avoidant longing for closeness. Outwardly formidable, inwardly ambivalent — few people see the second half.",
  ),
  R(
    "tension",
    (p) => p.ennea?.type === 9 && p.attachment?.style === "Avoidant",
    "Nine merging and avoidant distancing pull opposite ways: you go along with things and then quietly leave the room emotionally.",
  ),

  /* ---- Astrology <-> psychology ---- */
  /* Astrology remains a standalone symbolic lens; it does not participate in psychometric cross-assessment rules. */

  /* ---- Three-system combinations ---- */
  R(
    "hidden",
    (p) => isL(p, "I") && isBand(p, "Openness", "high") && p.attachment?.style !== "Secure",
    "Interior, curious and not-yet-secure is a possible combination: a detailed inner map of intimacy may coexist with keeping distance.",
  ),
  R(
    "amplifier",
    (p) =>
      isBand(p, "Conscientiousness", "high") &&
      isBand(p, "Neuroticism", "high") &&
      [1, 3, 6].includes(p.ennea?.type ?? 0),
    "High standards, a sensitive threat system and a compliance-oriented Enneagram type may combine into over-functioning; this is a hypothesis, not a fixed outcome.",
  ),
  R(
    "tension",
    (p) =>
      isBand(p, "Agreeableness", "high") && isBand(p, "Conscientiousness", "high") && isL(p, "F"),
    "Warmth, duty and value-driven decisions may make refusing requests harder. This is a possible cost to consider, not a required pattern.",
  ),

  /* ---- Perceptual inventory: exploratory comparisons ---- */
  R(
    "complementary",
    (p) =>
      hasPerceptualCoverage(p.assessmentResults?.["perceptual-inkblot"], "structural") &&
      (p.assessmentResults?.["perceptual-inkblot"]?.["structural"] ?? 100) <= 35 &&
      (p.hexaco?.["E"] ?? 0) >= 66,
    "Your inkblot selections favored atmosphere over recognizable form, while your HEXACO responses indicate higher Emotionality. Consider whether the experiential character of a situation matters alongside its concrete details. These inventories measure different constructs; atmospheric perception does not establish emotional sensitivity or empathy.",
  ),
  R(
    "complementary",
    (p) =>
      hasPerceptualCoverage(p.assessmentResults?.["perceptual-inkblot"], "holistic") &&
      (p.assessmentResults?.["perceptual-inkblot"]?.["holistic"] ?? 0) >= 66 &&
      isL(p, "N"),
    "Your preference for complete visual compositions offers a thematic parallel with your reported intuitive MBTI preference. Consider whether establishing an overall picture helps you organize unfamiliar information before examining its individual components. This is an exploratory comparison, not validation of your personality type.",
  ),
  R(
    "tension",
    (p) =>
      hasPerceptualCoverage(p.assessmentResults?.["perceptual-inkblot"], "structural") &&
      (p.assessmentResults?.["perceptual-inkblot"]?.["structural"] ?? 0) >= 66 &&
      isBand(p, "Neuroticism", "high"),
    "Recognizable visual structures provided a preferred anchor in your inkblot responses, while your Big Five results indicate higher reported emotional strain. Consider whether clear information helps you navigate uncertainty in everyday life. These findings are not inherently contradictory, and the visual preference cannot establish a coping mechanism or explain emotional distress.",
  ),
  R(
    "complementary",
    (p) =>
      hasPerceptualCoverage(p.assessmentResults?.["perceptual-inkblot"], "structural") &&
      (p.assessmentResults?.["perceptual-inkblot"]?.["structural"] ?? 100) <= 35 &&
      p.ennea?.type === 4,
    "Your atmospheric visual associations and reported Enneagram Type 4 identification invite reflection on the subjective character of experience. Consider whether atmosphere, aesthetics, and personal meaning contribute to how you understand unfamiliar situations. This thematic comparison does not establish emotional depth, identity structure, or Enneagram accuracy.",
  ),

  /* ---- Added assessment relationships ---- */
  R(
    "construct_overlap",
    (p) => (p.hexaco?.["C"] ?? 0) >= 66 && isBand(p, "Conscientiousness", "high"),
    "High HEXACO Conscientiousness and high Big Five Conscientiousness point toward a related tendency, but the frameworks use different factor structures and are not interchangeable measurements.",
  ),
  R(
    "construct_overlap",
    (p) => (p.hexaco?.["O"] ?? 0) >= 66 && isBand(p, "Openness", "high"),
    "High HEXACO Openness and high Big Five Openness suggest overlapping curiosity or idea-seeking tendencies. This overlap is descriptive, not direct confirmation by either instrument.",
  ),
  R(
    "complementary",
    (p) =>
      (p.assessmentResults?.["emotional-intelligence"]?.["managing"] ?? 0) >= 66 &&
      (p.assessmentResults?.["resilience"]?.["resilience"] ?? 0) >= 66,
    "High reported emotional management and resilience may describe complementary capacities: self-regulation and recovery are related but distinct snapshots.",
  ),
  R(
    "tension",
    (p) =>
      (p.assessmentResults?.["emotional-intelligence"]?.["managing"] ?? 0) >= 66 &&
      isBand(p, "Neuroticism", "high"),
    "Strong reported emotional management alongside high Big Five Neuroticism may suggest a difference between perceived coping ability and the frequency or intensity of emotional strain.",
  ),
  R(
    "tension",
    (p) =>
      (p.assessmentResults?.["resilience"]?.["resilience"] ?? 0) <= 35 &&
      isBand(p, "Neuroticism", "low"),
    "A lower resilience snapshot and low Neuroticism may reflect current recovery conditions rather than fixed temperament.",
  ),
  R(
    "tension",
    (p) =>
      (p.assessmentResults?.["adhd-traits"]?.["inattention"] ?? 0) >= 66 &&
      isBand(p, "Conscientiousness", "high"),
    "Reported ADHD-related inattention alongside high Conscientiousness may indicate that organized behavior and executive difficulties can coexist. These findings come from different frameworks.",
  ),
  R(
    "construct_overlap",
    (p) =>
      typeof p.hsp === "number" &&
      p.hsp >= 66 &&
      (p.assessmentResults?.["autism-quotient"]?.["social"] ?? 0) >= 66,
    "Higher reported sensitivity and social-effort indicators may describe overlapping experiences of overload or social demand. HSP and autism-related trait measures remain distinct, and this overlap does not establish a diagnosis.",
  ),
  R(
    "tension",
    (p) =>
      (p.assessmentResults?.["autism-quotient"]?.["social"] ?? 0) >= 66 &&
      isBand(p, "Extraversion", "high"),
    "Reported social effort alongside high Extraversion may suggest that someone can seek or enjoy social interaction while still finding social cue-processing demanding.",
  ),
  R(
    "tension",
    (p) =>
      (p.assessmentResults?.["dark-triad"]?.["psychopathy"] ?? 0) >= 66 &&
      isBand(p, "Agreeableness", "high"),
    "A high dark-triad psychopathy indicator alongside high Agreeableness could describe different reported modes in different situations. It does not determine character or clinical status.",
  ),
  R(
    "amplifier",
    (p) =>
      (p.assessmentResults?.["adhd-traits"]?.["inattention"] ?? 0) >= 66 &&
      (p.assessmentResults?.["autism-quotient"]?.["overall"] ?? 0) >= 66,
    "Reported ADHD-associated inattention traits and autistic-trait indicators may coexist, but this is not evidence of either clinical diagnosis. The combination may suggest individualized needs around focus, routine or sensory support.",
  ),
];

/* --------------------------- composition helpers -------------------------- */

const KIND_TITLE: Record<RuleKind, string> = {
  convergence: "Convergences",
  construct_overlap: "Construct Overlap",
  complementary: "Complementary Findings",
  tension: "Potential Tensions",
  unresolved: "Unresolved Differences",
  contradiction: "Contradictions",
  amplifier: "Amplifiers",
  hidden: "Hidden Patterns",
};

const KIND_INTRO: Record<RuleKind, string> = {
  convergence:
    "Related assessments may point toward a similar tendency, but they measure different constructs and should not be treated as interchangeable.",
  construct_overlap:
    "These findings touch related traits or experiences. The overlap is descriptive, not independent confirmation or a clinical equivalence.",
  complementary:
    "These results describe different aspects of functioning that may complement rather than duplicate one another.",
  tension:
    "These findings may describe competing tendencies or contexts and deserve careful interpretation.",
  unresolved:
    "The available results differ, but the information is not sufficient to explain why or determine which context applies.",
  contradiction:
    "Where systems differ, the difference may reflect distinct constructs or context rather than one result being wrong.",
  amplifier:
    "Some reported patterns may reinforce one another, but this is a possible interaction rather than a fixed outcome.",
  hidden:
    "Combinations that become visible only when several completed assessments are considered together.",
};

function matched(p: Profile) {
  const out: Record<RuleKind, string[]> = {
    convergence: [],
    construct_overlap: [],
    complementary: [],
    tension: [],
    unresolved: [],
    contradiction: [],
    amplifier: [],
    hidden: [],
  };
  for (const rule of RULES) {
    try {
      if (rule.when(p)) out[rule.kind].push(rule.text(p));
    } catch {
      /* skip malformed data */
    }
  }
  return out;
}

function join(parts: (string | undefined | false)[], sep = " ") {
  return parts.filter(Boolean).join(sep);
}

/* -------------------------------- sections -------------------------------- */

// The report already carries its educational scope notice, so keep these
// individual lenses concise without changing the full standalone test notices.
const descriptiveLensNotice =
  "Unvalidated educational self-report; descriptive bands only, not clinical cutoffs, diagnoses or norms";
const dossierLensNotices: Record<string, string> = {
  resilience: `${descriptiveLensNotice}.`,
  "intolerance-of-uncertainty": `${descriptiveLensNotice}.`,
  perfectionism: `${descriptiveLensNotice}; recalled caregiver experiences cannot establish events or causation.`,
  "social-anxiety-traits": `${descriptiveLensNotice}; consider cultural context, accessibility and actual threats.`,
  "self-compassion": `${descriptiveLensNotice}.`,
  alexithymia: `${descriptiveLensNotice}; language, culture, stress and neurodevelopmental differences may affect responses.`,
  "psychological-flexibility": `${descriptiveLensNotice}; acceptance does not mean tolerating abuse or unsafe conditions.`,
  "maladaptive-schemas": `${descriptiveLensNotice}; responses cannot establish childhood events or trauma.`,
};

function lensSections(p: Profile): ReportSection[] {
  const out: ReportSection[] = [];

  if (p.chart) {
    const c = p.chart;
    const bigThree = ["Sun", "Moon", "Rising"] as const;
    const core = c.placements.filter((pl) =>
      ["Sun", "Moon", "Mercury", "Venus", "Mars"].includes(pl.label),
    );
    out.push({
      group: GROUPS.lenses,
      title: "Astrology — Natal Chart",
      body: join([
        `${c.sun} Sun, ${c.moon} Moon, ${c.rising} Rising, calculated for ${c.place.label} at ${c.local}.`,
        elementText(c.elements),
        modalityText(c.modalities),
        `Chart shape reads as ${c.chartShape.toLowerCase()}.`,
        ASTROLOGY_DISCLAIMER,
      ]),
      bullets: [
        ...bigThree.map((k) =>
          placementText(
            k === "Rising" ? "Rising" : k,
            c[k === "Rising" ? "rising" : k === "Sun" ? "sun" : "moon"],
            null,
            false,
          ),
        ),
        ...core
          .filter((pl) => !["Sun", "Moon"].includes(pl.label))
          .map((pl) => placementText(pl.label, pl.sign, pl.house, pl.retrograde)),
        ...c.aspects
          .filter((a) => a.level === "major")
          .sort((a, b) => a.orb - b.orb)
          .slice(0, 5)
          .map((a) => aspectText(a.a, a.b, a.type)),
      ].filter(Boolean),
    });
  }

  if (p.mbti) {
    const m = p.mbti;
    out.push({
      group: GROUPS.lenses,
      title: `MBTI — ${m.type}, ${m.nickname}`,
      body: join([m.core, m.communication, m.decisions]),
      bullets: [
        ...mbtiDimensionText(m.type),
        `Strengths: ${m.strengths.join(", ")}.`,
        `Blind spots: ${m.blindSpots.join(", ")}.`,
        `Under stress: ${m.stress}`,
        `In relationships: ${m.relationships}`,
        `At work: ${m.work}`,
      ],
    });
  }

  if (p.bigFive) {
    out.push({
      group: GROUPS.lenses,
      title: "Big Five — Trait Profile",
      body: "The Big Five is a self-report trait framework. Scores are estimates on a 0–100 scale and are most useful as bands rather than exact values.",
      bullets: BIG_FIVE.map((t) => {
        const v = p.bigFive?.[t] ?? 50;
        const e = bigFiveEntry(t, v);
        return `${t} ${BAND_LABEL[e.band]} band — ${BIG_FIVE_BLURB[t]} ${e.read} ${e.interpersonal} ${e.work} Watch for: ${e.difficulties.join(", ")}.`;
      }),
    });
  }

  if (p.ennea) {
    const e = p.ennea;
    out.push({
      group: GROUPS.lenses,
      title: `Enneagram — Type ${e.type}${p.wing ? `w${p.wing}` : ""}, ${e.name}`,
      body: join([
        `Core motivation: ${e.coreMotivation} Core fear: ${e.coreFear} Core desire: ${e.coreDesire}`,
        p.wing ? wingText(e.type, p.wing) : "",
        p.instinct
          ? `Your dominant instinct reads as ${p.instinct}, which sets where the type's attention goes first.`
          : "",
        "The Enneagram is an interpretive framework for motivation, not a clinical classification.",
      ]),
      bullets: [
        `Strengths: ${e.strengths.join(", ")}.`,
        `Blind spots: ${e.blindSpots.join(", ")}.`,
        `Stress pattern: ${e.stress}`,
        `Interpersonal pattern: ${e.interpersonal}`,
        `Emotional pattern: ${e.emotional}`,
      ],
    });
  }

  if (p.attachment) {
    const a = p.attachment;
    out.push({
      group: GROUPS.lenses,
      title: `Attachment — ${a.style}`,
      body: join([a.read, a.relationships]),
      bullets: [
        `Communication: ${a.communication}`,
        `Conflict: ${a.conflict}`,
        `Intimacy: ${a.intimacy}`,
        `Likely triggers: ${a.triggers.join(", ")}.`,
        `Strengths: ${a.strengths.join(", ")}.`,
        `Growth edge: ${a.growth}`,
      ],
    });
  }

  if (p.hexaco) {
    const hexacoTest = TESTS.find((test) => test.slug === "hexaco");
    const bullets = Object.entries(p.hexaco).map(([key, value]) => {
      const dimension = hexacoTest?.dimensions.find((item) => item.key === key);
      if (!dimension) return `${key} ${value}/100`;
      const band = bandFor(dimension, value);
      return `${dimension.label} — ${band.label}: ${band.text}`;
    });
    out.push({
      group: GROUPS.lenses,
      title: "HEXACO — Six-Factor Personality",
      body: "The HEXACO framework preserves six distinct factors and should be read independently of the Big Five, especially for Honesty-Humility.",
      bullets,
    });
  }

  if (typeof p.hsp === "number") {
    const hspTest = TESTS.find((test) => test.slug === "highly-sensitive-person");
    const dimension = hspTest?.dimensions.find((item) => item.key === "sensitivity");
    const band = dimension ? bandFor(dimension, p.hsp) : undefined;
    out.push({
      group: GROUPS.lenses,
      title: "Highly Sensitive Person — Temperament",
      body: band
        ? `Sensitivity — ${band.label}. ${band.text} This is a neutral temperament dimension, not a disorder or diagnosis.`
        : "This describes reported sensitivity and responsiveness to environment; it is not a disorder or diagnosis.",
    });
  }

  if (p.assessmentResults) {
    for (const test of TESTS) {
      const scores = p.assessmentResults[test.slug];
      if (!scores) continue;

      if (test.slug === "locus-of-control-agency") {
        if (!validAgencyScores(scores)) continue;
        const profile = agencyProfile(scores);
        out.push({
          group: GROUPS.lenses,
          title: `${test.name} — Assessment Lens`,
          body: `Agency Orientation Profile: ${profile.label}. ${profile.summary} ${test.disclaimer ?? ""}`,
          bullets: [
            ...test.dimensions.map((dimension) => {
              const value = scores[dimension.key]!;
              const band = bandFor(dimension, value);
              return `${dimension.label} (${value}/100): ${band.label}. ${band.text}`;
            }),
            ...(test.resultDetails?.(scores) ?? []).map(
              (detail) => `${detail.label}: ${detail.text}`,
            ),
          ],
        });
        continue;
      }

      if (test.slug === "psychopathy-traits") {
        const reflection = psychopathyReflection(p);

        if (reflection) {
          const profile = reflection.profile;

          out.push({
            group: GROUPS.lenses,
            title: `${test.name} — Assessment Lens`,
            body: `${profile.summary} Core pattern: ${profile.profileLabel}.`,
            footer: `Scores represent normalized response ranges, not population percentiles. ${test.disclaimer ?? ""}`,
            bullets: [
              ...[profile.primary, profile.secondary].map(
                (entry) =>
                  `${entry.label}: ${entry.percentage.toFixed(1)}/100 (${entry.tier}). ${psychopathyFactorTakeaway(entry.key === "primary" ? "primary" : "secondary", entry.tier)}`,
              ),
              ...profile.subscales.map(
                (entry) =>
                  `${entry.label}: ${entry.percentage.toFixed(1)}/100 (${entry.tier}). ${entry.interpretation}`,
              ),
              `Contextual Strengths: ${profile.strengths}`,
              `Relational & Behavioral Watch-Outs: ${profile.watchOuts}`,
              `Dossier Cross-Read: ${profile.crossRead}`,
            ],
          });
        }

        continue;
      }

      if (test.slug === "symbolic-metaphor") {
        try {
          const profile = validateSymbolicScores(scores);

          out.push({
            group: GROUPS.lenses,
            title: `${test.name} — Assessment Lens`,
            body: `${profile.summary} Archetypal signature: ${profile.label}.`,
            footer: test.disclaimer!,
            bullets: [
              ...profile.ranked.map(
                (orientation) =>
                  `${orientation.label}: ${orientation.count}/12 (${orientation.percentage.toFixed(1)}%). ${symbolicScoreTakeaway(orientation.key, orientation.count)}`,
              ),
              ...[...profile.primary, ...profile.secondary].flatMap((orientation) => [
                ...(!profile.summary.includes(orientation.gravity)
                  ? [`${orientation.name} — Symbolic Gravity: ${orientation.gravity}`]
                  : []),
                `${orientation.name} — Defensive Logic: ${orientation.defense}`,
                `${orientation.name} — Shadow Integration: ${orientation.shadow}`,
              ]),
            ],
          });
        } catch {
          // Ignore invalid or incomplete historical symbolic results.
        }

        continue;
      }

      if (test.slug === "relational-apperception") {
        try {
          const profile = validateRelationalScores(scores);

          out.push({
            group: GROUPS.lenses,
            title: `${test.name} — Assessment Lens`,
            body: `${profile.summary} Dominant narrative pattern: ${profile.label}.`,
            footer: test.disclaimer!,
            bullets: [
              ...profile.ranked.map(
                (lens) =>
                  `${lens.label}: ${lens.count}/16 (${lens.percentage}%). ${relationalScoreTakeaway(lens.key, lens.count)}`,
              ),
              ...[...profile.primary, ...profile.secondary]
                .filter((lens) => !profile.summary.includes(lens.interpretation))
                .map((lens) => `${lens.name}: ${lens.interpretation}`),
              `Narrative Agency Index: ${profile.resolution.grounded}/8 (${profile.agencyIndex}%). ${choiceTakeaway(profile.resolution.grounded, 8, "resolutions grounded in mutual agency")}`,
              `Caretaking resolutions: ${profile.caretakingResolutions}/8. ${choiceTakeaway(profile.caretakingResolutions, 8, "resolutions centered on caring for the other person")}`,
              `Protective resolutions: ${profile.protectiveResolutions}/8. ${choiceTakeaway(profile.protectiveResolutions, 8, "resolutions centered on anticipating rejection or protecting autonomy")}`,
              "Tension vs. Resolution:",
              ...profile.ranked.map(
                (lens) =>
                  `${lens.label}: ${lens.tension}/8 initial interpretations; ${lens.resolution}/8 expected outcomes. This theme ${lens.resolution > lens.tension ? "becomes more prominent" : lens.resolution < lens.tension ? "becomes less prominent" : "has the same frequency"} in your imagined outcomes.`,
              ),
            ],
          });
        } catch {
          // Ignore invalid historical relational results.
        }

        continue;
      }

      const experiential = experientialInventory(test.slug);
      if (experiential) {
        try {
          const profile = experiential.profile(scores);
          out.push({
            group: GROUPS.lenses,
            title: `${test.name} — Assessment Lens`,
            body: [
              `Source: ${p.assessmentSources?.[test.slug] ?? "self-reported assessment"}.`,
              `Primary Profile: ${profile.label} — ${profile.summary}`,
              test.disclaimer,
            ]
              .filter(Boolean)
              .join(" "),
            bullets: [
              ...test.dimensions.map((dimension) => {
                const score = scores[dimension.key]!;
                const band = bandFor(dimension, score);
                return `${dimension.label} (${score}/100): ${band.label}. ${band.text}`;
              }),
              ...profile.prompts.map((prompt) => `${prompt.label}: ${prompt.text}`),
            ],
          });
        } catch {
          // Ignore incomplete or incompatible saved snapshots.
        }
        continue;
      }
      if (test.slug === MACHIAVELLIAN_STRATEGY_SLUG) {
        try {
          out.push(machiavellianStrategyLens(scores, p.assessmentResults));
        } catch {
          // Ignore invalid or incomplete historical snapshots.
        }
        continue;
      }
      if (test.slug === SCHEMA_MODES_SLUG) {
        try {
          out.push(schemaModesLens(scores));
        } catch {
          // Ignore invalid or incomplete historical snapshots.
        }
        continue;
      }
      if (test.slug === "emotional-identity-flux") {
        try {
          const profile = emotionalIdentityFluxFromScores(scores);

          out.push({
            group: GROUPS.lenses,
            title: "Emotional & Identity Flux — Assessment Lens",
            body: [
              "Source: self-reported assessment.",
              `Primary Flux Signature: ${profile.profileLabel}.`,
              `Overall Flux Index: ${profile.overallIndex.toFixed(2)}/5.00.`,
              `Overall tier: ${profile.overallTier}.`,
              profile.summary,
              test.disclaimer,
            ]
              .filter(Boolean)
              .join(" "),
            bullets: profile.dimensions.map(
              (dimension) =>
                `${dimension.label} (${dimension.mean.toFixed(2)}/5.00; ${dimension.percentage.toFixed(0)}%): ${dimension.tier}. ${dimension.interpretation}`,
            ),
          });
        } catch {
          // Ignore incompatible historical snapshots.
        }
        continue;
      }

      if (test.slug === "narcissistic-dynamics") {
        try {
          const profile = narcissisticDynamicsFromScores(scores);

          out.push({
            group: GROUPS.lenses,
            title: "Narcissistic Dynamics & Subtypes — Assessment Lens",
            body: [
              "Source: self-reported assessment.",
              `Primary signature: ${profile.profileLabel}.`,
              `Overall Expression Index: ${profile.overallIndex.toFixed(2)}/5.00.`,
              test.disclaimer,
            ]
              .filter(Boolean)
              .join(" "),
            bullets: profile.subtypes.map(
              (subtype) =>
                `${subtype.label} (${subtype.mean.toFixed(2)}/5.00; ${subtype.percentage.toFixed(0)}%): ${subtype.tier}. ${subtype.interpretation}`,
            ),
          });
        } catch {
          // Ignore incompatible historical snapshots.
        }
        continue;
      }

      if (test.slug === "dimensional-personality-style") {
        const profile = dimensionalPersonalityProfile(scores);

        out.push({
          group: GROUPS.lenses,
          title: "Dimensional Personality Style — Assessment Lens",
          body: ["Source: self-reported assessment.", profile.summary, test.disclaimer]
            .filter(Boolean)
            .join(" "),
          bullets: profile.domains.map(
            (domain) =>
              `${domain.label} (${domain.mean.toFixed(2)}/3.00): ${domain.tier}. ${domain.interpretation}`,
          ),
        });
        continue;
      }
      const waveTwo = [
        "social-anxiety-traits",
        "self-compassion",
        "alexithymia",
        "psychological-flexibility",
        "defense-mechanisms",
        "maladaptive-schemas",
      ].includes(test.slug);
      const grouped = test.slug === "defense-mechanisms" || test.slug === "maladaptive-schemas";
      if (waveTwo) {
        const available = test.dimensions.filter(
          (dimension) =>
            typeof scores[dimension.key] === "number" && Number.isFinite(scores[dimension.key]),
        );
        if (!available.length) continue;
        const selected = grouped
          ? [...available].sort((a, b) => (scores[b.key] ?? 0) - (scores[a.key] ?? 0)).slice(0, 3)
          : available;
        const bullets = selected.map((dimension) => {
          const value = scores[dimension.key]!;
          const band = bandFor(dimension, value);
          return `${dimension.label} (${value}/100): ${band.label}. ${band.text}`;
        });
        if (grouped) {
          bullets.unshift(
            ...(test.resultDetails?.(scores) ?? []).map(
              (detail) => `${detail.label}: ${detail.text}`,
            ),
          );
          bullets.push(
            "Individual interpretations above describe the three most strongly endorsed patterns, not clinical severity. All recorded individual scores: " +
              available
                .map((dimension) => `${dimension.label} ${scores[dimension.key]}/100`)
                .join("; ") +
              ".",
          );
        }
        out.push({
          group: GROUPS.lenses,
          title: `${test.name} — Assessment Lens`,
          body: [
            p.assessmentSources?.[test.slug]
              ? `Source: ${p.assessmentSources[test.slug]}.`
              : "Source: self-reported assessment.",
            test.resultSummary?.(scores),
            dossierLensNotices[test.slug] ?? test.disclaimer,
          ]
            .filter(Boolean)
            .join(" "),
          bullets,
        });
        continue;
      }
      if (test.slug === "perceptual-inkblot") {
        const details = test.resultDetails?.(scores) ?? [];

        const select = (prefix: string) =>
          details.filter((detail) => detail.label.startsWith(prefix));

        const paragraphs = (entries: { label: string; text: string }[], includeLabels = false) =>
          entries.map((detail) =>
            includeLabels ? `${detail.label}: ${detail.text}` : detail.text,
          );

        const dimensions = test.dimensions.map((dimension) => {
          const value = scores[dimension.key];

          const unavailable = perceptualUnavailableLabel(scores, dimension.key);

          if (unavailable) {
            const reflection = perceptualCoverageReflection(scores, dimension.key);
            return `${dimension.label}: ${unavailable}${reflection ? "\n" + reflection : ""}`;
          }

          if (typeof value !== "number") {
            return `${dimension.label}: N/A (Score Unavailable)`;
          }

          const coverageReflection = perceptualCoverageReflection(scores, dimension.key);

          if (coverageReflection) {
            return `${dimension.label} (${value}/100)\n${coverageReflection}`;
          }

          const band = bandFor(dimension, value);

          return `${dimension.label} (${value}/100)\n${band.text}`;
        });

        const strengths = select("Potential Strength");
        const blindSpots = select("Potential Blind Spot");

        const body = [
          "Archetype Read",
          ...paragraphs(select("Archetype Read"), select("Archetype Read").length > 1),
          test.resultSummary?.(scores),
          "How You Process Ambiguity",
          ...paragraphs(
            select("How You Process Ambiguity"),
            select("How You Process Ambiguity").length > 1,
          ),
          "Strengths & Blind Spots",
          "Potential strengths",
          ...strengths.map(
            (detail) => `• ${strengths.length > 3 ? detail.label + ": " : ""}${detail.text}`,
          ),
          "Potential blind spots",
          ...blindSpots.map(
            (detail) => `• ${blindSpots.length > 3 ? detail.label + ": " : ""}${detail.text}`,
          ),
          "Dimension Reflections",
          ...dimensions,
          ...paragraphs(select("Chromatic vs. Achromatic Shift"), true),
          "Perceptual Fingerprint",
          ...paragraphs(select("Visual Attention Fingerprint"), true),
          ...paragraphs(select("Associative Fingerprint"), true),
          ...paragraphs(select("Archetype Composition"), true),
          ...paragraphs(select("Understanding Your Scores")),
          ...paragraphs(select("Personal Reflection")),
          ...paragraphs(select("Reflective Exploration")),
          test.disclaimer,
        ]
          .filter(Boolean)
          .join("\n\n");

        out.push({
          group: GROUPS.lenses,
          title: `${test.name} — ${test.resultLabel?.(scores) ?? "Perceptual Reflection"}`,
          body,
        });

        continue;
      }

      const cognitive = test.slug === "cognitive-functions";
      const dimensions = cognitive
        ? [...test.dimensions].sort((a, b) => (scores[b.key] ?? 0) - (scores[a.key] ?? 0))
        : test.dimensions;
      const bullets = dimensions.map((dimension) => {
        const value = scores[dimension.key] ?? 0;
        const band = bandFor(dimension, value);
        return `${dimension.label}${cognitive ? ` (${value}/100)` : ""} — ${band.label}: ${band.text}`;
      });
      if (cognitive) {
        const comparisons = leadingCognitiveComparisons(scores);
        if (comparisons.length) {
          bullets.push(
            "Theoretical type comparisons (illustrative heuristic, not type probabilities or a validated typing method):",
          );
          for (const candidate of comparisons) {
            bullets.push(
              `${candidate.type}: ${candidate.stack.map((key) => `${key} ${scores[key]}/100`).join(", ")}. Where it fits: ${candidate.strengths.join(" ") || "No leading preference reaches the higher band."} Where it differs: ${candidate.differences.join(" ") || "No large discrepancy flagged by this heuristic."}`,
            );
          }
        }
      }
      out.push({
        group: GROUPS.lenses,
        title: `${test.name} — Assessment Lens`,
        body:
          dossierLensNotices[test.slug] ??
          (test.disclaimer
            ? `This is a self-reported assessment result. ${test.disclaimer}`
            : "This is a self-reported assessment result and should be interpreted within its original framework."),
        bullets,
        premium: test.slug === "adhd-traits" || test.slug === "autism-quotient",
      });
    }
  }

  return out;
}

function crossSections(p: Profile): ReportSection[] {
  const m = matched(p);
  const kinds: RuleKind[] = [
    "convergence",
    "construct_overlap",
    "complementary",
    "tension",
    "unresolved",
    "contradiction",
    "amplifier",
    "hidden",
  ];
  const out: ReportSection[] = [];
  for (const k of kinds) {
    if (!m[k].length) continue;
    out.push({
      group: GROUPS.cross,
      title: KIND_TITLE[k],
      body: KIND_INTRO[k],
      bullets: m[k],
      premium: k !== "convergence",
    });
  }
  const connections = psychologicalReflection(p).connections;

  if (p.psychometricDomainCount >= 2 && connections.length) {
    out.push({
      group: GROUPS.cross,
      title: "Integrated Psychological Patterns",
      body: "Your completed assessments reveal relationships between emotional awareness, protective responses, motivation and everyday behavior.",
      bullets: dedupe(connections),
      premium: true,
    });
  }

  const psy5Bridge = psy5Reflection(p)?.bridge;
  if (psy5Bridge?.length) {
    out.push({
      group: GROUPS.cross,
      title: "PSY-5 — Construct Overlap & Facet Precision",
      body: "These inventories describe overlapping constructs at different levels of detail; their scores are not interchangeable.",
      bullets: psy5Bridge,
      premium: true,
    });
  }

  if (!out.length) {
    out.push({
      group: GROUPS.cross,
      title:
        p.psychometricDomainCount < 2
          ? "Insufficient cross-assessment data"
          : "Cross-Assessment Overview",
      body:
        p.psychometricDomainCount < 2
          ? "Complete at least two distinct psychological or perceptual assessments to explore relationships between your results."
          : `Your ${p.psychometricDomainCount} completed psychological and perceptual assessment domains provide sufficient coverage for comparison. No specific cross-assessment pattern meets the current interpretation criteria. Your individual findings remain available throughout this dossier.`,
    });
  }
  return out;
}

function evolutionaryReflection(p: Profile) {
  const e = p.person.evolutionary;
  const caution =
    "Evolutionary inventory scores are exploratory, with hypothetical reference parameters.";
  if (!e) return null;
  if (e.flagged)
    return {
      summary:
        "Evolutionary response-quality flags warrant caution; interpretive conclusions are withheld.",
      emotional: "",
      motivation: "",
      stress: "",
      career: "",
      growth: "",
      strengths: [],
      blind: [],
    };
  const high = (id: string) => (e.personality[id] ?? 0) >= 60;
  const leading = Object.entries(e.personality)
    .filter(([, v]) => Number.isFinite(v) && v >= 60)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
    .map(([id]) => id.replaceAll("_", " "));
  const axes = [
    ["pleasure_pain", "pleasure seeking", "pain avoidance"],
    ["active_passive", "active orientation", "passive orientation"],
    ["self_other", "self orientation", "other orientation"],
  ] as const;
  const contrasts = axes
    .filter(([id]) => Math.abs(e.polarities[id] ?? 0) >= 5)
    .map(([id, pos, neg]) => ((e.polarities[id] ?? 0) > 0 ? pos : neg));
  const recent = Object.entries(e.distress)
    .filter(([, v]) => v >= 60)
    .map(([id]) => id.replaceAll("_", " "));
  return {
    summary:
      (leading.length
        ? "The evolutionary inventory highlights relative endorsement of " +
          leading.join(", ") +
          " styles. "
        : "The evolutionary inventory adds an exploratory personality profile. ") + caution,
    emotional: high("volatile")
      ? "Explore whether emotional intensity changes with context and whether recovery strategies help."
      : high("reticent") || high("vigilant")
        ? "Apprehensive or guarded responses invite reflection on how perceived evaluation shapes emotional expression."
        : "The inventory does not establish emotional regulation ability.",
    motivation: contrasts.length
      ? "Relative motivational contrasts favor " +
        contrasts.join(", ") +
        ". These are exploratory comparisons, not validated classifications."
      : "Small motivational contrasts do not establish flexibility or a fixed orientation.",
    stress: recent.length
      ? "Relative recent distress indicators include " +
        recent.join(", ") +
        ". These refer to the two weeks before completion, not enduring traits or diagnoses."
      : "No recent distress scale reaches the exploratory higher band; this does not rule out distress.",
    career:
      high("aloof") || high("autonomous")
        ? "Explore whether independent work and control over interaction support concentration; this is not a vocational aptitude finding."
        : high("conscientious")
          ? "Explore whether clear expectations and structured tasks support work preferences."
          : "The inventory does not establish occupational aptitude.",
    growth:
      high("reticent") || high("vigilant")
        ? "Consider distinguishing realistic interpersonal risks from anticipated evaluation, using small voluntary experiments in safe contexts."
        : "Explore when preferred personality strategies are helpful and when alternatives might be useful.",
    strengths: [
      high("aloof") ? "Potential comfort with independent reflection" : "",
      high("vigilant") ? "Potential attention to interpersonal boundaries" : "",
      high("conscientious") ? "Potential preference for organization" : "",
      high("unconventional") ? "Potential openness to unusual perspectives" : "",
    ].filter(Boolean),
    blind: [
      high("reticent") ? "Anticipated evaluation may limit opportunities for connection" : "",
      high("vigilant")
        ? "Protective caution may make ambiguous interactions harder to interpret"
        : "",
      high("self_sacrificing")
        ? "Personal needs may receive less attention than others' needs"
        : "",
      high("volatile") ? "Intense reactions may benefit from deliberate recovery time" : "",
    ].filter(Boolean),
  };
}

function innerWorld(p: Profile): ReportSection[] {
  const n = p.bands.Neuroticism;
  const emotional = join([
    ...psychologicalReflection(p).emotional,
    evolutionaryReflection(p)?.emotional,
    n === "high"
      ? "The Big Five threat-system band is high. Emotion may arrive strongly and rumination may take longer to settle."
      : n === "low"
        ? "The Big Five threat-system band is low. Emotional intensity may feel more contained, while others' distress can sometimes be harder to register."
        : "",
    p.mbti
      ? isL(p, "F")
        ? "Your MBTI pattern may give emotional meaning a prominent role in interpretation."
        : "Your MBTI pattern may give reasoning or structure a prominent role before emotional interpretation."
      : "",
  ]);

  const motivation = join([
    ...psychologicalReflection(p).motivation,
    evolutionaryReflection(p)?.motivation,
    p.ennea
      ? `At a core motivational level, your primary drive is ${p.ennea.coreMotivation.trim().replace(/^To\b/, "to")} Underneath it sits the fear of ${p.ennea.coreFear.toLowerCase().replace(/\.$/, "")}.`
      : "",
    p.mbti ? p.mbti.core : "",
  ]);

  const stress = join([
    ...psychologicalReflection(p).stress,
    evolutionaryReflection(p)?.stress,
    p.mbti ? p.mbti.stress : "",
    p.ennea ? p.ennea.stress : "",
  ]);

  return [
    {
      group: GROUPS.inner,
      title: "Emotional Processing",
      body:
        emotional || "No completed assessments yet describe emotional processing in enough detail.",
    },
    {
      group: GROUPS.inner,
      title: "Internal Motivation",
      body:
        motivation ||
        "Add an Enneagram or MBTI assessment to support a motivational interpretation.",
    },
    {
      group: GROUPS.inner,
      title: "Stress Response",
      body:
        stress ||
        "Add assessments that describe stress or relational patterns to support this section.",
      premium: true,
    },
  ];
}

function relationships(p: Profile): ReportSection[] {
  const a = p.attachment;
  return [
    {
      group: GROUPS.rel,
      title: "Communication Style",
      body: join([
        p.mbti ? p.mbti.communication : "",
        a ? a.communication : "",
        isBand(p, "Agreeableness", "low")
          ? "Low Big Five Agreeableness may make delivery direct; this is a possibility rather than a fixed communication style."
          : "",
      ]),
    },
    {
      group: GROUPS.rel,
      title: "Conflict Style",
      body: join([
        a ? a.conflict : "",
        isBand(p, "Agreeableness", "low")
          ? "Low Big Five Agreeableness may make delivery direct; this is a possibility rather than a fixed communication style."
          : "",
      ]),
      premium: true,
    },
    {
      group: GROUPS.rel,
      title: "Intimacy Style",
      body: join([a ? a.intimacy : "", p.ennea ? p.ennea.interpersonal : ""]),
      premium: true,
    },
  ].filter((s) => s.body.length > 0);
}

function polishTraitBullet(value: string): string {
  const text = value.trim().replace(/[.!?]+$/, "");
  return text.charAt(0).toUpperCase() + text.slice(1);
}

function strengthsAndBlind(p: Profile): ReportSection[] {
  const strengths: string[] = [
    ...psychologicalReflection(p).strengths,
    ...(evolutionaryReflection(p)?.strengths ?? []),
  ];
  const blind: string[] = [
    ...psychologicalReflection(p).blind,
    ...(evolutionaryReflection(p)?.blind ?? []),
  ];
  if (p.mbti) {
    strengths.push(...p.mbti.strengths);
    blind.push(...p.mbti.blindSpots);
  }
  if (p.ennea) {
    strengths.push(...p.ennea.strengths);
    blind.push(...p.ennea.blindSpots);
  }
  if (p.attachment) strengths.push(...p.attachment.strengths);
  if (p.bigFive) {
    for (const t of BIG_FIVE) {
      const e = bigFiveEntry(t, p.bigFive[t] ?? 50);
      strengths.push(...e.strengths.slice(0, 1));
      blind.push(...e.difficulties.slice(0, 1));
    }
  }

  if (!strengths.length && !blind.length) {
    return [
      {
        group: GROUPS.strengths,
        title: "Strengths & Blind Spots",
        body: "Complete a personality or attachment assessment to explore possible strengths and blind spots. A birth chart alone is not evidence of psychological traits.",
      },
    ];
  }

  return [
    {
      group: GROUPS.strengths,
      title: "Possible Strengths",
      body: "Your assessment results highlight the following capacities and personal resources.",
      bullets: dedupe(strengths.map(polishTraitBullet)).slice(0, 10),
    },
    {
      group: GROUPS.strengths,
      title: "Possible Blind Spots",
      body: "These patterns identify areas where your habitual responses can create additional difficulty.",
      bullets: dedupe(blind.map(polishTraitBullet)).slice(0, 10),
      premium: true,
    },
  ];
}

function careerAndGrowth(p: Profile): ReportSection[] {
  const career = join([
    ...psychologicalReflection(p).career,
    evolutionaryReflection(p)?.career,
    p.mbti ? p.mbti.work : "",
    isBand(p, "Conscientiousness", "high")
      ? "High Big Five Conscientiousness may support roles that require follow-through and reliable scope management."
      : "",
    isBand(p, "Openness", "high")
      ? "High Big Five Openness may make novelty, ideas or experimentation valuable in work."
      : "",
  ]);
  const growth = join([
    ...psychologicalReflection(p).growth,
    evolutionaryReflection(p)?.growth,
    p.attachment ? `Relationally: ${lowerFirst(p.attachment.growth)}` : "",
    p.ennea
      ? `Motivationally: the Type ${p.ennea.type} growth question is to notice ${p.ennea.coreFear.toLowerCase().replace(/\.$/, "")} without letting that fear determine every choice.`
      : "",
  ]);
  return [
    {
      group: GROUPS.career,
      title: "Career & Work Style",
      body: career || "Add relevant assessments to support this section.",
      premium: true,
    },
    {
      group: GROUPS.career,
      title: "Growth Areas",
      body: growth || "Add more assessment data to support growth observations.",
      premium: true,
    },
  ];
}

function finalDossier(p: Profile): ReportSection {
  return {
    group: GROUPS.final,
    title: "The Integrated Read",
    body: integratedRead(p),
  };
}

const relationalThemes = {
  hypervigilant: "monitoring a possible loss of connection",
  autonomous: "protecting independence and personal boundaries",
  caretaking: "taking responsibility for restoring relational harmony",
  grounded: "clarifying needs through reciprocal participation",
} as const;

function choiceTakeaway(count: number, total: number, theme: string): string {
  if (!count) return `None of your selections emphasized ${theme}.`;
  if (count === total) return `All of your selections emphasized ${theme}.`;
  if (count > total / 2) return `Most of your selections emphasized ${theme}.`;
  if (count >= total / 4) return `A recurring theme in your selections was ${theme}.`;
  return `A smaller share of your selections emphasized ${theme}.`;
}

function relationalScoreTakeaway(key: keyof typeof relationalThemes, count: number): string {
  return choiceTakeaway(count, 16, relationalThemes[key]);
}

const symbolicThemes = {
  architect: "restoring agency through structure and clear boundaries",
  seeker: "finding orientation through meaning and insight",
  sentinel: "protecting meaningful bonds and continuity",
  wayfarer: "preserving freedom through adaptation and renewal",
} as const;

function symbolicScoreTakeaway(key: keyof typeof symbolicThemes, count: number): string {
  return choiceTakeaway(count, 12, symbolicThemes[key]);
}

function executiveSummary(p: Profile): string {
  const m = matched(p);
  const results = p.assessmentResults ?? {};
  const experiential = experientialReflection(p);
  const reflection = psychologicalReflection(p);
  const high = (value: number | undefined) => typeof value === "number" && value >= 66;
  const low = (value: number | undefined) => typeof value === "number" && value <= 35;
  const alex = results["alexithymia"];
  const compassion = results["self-compassion"];
  const schemas = results["maladaptive-schemas"];
  const social = results["social-anxiety-traits"];
  const flexibility = results["psychological-flexibility"];
  // Executive themes are independent of the detailed pairwise findings. Do
  // not paste psychologicalReflection().connections into the summary.
  return join([
    low(alex?.["identifying"]) && high(compassion?.["overidentification"])
      ? "A central distinction in your profile is between insight and regulation: understanding a feeling may come more readily than maintaining perspective when it becomes intense."
      : high(alex?.["identifying"])
        ? "Making sense of your own emotional experience may require deliberate attention, particularly before choosing how to respond."
        : "",
    high(schemas?.["inhibition"]) || high(social?.["avoidance"])
      ? "Self-protection may influence how much of your private experience becomes visible or how readily you engage with others."
      : "",
    experiential.dissociation?.takeaways.synthesis,
    experiential.codependency?.takeaways.synthesis,
    schemaModesExecutiveRead(p),
    low(results["resilience"]?.["resilience"]) && high(compassion?.["judgment"])
      ? "The way you evaluate yourself after setbacks may matter as much as the time and space available for recovery."
      : "",
    high(flexibility?.["values"])
      ? high(flexibility?.["action"])
        ? "Your reported values and follow-through suggest a foundation for intentional action."
        : "A meaningful direction appears important to you; the practical question is how consistently it can guide choices under everyday pressure."
      : "",
    ...reflection.cognitive.slice(0, 1),
    ...(!high(flexibility?.["values"]) ? reflection.motivation.slice(0, 1) : []),
    // Preserve the established paid-inventory summaries and validity boundaries.
    evolutionaryReflection(p)?.summary,
    psy5Reflection(p)?.synthesis,
    p.mbti && p.ennea
      ? `Your reported preferences (${p.mbti.type}) and Enneagram Type ${p.ennea.type}${p.wing ? `w${p.wing}` : ""} offer complementary perspectives on how you approach experience and what you find motivating.`
      : p.mbti
        ? `Your reported ${p.mbti.type} preferences offer a starting point for understanding how you approach information and decisions.`
        : p.ennea
          ? `Your Enneagram Type ${p.ennea.type}${p.wing ? `w${p.wing}` : ""} offers a motivational perspective on what matters to you.`
          : "",
    p.attachment ? `A relational pattern to consider is ${p.attachment.style.toLowerCase()}.` : "",
    p.bigFive ? bigFiveHeadline(p) : "",
    p.chart
      ? `The natal chart may be read symbolically as ${p.chart.sun} Sun, ${p.chart.moon} Moon, and ${p.chart.rising} Rising.`
      : "",
    m.convergence.length ||
    m.construct_overlap.length ||
    m.complementary.length ||
    m.tension.length ||
    m.unresolved.length ||
    m.contradiction.length
      ? "The detailed cross-assessment findings explore where preferences reinforce one another and where different contexts may reveal tension, without treating overlapping self-reports as independent confirmation."
      : "",
  ]);
}

function bigFiveHeadline(p: Profile): string {
  const bands = BIG_FIVE.map((t) => ({ t, band: p.bands[t] ?? "moderate" })).filter((x) => x.band);
  const hi = bands.filter((x) => x.band === "high")[0];
  const lo = bands.filter((x) => x.band === "low")[0];
  if (!hi && !lo) return "The available Big Five traits are largely in moderate bands.";
  return join([hi ? `${hi.t} is in the high band.` : "", lo ? `${lo.t} is in the low band.` : ""]);
}

const lowerFirst = (s: string) => (s ? s.charAt(0).toLowerCase() + s.slice(1) : s);
const dedupe = (a: string[]) => {
  const normalized = a.map((value) => {
    const cleaned = value.trim();
    if (
      /^(depth|depth of insight|analytical depth|emotional depth|high capacity for insight)$/i.test(
        cleaned,
      )
    )
      return "Insight and reflective depth";
    if (/^(listening|considered speech|pattern-reading of people)$/i.test(cleaned))
      return "Attuned listening and insight";
    if (/^(perfectionism|rigidity when plans change|difficulty resting)$/i.test(cleaned))
      return "Structure may become rigid under pressure";
    if (/^(rumination|reactivity to ambiguity|physical stress load)$/i.test(cleaned))
      return "Uncertainty may increase stress";
    return cleaned;
  });
  return Array.from(new Set(normalized));
};

export function generateCrossSection(profile: Profile): ReportSection[] {
  return crossSections(profile);
}

export function generateDossier(profile: Profile): Report {
  return {
    headline: headlineFor(profile),
    executiveSummary:
      executiveSummary(profile) || "Complete at least one assessment to generate your dossier.",
    dominantTraits: dominantTraits(profile),
    sections: [
      ...lensSections(profile),
      ...crossSections(profile),
      ...innerWorld(profile),
      ...relationships(profile),
      ...strengthsAndBlind(profile),
      ...careerAndGrowth(profile),
      finalDossier(profile),
    ].filter((s) => s.body || (s.bullets && s.bullets.length)),
    generatedAt: new Date().toISOString(),
    engine: "deterministic",
  };
}

export function dossierFor(person: PersonInput, chart?: NatalChart | undefined): Report {
  return generateDossier(buildProfile(person, chart));
}
