import { getClinicalClassification } from "./clinical-classification";

export const neurodevelopmentalGroups = [
  {
    id: "clinical",
    label: "Core Neurodevelopmental Diagnoses",
    description:
      "Clinical guides to developmental conditions. Diagnostic requirements and terminology vary between DSM-5-TR and ICD-11.",
  },
  {
    id: "conceptual",
    label: "Overlapping & Conceptual Frameworks",
    description:
      "Descriptive frameworks for understanding experiences and co-occurrence, not independent diagnoses.",
  },
] as const;

const neurodevelopmentalTopicsData = [
  {
    slug: "adhd",
    group: "clinical",
    name: "Attention-Deficit/Hyperactivity Disorder (ADHD)",
    seoTitle: "ADHD: Symptoms, Diagnosis & Treatment | Cosmic Dossier",
    tagline: "I know what needs doing, but getting started can be difficult.",
    classification: "DSM-5-TR and ICD-11 diagnostic overview",
  },
  {
    slug: "autism-spectrum-disorder",
    group: "clinical",
    name: "Autism Spectrum Disorder (ASD)",
    seoTitle: "Autism: Traits, Assessment & Support | Cosmic Dossier",
    tagline: "I can enjoy connection and still find social expectations exhausting.",
    classification: "DSM-5-TR and ICD-11 diagnostic overview",
  },
  {
    slug: "tic-disorders-and-tourette-syndrome",
    group: "clinical",
    name: "Tic Disorders & Tourette Syndrome",
    seoTitle: "Tic Disorders & Tourette Syndrome | Cosmic Dossier",
    tagline: "Sometimes a movement or sound feels difficult to hold back.",
    classification: "DSM-5-TR and ICD-11 diagnostic overview",
  },
  {
    slug: "specific-learning-disorders",
    group: "clinical",
    name: "Specific Learning Disorders",
    seoTitle: "Learning Disorders: Assessment & Support | Cosmic Dossier",
    tagline: "I understand the ideas, but written tasks take me much longer.",
    classification: "DSM-5-TR and ICD-11 diagnostic overview",
  },
  {
    slug: "communication-and-motor-disorders",
    group: "clinical",
    name: "Communication & Developmental Coordination Disorders",
    seoTitle: "Communication & Motor Disorders | Cosmic Dossier",
    tagline: "Finding words or coordinating movements can take extra effort.",
    classification: "DSM-5-TR and ICD-11 diagnostic overview",
  },
  {
    slug: "audhd-co-occurring-autism-and-adhd",
    group: "conceptual",
    name: "AuDHD: Co-Occurring Autism & ADHD",
    seoTitle: "AuDHD: Co-Occurring Autism & ADHD | Cosmic Dossier",
    tagline: "I crave predictability and novelty at the same time.",
    classification: "Descriptive framework, not a standalone diagnosis",
  },
  {
    slug: "masking-and-neurodivergent-burnout",
    group: "conceptual",
    name: "Masking, Camouflaging & Neurodivergent Burnout",
    seoTitle: "Masking & Neurodivergent Burnout | Cosmic Dossier",
    tagline: "Keeping up appearances can leave me with little energy afterward.",
    classification: "Descriptive framework, not a standalone diagnosis",
  },
  {
    slug: "sensory-processing-and-executive-functioning",
    group: "conceptual",
    name: "Sensory Processing & Executive Functioning",
    seoTitle: "Sensory Processing & Executive Function | Cosmic Dossier",
    tagline: "Ordinary environments can demand more energy than others realize.",
    classification: "Descriptive framework, not a standalone diagnosis",
  },
] as const;

export const neurodevelopmentalTopics = neurodevelopmentalTopicsData.map((topic) => ({
  ...topic,
  ...getClinicalClassification("neurodevelopmental", topic.slug),
}));

export type NeurodevelopmentalSlug = (typeof neurodevelopmentalTopics)[number]["slug"];
