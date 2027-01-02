import type { Profile } from "./profile";
import { GROUPS, type ReportSection } from "./report";
import {
  MACHIAVELLIAN_STRATEGY_SLUG,
  STRATEGY_DISCLAIMER,
  machiavellianStrategyFromScores,
  strategySummary,
} from "./tests/machiavellian-strategy";
import { narcissisticDynamicsFromScores } from "./tests/narcissistic-dynamics";
import { psychopathyTraitsFromScores } from "./tests/psychopathy-traits";
import { validAgencyScores } from "./tests/locus-of-control-agency";

function companionContext(results: NonNullable<Profile["assessmentResults"]>) {
  const parts: string[] = [];
  const dark = results["dark-triad"];
  if (
    dark &&
    ["machiavellianism", "narcissism", "psychopathy"].every(
      (key) =>
        typeof dark[key] === "number" &&
        Number.isFinite(dark[key]) &&
        dark[key]! >= 0 &&
        dark[key]! <= 100,
    )
  ) {
    parts.push(
      dark["machiavellianism"]! >= 66
        ? "the higher Dark Triad Machiavellianism endorsement adds context for instrumental thinking"
        : "Dark Triad provides a broader comparison of related traits",
    );
  }
  try {
    if (results["narcissistic-dynamics"]) {
      const narcissistic = narcissisticDynamicsFromScores(results["narcissistic-dynamics"]);
      parts.push(
        narcissistic.subtypes.some((entry) => entry.mean >= 3.25)
          ? "Narcissistic Dynamics adds context about recognition and self-esteem regulation"
          : "Narcissistic Dynamics separates self-esteem regulation from social strategy",
      );
    }
  } catch {
    /* Ignore incompatible snapshots. */
  }
  try {
    if (results["psychopathy-traits"]) {
      const psychopathy = psychopathyTraitsFromScores(results["psychopathy-traits"]);
      parts.push(
        psychopathy.secondary.percentage > psychopathy.primary.percentage
          ? "Psychopathy Traits contrasts reactive tendencies with deliberate planning"
          : "Psychopathy Traits distinguishes affective-interpersonal tendencies from composure alone",
      );
    }
  } catch {
    /* Ignore incompatible snapshots. */
  }
  return parts;
}

export function machiavellianStrategyLens(
  scores: Record<string, number>,
  results: NonNullable<Profile["assessmentResults"]> = {},
): ReportSection {
  const profile = machiavellianStrategyFromScores(scores);
  const companions = companionContext(results);
  return {
    group: GROUPS.lenses,
    title: "Machiavellian Strategy & Social Chess — Assessment Lens",
    body:
      strategySummary(profile) +
      (companions.length
        ? ` Read alongside the other Dark Traits lenses, ${companions.join("; ")} without establishing motive or conduct.`
        : ""),
    bullets: profile.ranked.map(
      (entry) =>
        `${entry.label}: ${entry.mean.toFixed(2)}/5.00 (${entry.percentage.toFixed(0)}%). ${entry.band.text}`,
    ),
    footer: STRATEGY_DISCLAIMER,
  };
}

export function machiavellianStrategyIntegratedRead(p: Profile): string | undefined {
  const results = p.assessmentResults ?? {};
  const scores = results[MACHIAVELLIAN_STRATEGY_SLUG];
  if (!scores) return;
  try {
    const profile = machiavellianStrategyFromScores(scores);
    const companions = companionContext(results);
    const agency = results["locus-of-control-agency"];
    const hasAgency = agency && validAgencyScores(agency);
    if (!companions.length && !hasAgency) return;
    const orientation =
      profile.primary[0]!.band.label === "Lower"
        ? "relatively little endorsement of strategic tendencies"
        : `a relative emphasis on ${profile.primaryLabel}`;
    const readings = [
      `Machiavellian Strategy & Social Chess adds ${orientation}; its scores describe reported approaches to social decisions rather than proof of exploitation.`,
      companions.length
        ? "Compare this strategic orientation with broader Dark Traits, distinguishing intentional foresight, self-esteem concerns and reactive behavior rather than treating overlapping scores as equivalent."
        : "",
      hasAgency
        ? "Locus of Control / Agency offers a separate perspective on perceived personal influence; expecting control over outcomes differs from trying to control other people, and agency can coexist with cooperative decision-making."
        : "",
    ];
    return readings.filter(Boolean).join(" ");
  } catch {
    return undefined;
  }
}
