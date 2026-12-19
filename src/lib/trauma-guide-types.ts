import type { TraumaSlug } from "@/lib/trauma";

export type TraumaGuide = {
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

export const traumaReferences = {
  who: {
    label: "WHO: ICD-11 clinical descriptions and diagnostic requirements",
    href: "https://www.who.int/publications/i/item/9789240077263",
  },
  va: {
    label: "VA/DoD: PTSD and Acute Stress Disorder clinical practice guideline",
    href: "https://www.healthquality.va.gov/guidelines/mh/ptsd/",
  },
  nice: {
    label: "NICE: Post-traumatic stress disorder (NG116)",
    href: "https://www.nice.org.uk/guidance/ng116",
  },
  complex: {
    label: "VA National Center for PTSD: Complex PTSD assessment and treatment",
    href: "https://www.ptsd.va.gov/professional/treat/txessentials/complex_ptsd_assessment.asp",
  },
};

export const traumaRelated: Record<TraumaSlug, { label: string; href: string }[]> = {
  "post-traumatic-stress-disorder": [
    { label: "Anxiety disorders and historical classification", href: "/anxiety-disorders" },
    { label: "Complex PTSD", href: "/trauma/complex-ptsd" },
  ],
  "complex-ptsd": [
    {
      label: "Dissociative Identity Disorder (DID)",
      href: "/trauma/dissociative-identity-disorder",
    },
    {
      label: "Depersonalization / Derealization Disorder (DPDR)",
      href: "/trauma/depersonalization-derealization-disorder",
    },

    { label: "Borderline Personality Disorder", href: "/personality-disorders/borderline" },
    { label: "Avoidant Personality Disorder", href: "/personality-disorders/avoidant" },
    { label: "Schizoid Personality Disorder", href: "/personality-disorders/schizoid" },
    {
      label: "Generalized Anxiety Disorder",
      href: "/anxiety-disorders/generalized-anxiety-disorder",
    },
    { label: "Panic Disorder", href: "/anxiety-disorders/panic-disorder" },
    { label: "Dissociation", href: "/trauma/dissociation-and-dissociative-responses" },
  ],
  "acute-stress-disorder": [{ label: "PTSD", href: "/trauma/post-traumatic-stress-disorder" }],
  "adjustment-disorders": [{ label: "Anxiety disorders", href: "/anxiety-disorders" }],
  "dissociation-and-dissociative-responses": [
    {
      label: "Dissociative Identity Disorder (DID)",
      href: "/trauma/dissociative-identity-disorder",
    },
    {
      label: "Depersonalization / Derealization Disorder (DPDR)",
      href: "/trauma/depersonalization-derealization-disorder",
    },

    { label: "Complex PTSD", href: "/trauma/complex-ptsd" },
    { label: "Panic Disorder", href: "/anxiety-disorders/panic-disorder" },
  ],
  "dissociative-identity-disorder": [
    {
      label: "Dissociation and dissociative responses",
      href: "/trauma/dissociation-and-dissociative-responses",
    },
    { label: "Complex PTSD", href: "/trauma/complex-ptsd" },
    { label: "Borderline Personality Disorder", href: "/personality-disorders/borderline" },
    { label: "Schizoid Personality Disorder", href: "/personality-disorders/schizoid" },
    { label: "Schizotypal Personality Disorder", href: "/personality-disorders/schizotypal" },
    { label: "Psychosis vs. dissociation", href: "/psychotic-disorders/psychosis-vs-dissociation" },
    {
      label: "Internal Family Systems (IFS)",
      href: "/articles/internal-family-systems-ifs-therapy",
    },
    {
      label: "Depersonalization / Derealization Disorder (DPDR)",
      href: "/trauma/depersonalization-derealization-disorder",
    },
  ],
  "depersonalization-derealization-disorder": [
    {
      label: "Dissociation and dissociative responses",
      href: "/trauma/dissociation-and-dissociative-responses",
    },
    {
      label: "Dissociative Identity Disorder (DID)",
      href: "/trauma/dissociative-identity-disorder",
    },
    { label: "Complex PTSD", href: "/trauma/complex-ptsd" },
    { label: "Borderline Personality Disorder", href: "/personality-disorders/borderline" },
    { label: "Panic Disorder", href: "/anxiety-disorders/panic-disorder" },
    { label: "Schizoid Personality Disorder", href: "/personality-disorders/schizoid" },
    { label: "Schizotypal Personality Disorder", href: "/personality-disorders/schizotypal" },
    { label: "Psychosis vs. dissociation", href: "/psychotic-disorders/psychosis-vs-dissociation" },
    { label: "Cognitive Behavioral Therapy", href: "/articles/cognitive-behavioral-therapy-cbt" },
    {
      label: "Acceptance and Commitment Therapy",
      href: "/articles/acceptance-and-commitment-therapy-act",
    },
    {
      label: "Internal Family Systems (IFS)",
      href: "/articles/internal-family-systems-ifs-therapy",
    },
  ],
  "attachment-trauma": [
    { label: "Secure attachment", href: "/attachment/secure" },
    { label: "Anxious attachment", href: "/attachment/anxious" },
    { label: "Dismissive-avoidant attachment", href: "/attachment/dismissive-avoidant" },
    { label: "Fearful-avoidant attachment", href: "/attachment/fearful-avoidant" },
    { label: "Attachment style assessment (non-diagnostic)", href: "/tests/attachment-style" },
    { label: "Build your dossier (non-diagnostic)", href: "/input" },
  ],
  "nervous-system-and-trauma-responses": [
    { label: "Dependent Personality Disorder", href: "/personality-disorders/dependent" },
    { label: "Histrionic Personality Disorder", href: "/personality-disorders/histrionic" },
    { label: "Anxious attachment", href: "/attachment/anxious" },
    { label: "People-pleasing", href: "/articles/the-psychology-of-people-pleasing" },
  ],
  "betrayal-and-relational-trauma": [
    { label: "Attachment trauma", href: "/trauma/attachment-trauma" },
    { label: "Attachment theory", href: "/attachment" },
  ],
};
