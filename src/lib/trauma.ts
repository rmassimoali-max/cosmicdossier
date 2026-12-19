import { getClinicalClassification } from "./clinical-classification";

export const traumaGroups = [
  {
    id: "clinical",
    label: "Clinical Trauma & Stressor-Related Diagnoses and Related Symptoms",
    description:
      "Formal trauma- and stressor-related diagnoses. Classification and diagnostic requirements differ.",
  },
  {
    id: "dissociation",
    label: "Dissociation & Dissociative Disorders",
    description:
      "Dissociative experiences and formal dissociative diagnoses, which are classified separately from trauma- and stressor-related disorders.",
  },
  {
    id: "adaptations",
    label: "Developmental, Relational & Nervous System Adaptations",
    description:
      "Conceptual frameworks for understanding protective patterns, not standalone diagnoses.",
  },
] as const;

const traumaTopicsData = [
  {
    slug: "post-traumatic-stress-disorder",
    group: "clinical",
    name: "Post-Traumatic Stress Disorder (PTSD)",
    tagline: "My nervous system reacts as if a threat from the past is happening right now.",
    classification: "DSM-5-TR and ICD-11 diagnosis",
  },
  {
    slug: "complex-ptsd",
    group: "clinical",
    name: "Complex PTSD (CPTSD)",
    tagline:
      "When threat wasn't a single event, it shaped how I see myself, regulate emotion, and trust anyone.",
    classification: "ICD-11 diagnosis; not a standalone DSM-5-TR diagnosis",
  },
  {
    slug: "acute-stress-disorder",
    group: "clinical",
    name: "Acute Stress Disorder (ASD)",
    tagline:
      "In the immediate aftermath, my mind and body feel detached, wired, and unable to settle.",
    classification: "DSM-5-TR diagnosis",
  },
  {
    slug: "adjustment-disorders",
    group: "clinical",
    name: "Adjustment Disorders",
    tagline:
      "A major life upheaval knocked me off my axis, and my distress feels heavier than I can carry.",
    classification: "DSM-5-TR and ICD-11 diagnoses",
  },
  {
    slug: "dissociation-and-dissociative-responses",
    group: "dissociation",
    name: "Dissociation, Depersonalization & Derealization",
    tagline: "When overwhelm hits, I can feel disconnected from my body or surroundings.",
    classification: "Transdiagnostic symptoms and related dissociative disorders",
  },
  {
    slug: "dissociative-identity-disorder",
    group: "dissociation",
    name: "Dissociative Identity Disorder (DID): Structural Dissociation, Criteria & Clinical Context",
    tagline:
      "My sense of identity and the continuity of my memories can shift in ways I cannot fully account for.",
    classification: "DSM-5-TR and ICD-11 dissociative disorder",
  },
  {
    slug: "depersonalization-derealization-disorder",
    group: "dissociation",
    name: "Depersonalization / Derealization Disorder (DPDR): Chronic Detachment & Unreality Explained",
    tagline: "I know the world is real, but I feel as though I am watching it through glass.",
    classification: "DSM-5-TR and ICD-11 dissociative disorder",
  },
  {
    slug: "attachment-trauma",
    group: "adaptations",
    name: "Attachment & Developmental Trauma",
    tagline:
      "Early unpredictability taught me that closeness isn't safe, or that I have to earn it constantly.",
    classification: "Developmental and relational framework",
  },
  {
    slug: "nervous-system-and-trauma-responses",
    group: "adaptations",
    name: "Fight, Flight, Freeze & Fawn Responses",
    tagline:
      "Before I even have a conscious thought, my body may prepare to push back, run, shut down, or appease.",
    classification: "Protective response patterns, not diagnoses",
  },
  {
    slug: "betrayal-and-relational-trauma",
    group: "adaptations",
    name: "Betrayal Trauma & Chronic Invalidation",
    tagline:
      "Being harmed or gaslit by someone I depended on forced me to doubt my own reality to survive.",
    classification: "Relational framework, not a standalone diagnosis",
  },
] as const;

export const traumaTopics = traumaTopicsData.map((topic) => ({
  ...topic,
  ...getClinicalClassification("trauma", topic.slug),
}));

export type TraumaSlug = (typeof traumaTopics)[number]["slug"];
