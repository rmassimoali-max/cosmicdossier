import type { Profile } from "./profile";
import { isBand } from "./profile";
import { dimensionalPersonalityProfile } from "./tests/dimensional-personality-style";
import { PSY5_DOMAIN_LABELS } from "./assessments/comprehensive-psy5/dossier-summary";
import type { Domain } from "./assessments/comprehensive-psy5/scoringEngine";
import { scalesData } from "./assessments/comprehensive-psy5/scalesData";

const themes: Record<Domain, string> = {
  NEGE: "emotional sensitivity and the experience of distress",
  INTR: "social engagement and the degree of emotional closeness",
  AGGR: "interpersonal priorities, assertion and reciprocity",
  DISC: "impulse regulation and consistent follow-through",
  PSYC: "unconventional beliefs, thinking and subjective experiences",
};

const dpsKeys = {
  NEGE: "negativeAffectivity",
  INTR: "detachment",
  AGGR: "antagonism",
  DISC: "disinhibition",
  PSYC: "psychoticism",
} as const;

const bigFiveMatches = {
  NEGE: ["Neuroticism", "high"],
  INTR: ["Extraversion", "low"],
  AGGR: ["Agreeableness", "low"],
  DISC: ["Conscientiousness", "low"],
} as const;

export function psy5Reflection(p: Profile) {
  const summary = p.person.psy5;
  if (!summary) return undefined;
  if (summary.flaggedChecks.length) {
    return {
      synthesis:
        "PSY-5 adds a descriptive domain profile, but response-quality flags preclude cross-assessment interpretation.",
      integrated:
        "Keep the PSY-5 scores separate from conclusions drawn from the other inventories until the flagged response checks are reviewed.",
      bridge: [],
    };
  }

  const sorted = [...summary.domains].sort((a, b) => b.percentage - a.percentage);
  const elevated = sorted.filter(
    (score) => score.displayTier === "High" || score.displayTier === "Elevated",
  );
  const leaders = elevated.slice(0, 2);
  const leadingNames = leaders.map((score) => PSY5_DOMAIN_LABELS[score.domain]).join(" and ");
  const synthesis = leaders.length
    ? `The PSY-5 profile places its strongest elevated domain scores in ${leadingNames}, bringing ${leaders.map((score) => themes[score.domain]).join("; and ")} into the broader personality architecture.`
    : "The PSY-5 domain profile presents no Elevated or High domain scores; individual facets supply finer context without implying a broad domain elevation.";

  let dimensional: ReturnType<typeof dimensionalPersonalityProfile> | undefined;
  const dps = p.assessmentResults?.["dimensional-personality-style"];
  if (dps) {
    try {
      dimensional = dimensionalPersonalityProfile(dps);
    } catch {
      // Incomplete or corrupt legacy scores are not evidence of convergence.
    }
  }

  const bridge: string[] = [];
  for (const score of elevated) {
    const domain = score.domain;
    const dpsDomain = dimensional?.domains.find((entry) => entry.key === dpsKeys[domain]);
    const match = domain === "PSYC" ? undefined : bigFiveMatches[domain];
    const comparisons: string[] = [];
    if (dpsDomain && dpsDomain.mean >= 1.5)
      comparisons.push(`elevated ${dpsDomain.label} on Dimensional Personality Style`);
    if (match && isBand(p, match[0], match[1]))
      comparisons.push(`${match[1]} Big Five ${match[0]}`);
    if (comparisons.length)
      bridge.push(
        `${score.displayTier} PSY-5 ${PSY5_DOMAIN_LABELS[domain]} aligns with ${comparisons.join(" and ")} around ${themes[domain]}; this is construct overlap, not independent confirmation.`,
      );
  }

  const hasComparison = Boolean(dimensional || Object.keys(p.bands).length);
  const precision =
    summary.facets.find((facet) => dimensional || facet.domain !== "PSYC") ?? summary.facets[0];
  if (hasComparison) {
    if (!bridge.length)
      bridge.push(
        "The completed broad measures do not show a matching elevated-domain pattern under these comparison rules.",
      );
    bridge.push(
      precision
        ? `The ${precision.name} facet separates ${scalesData[precision.name as keyof typeof scalesData].construct.toLowerCase()} from the broader domain estimates in ${dimensional ? "the 25-item Dimensional Personality Style profile" : "the Big Five profile"}.`
        : "The 33 PSY-5 facets separate specific reported tendencies within broad domains even when no individual facet is elevated.",
    );
    if (!dimensional && precision?.domain === "PSYC")
      bridge.push(
        "Big Five Openness and PSY-5 Psychoticism are distinct constructs, not interchangeable scores.",
      );
  }

  const topFacet = summary.facets[0];
  const integrated = topFacet
    ? `Within PSY-5, ${leaders.length ? leadingNames : "the domain scores"} provide the broad context; ${topFacet.name} is the strongest elevated facet, locating a more specific self-reported tendency within that architecture.`
    : leaders.length
      ? `Read ${leadingNames} as a broad self-report dimension rather than a fixed identity; the domain scores and individual facets describe different levels of detail.`
      : "Read the PSY-5 alongside the other results as a dimensional description, not as evidence of a clinical condition.";

  return { synthesis, integrated, bridge };
}
