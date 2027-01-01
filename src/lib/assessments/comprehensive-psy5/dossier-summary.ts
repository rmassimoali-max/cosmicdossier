import { domains, type Domain, type scoreAssessment } from "./scoringEngine";
import { scalesData } from "./scalesData";

type Result = ReturnType<typeof scoreAssessment>;

export const PSY5_TITLE = "PSY-5 Dimensional Profile (216-Item Comprehensive Inventory)";
export const PSY5_CAPTION =
  "Self-reported trait domain profile across 33 facets; descriptive educational reflection, not a clinical diagnosis.";

export const PSY5_DOMAIN_LABELS: Record<Domain, string> = {
  NEGE: "Negative Emotionality / Neuroticism",
  INTR: "Detachment / Introversion",
  AGGR: "Antagonism / Aggressiveness",
  DISC: "Disinhibition / Constraint",
  PSYC: "Psychoticism",
};

type DomainScore = Pick<Result["domains"][number], "domain" | "percentage" | "displayTier">;
type FacetScore = Pick<Result["scales"][number], "name" | "domain" | "percentage" | "displayTier">;
export type Psy5Summary = {
  domains: DomainScore[];
  facets: FacetScore[];
  flaggedChecks: string[];
};

/** Project the persisted server-scored result; never return raw responses or paired discrepancies. */
export function summarizePsy5Result(result: Result): Psy5Summary {
  const isPercentage = (value: number) => Number.isFinite(value) && value >= 0 && value <= 100;
  const domainScores = (Object.keys(domains) as Domain[]).map((domain) => {
    const score = result.domains.find((entry) => entry.domain === domain);
    if (!score || !isPercentage(score.percentage)) throw new Error("Invalid PSY-5 domain result.");
    return { domain, percentage: score.percentage, displayTier: score.displayTier };
  });
  const facets = result.scales
    .filter((score) => Object.hasOwn(scalesData, score.name) && isPercentage(score.percentage))
    .sort((a, b) => b.percentage - a.percentage)
    .filter((score) => score.displayTier === "Elevated" || score.displayTier === "High")
    .slice(0, 4)
    .map(({ name, domain, percentage, displayTier }) => ({
      name,
      domain,
      percentage,
      displayTier,
    }));
  const flaggedChecks = result.validity.metrics
    .filter((check) => check.flagged)
    .map((check) => check.name);
  if (result.validity.status !== "Valid / Consistent" && !flaggedChecks.length)
    flaggedChecks.push("Response validity");
  return { domains: domainScores, facets, flaggedChecks };
}

export function psy5ScoreLabel(score: DomainScore | FacetScore) {
  return `${score.percentage.toFixed(1)}% · ${score.displayTier}`;
}

export function psy5FacetDescription(score: FacetScore) {
  const definition = scalesData[score.name as keyof typeof scalesData];
  return `Responses emphasize ${definition.construct.charAt(0).toLowerCase() + definition.construct.slice(1)}.`;
}

export function psy5ValidityNote(summary: Psy5Summary) {
  return summary.flaggedChecks.length
    ? `Response-quality flags: ${summary.flaggedChecks.join(", ")}. Interpretive synthesis is withheld; scores are descriptive only.`
    : "Response checks passed, including Infrequency and paired consistency (VRIN); this does not establish clinical validity.";
}
