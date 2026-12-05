import type { NeurodevelopmentalSlug } from "./neurodevelopmental";

export type NeurodevelopmentalGuide = {
  description: string;
  sections: { heading: string; paragraphs: string[] }[];
  comparisons: {
    heading: string;
    columns: [string, string, string];
    rows: [string, string, string][];
  }[];
  faq: { question: string; answer: string }[];
  references: { label: string; href: string }[];
  related: { label: string; href: string }[];
};

export const neurodevelopmentalReferences = {
  who: {
    label: "WHO: ICD-11 clinical descriptions and diagnostic requirements (2024)",
    href: "https://www.who.int/publications/i/item/9789240077263",
  },
  apa: {
    label: "American Psychiatric Association: DSM information",
    href: "https://www.psychiatry.org/psychiatrists/practice/dsm",
  },
  adhd: {
    label: "NICE: Attention deficit hyperactivity disorder (NG87)",
    href: "https://www.nice.org.uk/guidance/ng87",
  },
  autism: {
    label: "NICE: Autism spectrum disorder in adults (CG142)",
    href: "https://www.nice.org.uk/guidance/cg142",
  },
};

export function defineGuide(guide: NeurodevelopmentalGuide): NeurodevelopmentalGuide {
  return guide;
}

export type NeurodevelopmentalGuideRegistry = Record<
  NeurodevelopmentalSlug,
  NeurodevelopmentalGuide
>;
