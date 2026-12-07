import { scoreDimensions, type TestDef } from "./types";

const dimensions = [
  [
    "mistakes",
    "Concern over Mistakes",
    "Emotional and self-evaluative reactions to errors.",
    [
      "A small error can overshadow everything I did well.",
      "I feel ashamed when my work falls short of my own expectations.",
      "I dwell on mistakes long after I have corrected them.",
      "I interpret ordinary setbacks as evidence that I am inadequate.",
      "I can acknowledge an error without attacking my character.",
      "I can appreciate good work even when it contains imperfections.",
    ],
  ],
  [
    "doubts",
    "Doubts about Actions",
    "Difficulty trusting decisions and completed work.",
    [
      "I revisit completed tasks because I suspect I overlooked something.",
      "I struggle to decide when my work is ready to submit.",
      "I repeatedly reconsider choices even when no new information appears.",
      "I delay finishing tasks because I cannot feel certain about the result.",
      "I can stop reviewing a task once reasonable checks are complete.",
      "I generally trust decisions made with sufficient information.",
    ],
  ],
  [
    "standards",
    "Personal Standards",
    "Preference for demanding personal goals.",
    [
      "I choose challenging goals even when easier ones would suffice.",
      "I enjoy developing skills beyond what is required.",
      "I set demanding targets for projects that matter to me.",
      "I seek opportunities to improve work that is already satisfactory.",
      "Meeting basic requirements is usually enough for my personal goals.",
      "I rarely aim beyond the level of performance expected of me.",
    ],
  ],
  [
    "organization",
    "Organization",
    "Preference for structure and orderly routines.",
    [
      "I prefer to arrange materials before beginning a task.",
      "I enjoy creating systems that keep responsibilities organized.",
      "I like having a clear sequence of steps for complex projects.",
      "I prefer keeping my workspace arranged consistently.",
      "I am comfortable working without a particular organizational system.",
      "I rarely feel a need to arrange my belongings in a specific way.",
    ],
  ],
  [
    "expectations",
    "Perceived Parental Expectations",
    "Remembered pressure to meet caregiver standards.",
    [
      "Growing up, I felt expected to achieve beyond ordinary requirements.",
      "I sensed that my caregivers had demanding plans for my future.",
      "I felt pressure to excel in activities important to my caregivers.",
      "I believed my caregivers expected exceptional performance from me.",
      "My caregivers generally accepted goals that I chose for myself.",
      "Growing up, ordinary effort seemed sufficient to my caregivers.",
    ],
  ],
  [
    "criticism",
    "Perceived Parental Criticism",
    "Remembered disapproval in response to perceived shortcomings.",
    [
      "Growing up, I felt that my errors attracted more attention than my efforts.",
      "I remember criticism when my achievements fell short of expectations.",
      "I worried about being judged by caregivers after making mistakes.",
      "I felt that disappointing results changed how caregivers treated me.",
      "My caregivers generally responded to my mistakes with understanding.",
      "I felt accepted by caregivers even when my performance was disappointing.",
    ],
  ],
] as const;

export function perfectionismReflection(scores: Record<string, number>): string {
  const high = (key: string) => (scores[key] ?? 0) >= 66;
  const low = (key: string) => (scores[key] ?? 100) <= 35;
  const notes: string[] = [];
  if (high("standards") && low("mistakes") && low("doubts"))
    notes.push(
      "Demanding goals coexist with relatively little reported self-criticism or doubt, suggesting flexible striving in these responses.",
    );
  if (high("standards") && (high("mistakes") || high("doubts")))
    notes.push(
      "Demanding goals coexist with reported self-criticism or doubt. Notice when striving supports learning and when it interferes with completion or rest.",
    );
  if (high("mistakes") && high("doubts"))
    notes.push(
      "Concern about errors and difficulty trusting completed work may reinforce repeated review or hesitation.",
    );
  if (high("expectations") && high("criticism"))
    notes.push(
      "You recall both demanding caregiver expectations and criticism. These perceptions offer developmental context, not proof of causation.",
    );
  return (
    notes.join(" ") ||
    "Consider the dimensions separately: high standards and organization alone do not establish distress or impairment."
  );
}

export const PERFECTIONISM_TEST: TestDef = {
  slug: "perfectionism",
  name: "Multidimensional Perfectionism",
  category: "Sensitivity & Emotional Style",
  tagline: "Explore the difference between striving and self-critical pressure.",
  whatItMeasures:
    "Six independent self-reported dimensions of perfectionistic tendencies and remembered caregiver experiences.",
  background:
    "Inspired by Frost and colleagues' multidimensional model. These original items are not the validated Frost Multidimensional Perfectionism Scale. For childhood items, consider your primary caregivers; if these experiences cannot be meaningfully rated, this questionnaire may not suit you.",
  citation:
    "Frost, R. O., Marten, P., Lahart, C., & Rosenblate, R. (1990). The dimensions of perfectionism. Cognitive Therapy and Research, 14, 449–468. doi:10.1007/BF01172967.",
  minutes: "~6–8 minutes",
  scale: {
    min: 1,
    max: 5,
    labels: ["Strongly disagree", "Disagree", "Neutral", "Agree", "Strongly agree"],
  },
  disclaimer:
    "Educational reflection only. This original questionnaire has not been psychometrically validated. Scores are descriptive, not norms, diagnoses or clinical cutoffs. Remembered caregiver experiences do not establish objective events or causation.",
  items: Array.from({ length: 6 }, (_, i) =>
    dimensions.map(([key, , , items]) => ({
      id: `pf-${key}-${i + 1}`,
      dimension: key,
      text: items[i]!,
      reverse: i >= 4,
    })),
  ).flat(),
  dimensions: dimensions.map(([key, label, blurb]) => ({
    key,
    label,
    blurb,
    bands: [
      {
        min: 0,
        max: 35,
        label: "Lower endorsement",
        text: `You report relatively little of this pattern: ${blurb} Consider context rather than treating a low score as inherently better.`,
      },
      {
        min: 36,
        max: 65,
        label: "Mixed endorsement",
        text: `Your responses suggest this pattern varies by situation: ${blurb} Reflect on when it becomes helpful or difficult.`,
      },
      {
        min: 66,
        max: 100,
        label: "Higher endorsement",
        text: `You report substantial endorsement of this pattern: ${blurb} Consider its impact on daily life; endorsement alone does not establish impairment.`,
      },
    ],
  })),
  scoreAnswers: (answers) => {
    const test = PERFECTIONISM_TEST;
    if (
      test.items.some(
        ({ id }) => !Number.isInteger(answers[id]) || answers[id]! < 1 || answers[id]! > 5,
      )
    )
      return {};
    return scoreDimensions(test.items, test.scale, answers);
  },
  resultSummary: perfectionismReflection,
  archetypeNote: () => ({
    slugs: [],
    text: "Read these dimensions alongside other assessments without inferring a diagnosis.",
  }),
  dossierPatch: (scores) => ({ assessmentResults: { perfectionism: scores } }),
};
