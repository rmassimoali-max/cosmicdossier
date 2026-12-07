import { scoreDimensions, type TestDef } from "./types";

export const PSYCHOLOGICAL_FLEXIBILITY_TEST: TestDef = {
  slug: "psychological-flexibility",
  name: "Psychological Flexibility",
  category: "Sensitivity & Emotional Style",
  tagline: "Explore how you adapt to difficult experiences while moving toward what matters.",
  metaDescription:
    "Explore six ACT-inspired psychological flexibility processes with a free, original 36-item educational reflection.",
  whatItMeasures:
    "Acceptance, cognitive defusion, present-moment awareness, self-as-context, values clarity and committed action. Higher scores describe greater self-reported flexibility.",
  background:
    "Informed by the six core processes of Acceptance and Commitment Therapy (ACT). This original questionnaire is not a validated ACT process measure and has not been psychometrically validated.",
  citation:
    "Hayes, S. C., Luoma, J. B., Bond, F. W., Masuda, A., & Lillis, J. (2006). Acceptance and commitment therapy: Model, processes and outcomes. Behaviour Research and Therapy, 44(1), 1–25. doi:10.1016/j.brat.2005.06.006.",
  minutes: "~6 minutes",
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
    "Educational self-reflection only. Not a validated psychological test, diagnostic screen, or substitute for professional assessment or treatment. Scores and bands are descriptive, not clinical cutoffs or population norms. Acceptance does not mean tolerating abuse or unsafe conditions. Resources, disability, stress and environmental constraints can affect responses.",
  items: [
    {
      id: "pf1",
      dimension: "acceptance",
      text: "I can allow an uncomfortable feeling to be present while deciding what to do next.",
    },
    {
      id: "pf2",
      dimension: "defusion",
      text: "I can notice a self-critical thought without automatically accepting its conclusion.",
    },
    {
      id: "pf3",
      dimension: "presence",
      text: "I can redirect my attention to a conversation after noticing that my mind has wandered.",
    },
    {
      id: "pf4",
      dimension: "context",
      text: "I can recognize that a difficult emotion is one part of my experience rather than my entire identity.",
    },
    {
      id: "pf5",
      dimension: "values",
      text: "I can describe qualities I want to bring to my relationships.",
    },
    {
      id: "pf6",
      dimension: "action",
      text: "I take manageable steps toward important goals even when motivation is inconsistent.",
    },
    {
      id: "pf7",
      dimension: "acceptance",
      text: "I can acknowledge disappointment without demanding that it disappear immediately.",
    },
    {
      id: "pf8",
      dimension: "defusion",
      text: "I can reconsider a prediction even when it feels convincing.",
    },
    {
      id: "pf9",
      dimension: "presence",
      text: "I notice sensory details of my surroundings during ordinary activities.",
    },
    {
      id: "pf10",
      dimension: "context",
      text: "I can observe changes in my thoughts without needing to redefine who I am each time.",
    },
    {
      id: "pf11",
      dimension: "values",
      text: "I can identify what matters to me independently of immediate rewards.",
    },
    {
      id: "pf12",
      dimension: "action",
      text: "When a plan stops working, I look for another way to pursue what matters.",
    },
    {
      id: "pf13",
      dimension: "acceptance",
      text: "I make room for nervousness when pursuing something important to me.",
    },
    {
      id: "pf14",
      dimension: "defusion",
      text: "I can choose a response that differs from what a worried thought urges me to do.",
    },
    {
      id: "pf15",
      dimension: "presence",
      text: "I can recognize when I am mentally rehearsing the future instead of attending to the current task.",
    },
    {
      id: "pf16",
      dimension: "context",
      text: "I can hold a past mistake in perspective without reducing myself to that event.",
    },
    {
      id: "pf17",
      dimension: "values",
      text: "When facing competing priorities, I consider which choice reflects my personal values.",
    },
    {
      id: "pf18",
      dimension: "action",
      text: "I can resume a meaningful activity after a setback without needing a perfect restart.",
    },
    {
      id: "pf19",
      dimension: "acceptance",
      text: "I can experience sadness without treating the feeling itself as a personal failure.",
    },
    {
      id: "pf20",
      dimension: "defusion",
      text: "I recognize that repeating a thought does not necessarily make it more accurate.",
    },
    {
      id: "pf21",
      dimension: "presence",
      text: "I can return my attention to what I am doing after an upsetting memory arises.",
    },
    {
      id: "pf22",
      dimension: "context",
      text: "I recognize that different roles and feelings can belong to the same person.",
    },
    {
      id: "pf23",
      dimension: "values",
      text: "I can distinguish a meaningful direction in life from a single achievement.",
    },
    {
      id: "pf24",
      dimension: "action",
      text: "I adjust my commitments when circumstances change while retaining sight of my priorities.",
    },
    {
      id: "pf25",
      dimension: "acceptance",
      text: "I postpone meaningful activities until uncomfortable feelings have completely passed.",
      reverse: true,
    },
    {
      id: "pf26",
      dimension: "defusion",
      text: "When my mind predicts failure, I treat that prediction as a settled outcome.",
      reverse: true,
    },
    {
      id: "pf27",
      dimension: "presence",
      text: "I become so absorbed in anticipated problems that I miss what is happening around me.",
      reverse: true,
    },
    {
      id: "pf28",
      dimension: "context",
      text: "When I experience failure, I see being a failure as the whole truth about who I am.",
      reverse: true,
    },
    {
      id: "pf29",
      dimension: "values",
      text: "I struggle to identify what matters to me when nobody else is setting expectations.",
      reverse: true,
    },
    {
      id: "pf30",
      dimension: "action",
      text: "I abandon personally meaningful plans whenever progress becomes uncomfortable.",
      reverse: true,
    },
    {
      id: "pf31",
      dimension: "acceptance",
      text: "I spend so much effort trying to eliminate unwanted feelings that I lose sight of what matters.",
      reverse: true,
    },
    {
      id: "pf32",
      dimension: "defusion",
      text: "A harsh thought about myself tends to determine what I do next.",
      reverse: true,
    },
    {
      id: "pf33",
      dimension: "presence",
      text: "I continue everyday activities on autopilot even when I intend to pay attention.",
      reverse: true,
    },
    {
      id: "pf34",
      dimension: "context",
      text: "I find it difficult to distinguish my current emotional state from my identity.",
      reverse: true,
    },
    {
      id: "pf35",
      dimension: "values",
      text: "My choices are guided so heavily by immediate approval that I lose track of my own priorities.",
      reverse: true,
    },
    {
      id: "pf36",
      dimension: "action",
      text: "I wait for ideal motivation before taking even a small step toward something important.",
      reverse: true,
    },
  ],
  dimensions: [
    {
      key: "acceptance",
      label: "Acceptance",
      blurb: "Making room for unwanted internal experiences without unnecessary struggle.",
      bands: [
        {
          min: 0,
          max: 35,
          label: "Lower",
          text: "Making room for discomfort may be difficult. Start with manageable experiences; acceptance does not require tolerating harm.",
        },
        {
          min: 36,
          max: 65,
          label: "Moderate",
          text: "You may be willing to experience some feelings while struggling against others. Notice when attempts to control feelings interfere with meaningful choices.",
        },
        {
          min: 66,
          max: 100,
          label: "Higher",
          text: "You report willingness to experience difficult feelings without making their disappearance a prerequisite for action. This can coexist with boundaries and practical problem-solving.",
        },
      ],
    },
    {
      key: "defusion",
      label: "Cognitive Defusion",
      blurb: "Recognizing thoughts as mental events rather than automatic instructions.",
      bands: [
        {
          min: 0,
          max: 35,
          label: "Lower",
          text: "Thoughts may feel compelling enough to narrow your choices. Try noticing a thought as something your mind is producing rather than a command.",
        },
        {
          min: 36,
          max: 65,
          label: "Moderate",
          text: "You may gain distance from some thoughts but become caught up in others under pressure. Notice when a thought becomes an instruction.",
        },
        {
          min: 66,
          max: 100,
          label: "Higher",
          text: "You report being able to notice thoughts without automatically organizing behavior around them. This does not mean dismissing evidence or legitimate concerns.",
        },
      ],
    },
    {
      key: "presence",
      label: "Present-Moment Awareness",
      blurb: "Flexibly returning attention to current experience.",
      bands: [
        {
          min: 0,
          max: 35,
          label: "Lower",
          text: "Attention may frequently become captured by memories, predictions or automatic routines. Brief sensory grounding may be a useful starting point.",
        },
        {
          min: 36,
          max: 65,
          label: "Moderate",
          text: "Your ability to return attention to the present may vary with context, fatigue and stress. Notice which environments support attention.",
        },
        {
          min: 66,
          max: 100,
          label: "Higher",
          text: "You report being able to reconnect with current experience when attention wanders. Planning and remembering can still be useful when chosen deliberately.",
        },
      ],
    },
    {
      key: "context",
      label: "Self-as-Context",
      blurb: "Taking perspective on experiences without reducing identity to their content.",
      bands: [
        {
          min: 0,
          max: 35,
          label: "Lower",
          text: "Current feelings or personal stories may strongly shape your sense of identity. Consider describing an experience without turning it into a permanent self-definition.",
        },
        {
          min: 36,
          max: 65,
          label: "Moderate",
          text: "You may retain perspective in some situations while identifying closely with painful experiences in others.",
        },
        {
          min: 66,
          max: 100,
          label: "Higher",
          text: "You report being able to notice changing experiences without treating them as exhaustive definitions of yourself. This is perspective-taking, not emotional detachment.",
        },
      ],
    },
    {
      key: "values",
      label: "Values Clarity",
      blurb: "Identifying personally meaningful directions for living.",
      bands: [
        {
          min: 0,
          max: 35,
          label: "Lower",
          text: "Personally meaningful directions may be difficult to identify. Exploring what you want to stand for in one area of life may help.",
        },
        {
          min: 36,
          max: 65,
          label: "Moderate",
          text: "Some values may be clear while others remain uncertain or conflict with competing demands. Values can evolve without requiring perfect certainty.",
        },
        {
          min: 66,
          max: 100,
          label: "Higher",
          text: "You report clarity about personally meaningful directions. Values are ongoing qualities of action rather than obligations to achieve particular outcomes.",
        },
      ],
    },
    {
      key: "action",
      label: "Committed Action",
      blurb: "Taking adaptable, feasible steps toward personally meaningful directions.",
      bands: [
        {
          min: 0,
          max: 35,
          label: "Lower",
          text: "Following through may be difficult when discomfort or obstacles arise. Consider one feasible step while accounting for resources, health and accessibility.",
        },
        {
          min: 36,
          max: 65,
          label: "Moderate",
          text: "You may sustain meaningful action in some areas while finding other commitments difficult. Flexible plans and realistic supports may help.",
        },
        {
          min: 66,
          max: 100,
          label: "Higher",
          text: "You report taking adaptable steps toward meaningful directions despite setbacks. Rest, changing course and seeking support can also be values-consistent actions.",
        },
      ],
    },
  ],
  scoreAnswers: (answers) => {
    const test = PSYCHOLOGICAL_FLEXIBILITY_TEST;
    const scores = scoreDimensions(test.items, test.scale, answers);
    const values = Object.values(scores);
    return values.length === test.dimensions.length
      ? { ...scores, overall: Math.round(values.reduce((a, b) => a + b, 0) / values.length) }
      : scores;
  },
  resultLabel: (s) =>
    (s["overall"] ?? 0) <= 35
      ? "Lower Psychological Flexibility"
      : (s["overall"] ?? 0) <= 65
        ? "Moderate Psychological Flexibility"
        : "Higher Psychological Flexibility",
  resultSummary: (s) =>
    `Your overall descriptive score is ${s["overall"]}/100. Consider the six processes separately: willingness, perspective, attention, values and action may vary independently. Flexibility does not require eliminating distress or ignoring real-world constraints.`,
  archetypeNote: () => ({
    slugs: [],
    text: "Consider these self-reported processes alongside other reflections without inferring a diagnosis or treatment outcome.",
  }),
  articleSlug: "acceptance-and-commitment-therapy-act",
  dossierPatch: (scores) => ({ assessmentResults: { "psychological-flexibility": scores } }),
};
