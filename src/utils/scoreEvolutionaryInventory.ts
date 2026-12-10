import {
  EVOLUTIONARY_INVENTORY_ITEMS,
  SCALE_DEFINITIONS,
  INVENTORY_VERSION,
  type PersonalityScaleId,
  type DistressScaleId,
} from "../data/evolutionaryInventory120";

export type Responses = Record<string, number>;
export type ScoredScaleId = PersonalityScaleId | DistressScaleId;
export type Band = "Low" | "Normative" | "Elevated Style" | "Prominent Pattern";
export interface ScaleScore {
  id: ScoredScaleId;
  raw: number;
  t: number;
  band: Band;
}
export const referenceNotice =
  "Scores use hypothetical reference parameters, not empirical norms. Bands and response-quality flags are exploratory, not diagnostic.";
export function keyedResponse(raw: number, reverse: boolean): number {
  if (!Number.isInteger(raw) || raw < 1 || raw > 5) throw new Error("Invalid response.");
  return reverse ? 6 - raw : raw;
}
export function referenceT(raw: number, mean: number, sd: number): number {
  if (![raw, mean, sd].every(Number.isFinite) || sd <= 0)
    throw new Error("Invalid reference parameters.");
  return Math.max(20, Math.min(85, 50 + (10 * (raw - mean)) / sd));
}
export function interpretBand(t: number): Band {
  return t < 45 ? "Low" : t < 60 ? "Normative" : t < 70 ? "Elevated Style" : "Prominent Pattern";
}
export const polarityDefinitions = {
  pleasure_pain: {
    label: "Pleasure vs. Pain Orientation",
    positive: ["ebullient", "self_assured", "expressive"],
    negative: ["pessimistic", "reticent", "self_sacrificing"],
    positiveLabel: "Pleasure orientation",
    negativeLabel: "Pain orientation",
  },
  active_passive: {
    label: "Active vs. Passive Agency",
    positive: ["autonomous", "dominant", "volatile", "reticent"],
    negative: ["aloof", "pessimistic", "conscientious", "self_sacrificing"],
    positiveLabel: "Active agency",
    negativeLabel: "Passive agency",
  },
  self_other: {
    label: "Self vs. Other Focus",
    positive: ["self_assured", "autonomous"],
    negative: ["accommodating", "self_sacrificing"],
    positiveLabel: "Self focus",
    negativeLabel: "Other focus",
  },
} as const;
export type PolarityId = keyof typeof polarityDefinitions;
export interface PolarityScore {
  id: PolarityId;
  positiveMean: number;
  negativeMean: number;
  difference: number;
}
export function scoreEvolutionaryInventory(responses: Responses) {
  const known = new Set(EVOLUTIONARY_INVENTORY_ITEMS.map((item) => item.id));
  if (
    Object.keys(responses).length !== known.size ||
    Object.keys(responses).some((id) => !known.has(id))
  )
    throw new Error("Expected exactly 120 known responses.");
  const keyed = new Map<string, number>();
  for (const item of EVOLUTIONARY_INVENTORY_ITEMS) {
    if (!Object.prototype.hasOwnProperty.call(responses, item.id))
      throw new Error("Missing response.");
    keyed.set(item.id, keyedResponse(responses[item.id]!, item.reverse));
  }
  const get = (id: string) => {
    const value = keyed.get(id);
    if (value === undefined) throw new Error("Unknown item.");
    return value;
  };
  const scores: ScaleScore[] = [];
  for (const def of Object.values(SCALE_DEFINITIONS)) {
    if (def.section === "validity") continue;
    if (def.normMean === null || def.normSd === null)
      throw new Error("Missing reference parameters.");
    const raw = EVOLUTIONARY_INVENTORY_ITEMS.filter((item) => item.scale === def.id).reduce(
      (sum, item) => sum + get(item.id),
      0,
    );
    const t = referenceT(raw, def.normMean, def.normSd);
    scores.push({ id: def.id as ScoredScaleId, raw, t, band: interpretBand(t) });
  }
  const personality = scores.filter((s) => SCALE_DEFINITIONS[s.id].section === "personality");
  const distress = scores.filter((s) => SCALE_DEFINITIONS[s.id].section === "distress");
  const mean = (ids: readonly PersonalityScaleId[]) =>
    ids.reduce((sum, id) => {
      const score = personality.find((s) => s.id === id);
      if (!score) throw new Error("Missing personality scale.");
      return sum + score.t;
    }, 0) / ids.length;
  const polarities: PolarityScore[] = (Object.keys(polarityDefinitions) as PolarityId[]).map(
    (id) => {
      const def = polarityDefinitions[id];
      const positiveMean = mean(def.positive);
      const negativeMean = mean(def.negative);
      return { id, positiveMean, negativeMean, difference: positiveMean - negativeMean };
    },
  );
  const inconsistency = EVOLUTIONARY_INVENTORY_ITEMS.filter(
    (item) => item.scale === "inconsistency",
  ).reduce((sum, item) => {
    if (!item.pairWith) throw new Error("Missing inconsistency anchor.");
    return sum + Math.abs(get(item.id) - get(item.pairWith));
  }, 0);
  const impression = EVOLUTIONARY_INVENTORY_ITEMS.filter(
    (item) => item.scale === "impression_mgmt",
  ).reduce((sum, item) => sum + get(item.id), 0);
  const infrequency = EVOLUTIONARY_INVENTORY_ITEMS.filter(
    (item) => item.scale === "infrequency" && get(item.id) >= 4,
  ).length;
  const flags = {
    inconsistent: inconsistency >= 10,
    high_impression_bias: impression >= 34,
    invalid_infrequency: infrequency >= 2,
  };
  const status =
    flags.invalid_infrequency || flags.inconsistent
      ? "Interpret with substantial caution"
      : flags.high_impression_bias
        ? "Interpret with caution"
        : "No response-quality flags triggered";
  const max = Math.max(...personality.map((s) => s.t));
  const primaryStyles = personality.filter((s) => s.t === max).map((s) => s.id);
  return {
    version: INVENTORY_VERSION,
    referenceNotice,
    personality,
    distress,
    polarities,
    primaryStyles,
    validity: { inconsistency, impression, infrequency, flags, status },
    showSupport: distress.some(
      (s) => (s.id === "depression" || s.id === "trauma_stress") && s.t >= 65,
    ),
  };
}
export type EvolutionaryResult = ReturnType<typeof scoreEvolutionaryInventory>;
