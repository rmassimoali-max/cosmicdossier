import { scoreDimensions, type TestDef, type Band } from "./types";

const bands = (low: string, moderate: string, elevated: string): Band[] => [
  { min: 0, max: 35, label: "Low", text: low },
  { min: 36, max: 65, label: "Moderate", text: moderate },
  { min: 66, max: 100, label: "Elevated", text: elevated },
];

export const UNCERTAINTY_TEST: TestDef = {
  slug: "intolerance-of-uncertainty",
  name: "Intolerance of Uncertainty",
  category: "Sensitivity & Emotional Style",
  tagline: "How your mind responds when outcomes aren't guaranteed.",
  metaDescription:
    "Explore your desire for predictability and difficulty acting under uncertainty with a free, original 12-item reflection informed by IUS-12 research.",
  whatItMeasures:
    "This reflection explores a normal-range cognitive trait: how uncomfortable uncertain outcomes feel and how that discomfort affects action.",
  background:
    "Carleton and colleagues described prospective and inhibitory uncertainty in their IUS-12 research. This questionnaire uses original items inspired by those constructs; it is not the validated IUS-12 and has not been psychometrically validated.",
  citation:
    "Carleton, R. N., Norton, M. A. P. J., & Asmundson, G. J. G. (2007). Fearing the unknown: A short version of the Intolerance of Uncertainty Scale. Journal of Anxiety Disorders, 21(1), 105–117. doi:10.1016/j.janxdis.2006.03.014.",
  minutes: "~2 minutes",
  scale: {
    min: 1,
    max: 5,
    labels: [
      "Not at all characteristic of me",
      "Slightly characteristic of me",
      "Somewhat characteristic of me",
      "Very characteristic of me",
      "Entirely characteristic of me",
    ],
  },
  disclaimer:
    "Educational self-reflection only. This is not a validated psychological test, diagnostic screen, or substitute for professional assessment or treatment. Bands are descriptive, not population norms or clinical cutoffs.",
  items: [
    {
      id: "iu1",
      dimension: "predictability",
      text: "I feel more at ease when I know how the next few days are likely to unfold.",
    },
    {
      id: "iu2",
      dimension: "predictability",
      text: "Even pleasant surprises can leave me uncomfortable when I have no warning.",
    },
    {
      id: "iu3",
      dimension: "predictability",
      text: "I spend extra time organizing details so fewer things are left open.",
    },
    {
      id: "iu4",
      dimension: "predictability",
      text: "A last-minute change of plans makes it difficult for me to relax.",
    },
    {
      id: "iu5",
      dimension: "predictability",
      text: "Before making a choice, I want more information than the situation can realistically provide.",
    },
    {
      id: "iu6",
      dimension: "predictability",
      text: "I mentally rehearse possible outcomes to reduce the chance of being caught off guard.",
    },
    {
      id: "iu7",
      dimension: "predictability",
      text: "An unclear answer tends to stay on my mind until I can resolve it.",
    },
    {
      id: "iu8",
      dimension: "paralysis",
      text: "When the outcome is unclear, I find it hard to take even the first step.",
    },
    {
      id: "iu9",
      dimension: "paralysis",
      text: "An unresolved question can interfere with my usual daily tasks.",
    },
    {
      id: "iu10",
      dimension: "paralysis",
      text: "A minor doubt can make me put an otherwise manageable decision on hold.",
    },
    {
      id: "iu11",
      dimension: "paralysis",
      text: "Not knowing how something will turn out can overwhelm my ability to concentrate.",
    },
    {
      id: "iu12",
      dimension: "paralysis",
      text: "I sometimes withdraw from an activity because I cannot predict what will happen.",
    },
  ],
  dimensions: [
    {
      key: "predictability",
      label: "Desire for Predictability",
      blurb: "Discomfort with unknown outcomes and a preference for advance information.",
      bands: bands(
        "You report relatively little need to resolve uncertainty in advance.",
        "You may seek additional information or preparation in some situations.",
        "You may frequently over-prepare, seek reassurance, or find ambiguity uncomfortable.",
      ),
    },
    {
      key: "paralysis",
      label: "Uncertainty Paralysis",
      blurb: "Difficulty continuing or taking action when outcomes are unclear.",
      bands: bands(
        "You generally report being able to act without knowing the outcome.",
        "Uncertainty may sometimes delay decisions or interrupt concentration.",
        "Uncertainty may frequently contribute to hesitation, avoidance, or decision paralysis.",
      ),
    },
  ],
  scoreAnswers: (answers) => {
    const test = UNCERTAINTY_TEST;
    const scores = scoreDimensions(test.items, test.scale, answers);
    const total = test.items.reduce((sum, item) => sum + answers[item.id]!, 0);
    return { ...scores, overall: Math.round(((total - 12) / 48) * 100) };
  },
  resultLabel: (s) =>
    (s["overall"] ?? 0) <= 35
      ? "Low Uncertainty Sensitivity"
      : (s["overall"] ?? 0) <= 65
        ? "Moderate Uncertainty Sensitivity"
        : "Elevated Uncertainty Sensitivity",
  resultSummary: (s) =>
    `Your overall descriptive score is ${s["overall"]}/100. A preference for predictability is not a disorder. Higher scores may reflect over-preparing, reassurance-seeking, or difficulty acting without guarantees; context and functional impact matter.`,
  archetypeNote: () => ({
    slugs: [],
    text: "Consider this reflection alongside your other self-reported traits, without treating it as a diagnosis.",
  }),
  dossierPatch: (scores) => ({ assessmentResults: { "intolerance-of-uncertainty": scores } }),
};
