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
        "You report relatively little need to resolve uncertainty in advance. In unfamiliar situations, incomplete information may be tolerable without extensive preparation or mental rehearsal. This does not mean that planning is unimportant. Consider distinguishing situations where additional information genuinely improves a decision from those where a flexible plan is sufficient.",
        "You may seek additional information or preparation in some situations, particularly when plans change or an outcome matters to you. Preparation can be useful, but repeated attempts to settle an unanswered question may consume time without improving the decision. Consider setting a reasonable information limit and identifying what remains within your control.",
        "You may frequently over-prepare, seek reassurance, or find ambiguity uncomfortable. Unanswered questions, unexpected changes, and the possibility of being caught off guard may demand considerable mental attention. Notice whether additional preparation changes your options or primarily offers temporary relief. For manageable, low-risk decisions, practicing flexibility without resolving every unknown may be a useful experiment.",
      ),
    },
    {
      key: "paralysis",
      label: "Uncertainty Paralysis",
      blurb: "Difficulty continuing or taking action when outcomes are unclear.",
      bands: bands(
        "You generally report being able to act without knowing the outcome. An unresolved question may not prevent you from starting a task or continuing with everyday responsibilities. This does not imply that every uncertain situation is easy. Consider which practical safeguards help you act while leaving room to revise your approach as new information becomes available.",
        "Uncertainty may sometimes delay decisions or interrupt concentration. You may find it easier to proceed in familiar situations than when the consequences are unclear. Notice whether postponing a choice provides useful information or simply extends the period of uncertainty. Breaking a decision into smaller, reversible steps may help you maintain momentum.",
        "Uncertainty may frequently contribute to hesitation, avoidance, or decision paralysis. Even manageable tasks can become difficult to begin when an unanswered question competes for attention. Unlike a preference for preparation, this dimension concerns the reported impact of uncertainty on action. Consider choosing one small, reversible step that does not require a final answer. If these difficulties regularly disrupt daily functioning, professional support may be useful.",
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
