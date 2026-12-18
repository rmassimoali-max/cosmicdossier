import { getClinicalClassification } from "./clinical-classification";

export const anxietyGroups = [
  {
    id: "core",
    label: "Core DSM-5-TR Anxiety Disorders",
    description:
      "Conditions characterized by excessive fear, anxiety, or related behavioral disturbances. Their triggers, duration, and diagnostic requirements differ.",
  },
  {
    id: "secondary",
    label: "Secondary & Medically Linked Anxiety Diagnoses",
    description:
      "Anxiety symptoms attributable to a substance, medication, withdrawal, or the physiological effects of another medical condition.",
  },
  {
    id: "historical",
    label: "Historically Classified Under Anxiety",
    description:
      "OCD and PTSD were classified as anxiety disorders in DSM-IV. DSM-5 (2013) placed them in separate chapters to better reflect their distinctive symptom patterns and clinical needs. DSM-5-TR retains that organization.",
  },
] as const;

const anxietyDisordersData = [
  {
    slug: "generalized-anxiety-disorder",
    group: "core",
    name: "Generalized Anxiety Disorder (GAD)",
    tagline: "My mind scans for what could go wrong before anything has happened.",
  },
  {
    slug: "panic-disorder",
    group: "core",
    name: "Panic Disorder",
    tagline: "My body hits the emergency brake out of nowhere, and it feels like I'm dying.",
  },
  {
    slug: "social-anxiety-disorder",
    group: "core",
    name: "Social Anxiety Disorder",
    tagline: "Every interaction feels like a test I'm about to fail publicly.",
  },
  {
    slug: "agoraphobia",
    group: "core",
    name: "Agoraphobia",
    tagline: "If I leave my safe zone and panic hits, I won't be able to get out.",
  },
  {
    slug: "specific-phobias",
    group: "core",
    name: "Specific Phobias",
    tagline: "I know the threat is disproportionate, but my nervous system refuses to stand down.",
  },
  {
    slug: "separation-anxiety-disorder",
    group: "core",
    name: "Separation Anxiety Disorder",
    tagline: "Being apart from my anchor person feels less like loneliness and more like danger.",
  },
  {
    slug: "selective-mutism",
    group: "core",
    name: "Selective Mutism",
    tagline:
      "The words are right there in my head, but my throat locks when the room expects me to speak.",
  },
  {
    slug: "substance-medication-induced-anxiety",
    group: "secondary",
    name: "Substance/Medication-Induced Anxiety Disorder",
    tagline: "The panic isn't just my thoughts; it may be a direct chemical effect or withdrawal.",
  },
  {
    slug: "anxiety-due-to-medical-condition",
    group: "secondary",
    name: "Anxiety Disorder Due to Another Medical Condition",
    tagline: "My nervous system is sounding an alarm triggered by an underlying physical illness.",
  },
  {
    slug: "obsessive-compulsive-disorder",
    group: "historical",
    name: "Obsessive-Compulsive Disorder (OCD)",
    tagline:
      "If I don't neutralize this intrusive thought or check one more time, something terrible is my fault.",
  },
  {
    slug: "post-traumatic-stress-disorder",
    group: "historical",
    name: "Post-Traumatic Stress Disorder (PTSD)",
    tagline: "My body still reacts as if the past threat is happening right now.",
  },
] as const;

export const anxietyDisorders = anxietyDisordersData.map((topic) => ({
  ...topic,
  ...getClinicalClassification("anxiety-disorders", topic.slug),
}));

export type AnxietySlug = (typeof anxietyDisorders)[number]["slug"];

// Add a slug only after its complete clinical guide is implemented.
export const publishedAnxietySlugs: readonly AnxietySlug[] = [
  "generalized-anxiety-disorder",
  "panic-disorder",
  "social-anxiety-disorder",
  "agoraphobia",
  "specific-phobias",
  "separation-anxiety-disorder",
  "selective-mutism",
  "substance-medication-induced-anxiety",
  "anxiety-due-to-medical-condition",
  "obsessive-compulsive-disorder",
  "post-traumatic-stress-disorder",
];
