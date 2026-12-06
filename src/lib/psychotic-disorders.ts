export const psychoticTopics = [
  {
    slug: "schizophrenia",
    name: "Schizophrenia",
    classification: "Primary psychotic disorder",
    summary: "Symptoms, functional impact and longitudinal course.",
    group: "clinical",
  },
  {
    slug: "schizoaffective-disorder",
    name: "Schizoaffective Disorder",
    classification: "Psychotic and mood disorder features",
    summary: "Relationships between psychosis and major mood episodes.",
    group: "clinical",
  },
  {
    slug: "schizophreniform-disorder",
    name: "Schizophreniform Disorder",
    classification: "DSM-5-TR psychotic disorder",
    summary: "Duration and course of schizophrenia-like symptoms.",
    group: "clinical",
  },
  {
    slug: "brief-psychotic-disorder",
    name: "Brief Psychotic Disorder",
    classification: "DSM-5-TR psychotic disorder",
    summary: "Short-duration psychotic episodes and recovery.",
    group: "clinical",
  },
  {
    slug: "delusional-disorder",
    name: "Delusional Disorder",
    classification: "Primary psychotic disorder",
    summary: "Persistent delusions and diagnostic distinctions.",
    group: "clinical",
  },
  {
    slug: "substance-medication-induced-psychotic-disorder",
    name: "Substance/Medication-Induced Psychotic Disorder",
    classification: "Etiological diagnosis",
    summary: "Psychotic symptoms associated with substances or medications.",
    group: "clinical",
  },
  {
    slug: "understanding-psychosis",
    name: "Understanding Psychosis",
    classification: "Educational framework",
    summary: "Reality testing, perception and the clinical context of psychosis.",
    group: "supporting",
  },
  {
    slug: "positive-negative-cognitive-symptoms",
    name: "Positive, Negative & Cognitive Symptoms",
    classification: "Symptom domains",
    summary: "Changes in perception, motivation, expression and cognition.",
    group: "supporting",
  },
  {
    slug: "hallucinations-and-delusions",
    name: "Hallucinations & Delusions",
    classification: "Symptom framework",
    summary: "Perceptual experiences, beliefs and their clinical context.",
    group: "supporting",
  },
  {
    slug: "early-psychosis-and-warning-signs",
    name: "Early Psychosis & Warning Signs",
    classification: "Early intervention",
    summary: "Nonspecific changes and pathways to timely assessment.",
    group: "supporting",
  },
  {
    slug: "psychosis-vs-dissociation",
    name: "Psychosis vs. Dissociation",
    classification: "Clinical comparison",
    summary: "Overlapping experiences and distinctions requiring assessment.",
    group: "supporting",
  },
  {
    slug: "schizotypal-vs-schizophrenia",
    name: "Schizotypal Personality Disorder vs. Schizophrenia",
    classification: "Diagnostic comparison",
    summary: "Personality patterns, psychotic symptoms and classification differences.",
    group: "supporting",
  },
] as const;

export type PsychoticSlug = (typeof psychoticTopics)[number]["slug"];

export type PsychoticGuide = {
  seoTitle: string;
  description: string;
  illustrativeQuote: string;
  sections: readonly { heading: string; paragraphs: readonly string[] }[];
  comparisons: readonly {
    heading: string;
    columns: readonly [string, string, string];
    rows: readonly (readonly [string, string, string])[];
  }[];
  faq: readonly { question: string; answer: string }[];
  references: readonly { label: string; href: string }[];
  related: readonly { label: string; href: string }[];
};

// Populate only after editorial review. Unpublished guides are not indexed.
export const psychoticGuides: Partial<Record<PsychoticSlug, PsychoticGuide>> = {};
