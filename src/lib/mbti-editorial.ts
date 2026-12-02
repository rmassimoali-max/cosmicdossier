export const MBTI_STACKS = {
  INTJ: ["Ni", "Te", "Fi", "Se"],
  INTP: ["Ti", "Ne", "Si", "Fe"],
  ENTJ: ["Te", "Ni", "Se", "Fi"],
  ENTP: ["Ne", "Ti", "Fe", "Si"],
  INFJ: ["Ni", "Fe", "Ti", "Se"],
  INFP: ["Fi", "Ne", "Si", "Te"],
  ENFJ: ["Fe", "Ni", "Se", "Ti"],
  ENFP: ["Ne", "Fi", "Te", "Si"],
  ISTJ: ["Si", "Te", "Fi", "Ne"],
  ISFJ: ["Si", "Fe", "Ti", "Ne"],
  ESTJ: ["Te", "Si", "Ne", "Fi"],
  ESFJ: ["Fe", "Si", "Ne", "Ti"],
  ISTP: ["Ti", "Se", "Ni", "Fe"],
  ISFP: ["Fi", "Se", "Ni", "Te"],
  ESTP: ["Se", "Ti", "Fe", "Ni"],
  ESFP: ["Se", "Fi", "Te", "Ni"],
} as const;

export type EditorialType = keyof typeof MBTI_STACKS;
export type FunctionCode = (typeof MBTI_STACKS)[EditorialType][number];
export type Four<T> = readonly [T, T, T, T];

export interface EditorialProfile {
  functions: Four<string>;
  communication: readonly string[];
  decisions: readonly string[];
  stress: readonly string[];
  relationships: readonly string[];
  work: readonly string[];
  individualVariation: readonly string[];
  faqs: Four<{ question: string; answer: string }>;
  related: Four<{ type: EditorialType; description: string }>;
}

export const FUNCTION_STACK_NOTICE =
  "The Grant function stack is a theoretical interpretation of personality preferences, not an empirically established sequence of cognitive mechanisms.";

export const MBTI_RESEARCH = [
  {
    label: "McCrae & Costa (1989)",
    url: "https://doi.org/10.1111/j.1467-6494.1989.tb00759.x",
  },
  {
    label: "Pittenger (2005)",
    url: "https://doi.org/10.1037/1065-9293.57.3.210",
  },
] as const;

export const RELATED_MBTI_ARTICLES = [
  { slug: "cognitive-function-stacks", title: "Cognitive function stacks" },
  { slug: "can-your-mbti-type-change", title: "Can your MBTI type change?" },
  { slug: "common-mbti-typing-mistakes", title: "Common MBTI typing mistakes" },
  { slug: "is-mbti-scientifically-valid", title: "Is MBTI scientifically valid?" },
] as const;
