import { getClinicalClassification } from "./clinical-classification";

import { seasonalAffectiveGuide } from "./mood-seasonal-affective";
import { mixedFeaturesGuide } from "./mood-mixed-features";
import { anhedoniaGuide } from "./mood-anhedonia";
import { hypomaniaVsManiaGuide } from "./mood-hypomania-vs-mania";
import { unipolarVsBipolarGuide } from "./mood-unipolar-vs-bipolar";
import { emotionalDysregulationGuide } from "./mood-emotional-dysregulation";
import { bipolarIGuide } from "./mood-bipolar-i";
import { bipolarIIGuide } from "./mood-bipolar-ii";
import { cyclothymicGuide } from "./mood-cyclothymic";
import { majorDepressiveGuide } from "./mood-major-depressive";
import { persistentDepressiveGuide } from "./mood-persistent-depressive";
import { premenstrualDysphoricGuide } from "./mood-premenstrual-dysphoric";

const moodTopicsData = [
  {
    slug: "major-depressive-disorder",
    name: "Major Depressive Disorder (MDD)",
    classification: "Depressive disorder",
    summary: "Persistent low mood or loss of interest with associated symptoms and impairment.",
    group: "clinical",
  },
  {
    slug: "persistent-depressive-disorder",
    name: "Persistent Depressive Disorder (Dysthymia)",
    classification: "Depressive disorder",
    summary: "Long-standing depressive symptoms and their course.",
    group: "clinical",
  },
  {
    slug: "bipolar-i-disorder",
    name: "Bipolar I Disorder",
    classification: "Bipolar disorder",
    summary: "Manic episodes and their relationship to depression.",
    group: "clinical",
  },
  {
    slug: "bipolar-ii-disorder",
    name: "Bipolar II Disorder",
    classification: "Bipolar disorder",
    summary: "Hypomanic and major depressive episodes.",
    group: "clinical",
  },
  {
    slug: "cyclothymic-disorder",
    name: "Cyclothymic Disorder",
    classification: "Bipolar disorder",
    summary: "Longitudinal fluctuations below full episode thresholds.",
    group: "clinical",
  },
  {
    slug: "premenstrual-dysphoric-disorder",
    name: "Premenstrual Dysphoric Disorder (PMDD)",
    classification: "Depressive disorder",
    summary: "Cyclical symptoms associated with the menstrual cycle.",
    group: "clinical",
  },
  {
    slug: "seasonal-affective-disorder",
    name: "Seasonal Affective Disorder",
    classification: "Seasonal pattern specifier",
    summary: "Recurring seasonal patterns in depressive or bipolar disorders.",
    group: "supporting",
  },
  {
    slug: "mixed-features",
    name: "Mixed Features in Mood Disorders",
    classification: "Episode specifier",
    summary: "Co-occurring symptoms of opposite mood polarity.",
    group: "supporting",
  },
  {
    slug: "anhedonia-and-emotional-blunting",
    name: "Anhedonia & Emotional Blunting",
    classification: "Symptom framework",
    summary: "Reduced pleasure and diminished emotional intensity.",
    group: "supporting",
  },
  {
    slug: "hypomania-vs-mania",
    name: "Hypomania vs. Mania",
    classification: "Episode comparison",
    summary: "Differences in severity, duration and functional impact.",
    group: "supporting",
  },
  {
    slug: "unipolar-vs-bipolar-depression",
    name: "Unipolar vs. Bipolar Depression",
    classification: "Diagnostic comparison",
    summary: "Why longitudinal history matters when evaluating depression.",
    group: "supporting",
  },
  {
    slug: "emotional-dysregulation-vs-mood-episodes",
    name: "Emotional Dysregulation vs. Mood Episodes",
    classification: "Conceptual comparison",
    summary: "Context-linked reactivity versus sustained mood changes.",
    group: "supporting",
  },
] as const;

export const moodTopics = moodTopicsData.map((topic) => ({
  ...topic,
  ...getClinicalClassification("mood-disorders", topic.slug),
}));

export type MoodSlug = (typeof moodTopics)[number]["slug"];

export type MoodGuide = {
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
export const moodGuides: Partial<Record<MoodSlug, MoodGuide>> = {
  "seasonal-affective-disorder": seasonalAffectiveGuide,
  "mixed-features": mixedFeaturesGuide,
  "anhedonia-and-emotional-blunting": anhedoniaGuide,
  "hypomania-vs-mania": hypomaniaVsManiaGuide,
  "unipolar-vs-bipolar-depression": unipolarVsBipolarGuide,
  "emotional-dysregulation-vs-mood-episodes": emotionalDysregulationGuide,
  "bipolar-i-disorder": bipolarIGuide,
  "bipolar-ii-disorder": bipolarIIGuide,
  "cyclothymic-disorder": cyclothymicGuide,
  "major-depressive-disorder": majorDepressiveGuide,
  "persistent-depressive-disorder": persistentDepressiveGuide,
  "premenstrual-dysphoric-disorder": premenstrualDysphoricGuide,
};
