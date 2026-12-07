// Conventional type dynamics are a theoretical comparison, not a scoring key.
const stacks: Record<string, readonly string[]> = {
  INFJ: ["Ni", "Fe", "Ti", "Se"],
  INTJ: ["Ni", "Te", "Fi", "Se"],
  INFP: ["Fi", "Ne", "Si", "Te"],
  INTP: ["Ti", "Ne", "Si", "Fe"],
  ISFJ: ["Si", "Fe", "Ti", "Ne"],
  ISTJ: ["Si", "Te", "Fi", "Ne"],
  ISFP: ["Fi", "Se", "Ni", "Te"],
  ISTP: ["Ti", "Se", "Ni", "Fe"],
  ENFJ: ["Fe", "Ni", "Se", "Ti"],
  ENTJ: ["Te", "Ni", "Se", "Fi"],
  ENFP: ["Ne", "Fi", "Te", "Si"],
  ENTP: ["Ne", "Ti", "Fe", "Si"],
  ESFJ: ["Fe", "Si", "Ne", "Ti"],
  ESTJ: ["Te", "Si", "Ne", "Fi"],
  ESFP: ["Se", "Fi", "Te", "Ni"],
  ESTP: ["Se", "Ti", "Fe", "Ni"],
};

export function cognitiveFunctionReflection(
  scores: Record<string, number> | undefined,
  mbti?: string,
): string | undefined {
  const keys = ["Ni", "Ne", "Si", "Se", "Ti", "Te", "Fi", "Fe"];
  if (
    !scores ||
    !keys.every((key) => Number.isFinite(scores[key]) && scores[key]! >= 0 && scores[key]! <= 100)
  )
    return undefined;
  const elevated = keys.filter((key) => scores[key]! >= 66);
  const stack = mbti && Object.hasOwn(stacks, mbti) ? stacks[mbti] : undefined;
  const base =
    elevated.length === 8
      ? "Your cognitive reflection shows broad endorsement across all eight preferences."
      : elevated.length
        ? `Your cognitive reflection highlights ${elevated.join(", ")} as higher-endorsed preferences.`
        : "Your cognitive reflection has no preferences in the higher descriptive band.";
  if (!stack) return base;
  const expected = stack.slice(0, 2);
  const overlap = expected.filter((key) => elevated.includes(key));
  const comparison =
    overlap.length === 2
      ? "Both leading preferences in the conventional type model are highly endorsed."
      : overlap.length === 1
        ? "One leading preference in the conventional type model is highly endorsed."
        : "Neither leading preference in the conventional type model reaches the higher band.";
  return `${base} For ${mbti}, the conventional model proposes ${stack.join(", ")}. ${comparison} This comparison neither confirms nor invalidates your type.`;
}

export type CognitiveStackComparison = {
  type: string;
  stack: readonly string[];
  fit: number;
  strengths: string[];
  differences: string[];
};

// Illustrative ordering heuristic, not a probability or a validated typing model.
// Reward leading endorsement and lower inferior endorsement; softly penalize
// reversals within the theoretical stack and stronger unlisted preferences.
export function compareCognitiveStacks(
  scores: Record<string, number> | undefined,
): CognitiveStackComparison[] {
  const keys = ["Ni", "Ne", "Si", "Se", "Ti", "Te", "Fi", "Fe"];
  if (
    !scores ||
    !keys.every((key) => Number.isFinite(scores[key]) && scores[key]! >= 0 && scores[key]! <= 100)
  )
    return [];
  const value = (key: string) => scores[key]!;
  return Object.entries(stacks)
    .map(([type, stack]) => {
      const [d, a, t, i] = stack.map(value) as [number, number, number, number];
      const outside = keys.filter((key) => !stack.includes(key));
      const reversal = Math.max(0, a - d) + Math.max(0, t - a) + Math.max(0, i - t);
      const outsideLead = Math.max(0, ...outside.map((key) => value(key) - d));
      const fit =
        0.4 * d + 0.3 * a + 0.15 * t + 0.15 * (100 - i) - 0.2 * reversal - 0.15 * outsideLead;
      const strengths = stack
        .slice(0, 2)
        .filter((key) => value(key) >= 66)
        .map((key) => `${key} (${value(key)}/100) is highly endorsed.`);
      if (i <= 65) strengths.push(`${stack[3]} (${i}/100) is not in the higher band.`);
      const differences = outside
        .filter((key) => value(key) > d + 6)
        .map((key) => `${key} (${value(key)}/100) exceeds the proposed leading preference.`);
      if (a > d + 6)
        differences.push("The proposed auxiliary preference exceeds the dominant preference.");
      if (t > a + 6)
        differences.push("The proposed tertiary preference exceeds the auxiliary preference.");
      if (i > 65) differences.push("The proposed inferior preference is also highly endorsed.");
      return { type, stack, fit, strengths, differences };
    })
    .sort((a, b) => b.fit - a.fit || a.type.localeCompare(b.type));
}

/** Include ties and near-ties within one heuristic point of the cutoff. */
export function leadingCognitiveComparisons(scores: Record<string, number> | undefined) {
  const candidates = compareCognitiveStacks(scores);
  if (candidates.length < 4) return candidates;
  const cutoff = candidates[2]!.fit;
  return candidates.filter((candidate) => candidate.fit >= cutoff - 1);
}
