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
  const stack = mbti ? stacks[mbti] : undefined;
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
