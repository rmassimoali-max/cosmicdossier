export const domains = {
  NEGE: {
    "Affective Lability": 6,
    Anger: 6,
    Anxiousness: 7,
    Depressiveness: 6,
    "Health Anxiety": 7,
    Mistrust: 6,
    "Relationship Insecurity": 7,
    "Self Harm": 7,
    Submissiveness: 6,
  },
  INTR: {
    Anhedonia: 6,
    "Emotional Detachment": 7,
    "Romantic Disinterest": 6,
    "Social Withdrawal": 6,
  },
  AGGR: {
    Callousness: 7,
    Domineering: 6,
    Exhibitionism: 6,
    Grandiosity: 7,
    "Hostile Aggression": 8,
    Manipulativeness: 6,
    Rudeness: 7,
  },
  DISC: {
    Irresponsibility: 7,
    "Non-Perseverance": 6,
    "Non-Planfulness": 6,
    "Norm Violation": 7,
    "Risk Taking": 5,
    Perfectionism: 6,
    Rigidity: 10,
    Workaholism: 6,
  },
  PSYC: {
    "Cognitive Problems": 8,
    "Fantasy Proneness": 6,
    Peculiarity: 5,
    "Unusual Beliefs": 7,
    "Unusual Experiences": 7,
  },
} as const;
export type Domain = keyof typeof domains;
export type Item = { id: string; scale: string; key: "+" | "-" } | { id: string; validity: true };
export type Pair = { a: string; b: string; reverseA: boolean; reverseB: boolean };
export type Responses = Record<string, number>;
const inverse = new Set(["Perfectionism", "Rigidity", "Workaholism"]);
const mean = (values: number[]) => values.reduce((a, b) => a + b, 0) / values.length;
export const percentage = (value: number) => ((value - 1) / 4) * 100;
export const displayTier = (value: number) =>
  value < 2 ? "Low" : value < 3 ? "Average" : value < 4 ? "Elevated" : "High";
export const exampleTier = (value: number) =>
  Math.round(value * 100) <= 233 ? "low" : Math.round(value * 100) <= 366 ? "moderate" : "high";

export function scoreAssessment(
  items: readonly Item[],
  pairs: readonly Pair[],
  responses: Responses,
  startedAt: number,
  submittedAt: number,
) {
  const ids = new Set(items.map((item) => item.id));
  if (
    items.length !== 220 ||
    ids.size !== 220 ||
    Object.keys(responses).length !== 220 ||
    items.some(
      (item) =>
        !Object.prototype.hasOwnProperty.call(responses, item.id) ||
        !Number.isInteger(responses[item.id]!) ||
        responses[item.id]! < 1 ||
        responses[item.id]! > 5,
    )
  ) {
    throw new Error("All 220 responses are required.");
  }
  if (
    !Number.isSafeInteger(startedAt) ||
    !Number.isSafeInteger(submittedAt) ||
    startedAt <= 0 ||
    submittedAt < startedAt
  )
    throw new Error("Invalid assessment timestamps.");
  const checks = items.filter((item) => "validity" in item);
  const traits = items.filter((item): item is Extract<Item, { scale: string }> => "scale" in item);
  if (checks.length !== 4 || traits.length !== 216 || pairs.length !== 8)
    throw new Error("Invalid assessment configuration.");
  const scales = Object.entries(domains).flatMap(([domain, definitions]) =>
    Object.entries(definitions).map(([name, count]) => {
      const members = traits.filter((item) => item.scale === name);
      if (members.length !== count || members.some((item) => item.key !== "+" && item.key !== "-"))
        throw new Error("Invalid scale configuration: " + name);
      const rawSum = members.reduce(
        (sum, item) => sum + (item.key === "-" ? 6 - responses[item.id]! : responses[item.id]!),
        0,
      );
      const value = rawSum / count;
      return {
        name,
        domain: domain as Domain,
        itemCount: count,
        rawSum,
        mean: value,
        percentage: percentage(value),
        displayTier: displayTier(value),
        exampleTier: exampleTier(value),
      };
    }),
  );
  const domainScores = (Object.keys(domains) as Domain[]).map((domain) => {
    const value = mean(
      scales
        .filter((scale) => scale.domain === domain)
        .map((scale) =>
          domain === "DISC" && inverse.has(scale.name) ? 6 - scale.mean : scale.mean,
        ),
    );
    return { domain, mean: value, percentage: percentage(value), displayTier: displayTier(value) };
  });
  const infrequency = checks.filter((item) => responses[item.id]! >= 4).length;
  const traitIds = new Set(traits.map((item) => item.id));
  const pairIds = new Set<string>();
  const discrepancies = pairs.map((pair) => {
    const key = [pair.a, pair.b].sort().join(":");
    if (pair.a === pair.b || !traitIds.has(pair.a) || !traitIds.has(pair.b) || pairIds.has(key))
      throw new Error("Invalid consistency pair.");
    pairIds.add(key);
    return Math.abs(
      (pair.reverseA ? 6 - responses[pair.a]! : responses[pair.a]!) -
        (pair.reverseB ? 6 - responses[pair.b]! : responses[pair.b]!),
    );
  });
  const vrin = mean(discrepancies);
  let longest = 0,
    run = 0,
    previous = 0;
  for (const item of items) {
    const value = responses[item.id]!;
    run = value === previous ? run + 1 : 1;
    longest = Math.max(longest, run);
    previous = value;
  }
  const seconds = (submittedAt - startedAt) / 1000;
  const metrics = [
    { id: "V1", name: "Infrequency", value: infrequency, threshold: 2, flagged: infrequency >= 2 },
    {
      id: "V2",
      name: "Paired Response Consistency",
      value: vrin,
      threshold: 2,
      flagged: vrin >= 2,
    },
    {
      id: "V3",
      name: "Longest Identical Response Run",
      value: longest,
      threshold: 15,
      flagged: longest >= 15,
    },
    {
      id: "V4",
      name: "Completion Time (seconds)",
      value: seconds,
      threshold: 480,
      flagged: seconds < 480,
    },
  ];
  return {
    scales,
    domains: domainScores,
    validity: {
      status: metrics.some((metric) => metric.flagged)
        ? "Flagged for Review"
        : "Valid / Consistent",
      metrics,
      discrepancies,
    },
  };
}
