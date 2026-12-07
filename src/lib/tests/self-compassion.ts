import { scoreDimensions, type TestDef } from "./types";

export const SELF_COMPASSION_TEST: TestDef = {
  slug: "self-compassion",
  name: "Self-Compassion",
  category: "Sensitivity & Emotional Style",
  tagline: "Explore how you relate to yourself when life gets difficult.",
  metaDescription:
    "Explore six components of self-compassion with a free, original 24-item educational reflection.",
  whatItMeasures:
    "Self-kindness, self-judgment, common humanity, isolation, mindfulness and overidentification. Compassionate and uncompassionate responses are reported separately.",
  background:
    "Informed by Kristin Neff's six-component self-compassion framework. This questionnaire contains original items and is not the validated Self-Compassion Scale. It has not been psychometrically validated.",
  citation:
    "Neff, K. D. (2003). The development and validation of a scale to measure self-compassion. Self and Identity, 2(3), 223–250. doi:10.1080/15298860309027.",
  minutes: "~4 minutes",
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
    "Educational self-reflection only. Not a validated psychological test, diagnostic screen, or substitute for professional assessment or treatment. Bands are descriptive, not clinical cutoffs or population norms.",
  items: [
    {
      id: "sc1",
      dimension: "kindness",
      text: "When I disappoint myself, I try to respond with patience.",
    },
    {
      id: "sc2",
      dimension: "judgment",
      text: "I speak to myself harshly when I fail to meet my expectations.",
    },
    {
      id: "sc3",
      dimension: "humanity",
      text: "When I struggle, I remember that other people also face difficult periods.",
    },
    {
      id: "sc4",
      dimension: "isolation",
      text: "When I fail at something, I feel separated from people who seem to be managing well.",
    },
    {
      id: "sc5",
      dimension: "mindfulness",
      text: "I can notice painful feelings without immediately trying to explain them away.",
    },
    {
      id: "sc6",
      dimension: "overidentification",
      text: "When something goes wrong, my attention becomes consumed by what happened.",
    },
    {
      id: "sc7",
      dimension: "kindness",
      text: "I allow myself time to recover after a difficult experience.",
    },
    {
      id: "sc8",
      dimension: "judgment",
      text: "I treat my mistakes as evidence that I am inadequate.",
    },
    {
      id: "sc9",
      dimension: "humanity",
      text: "I recognize that capable people can make mistakes.",
    },
    {
      id: "sc10",
      dimension: "isolation",
      text: "My difficulties can make me feel as though nobody else struggles in quite the same way.",
    },
    {
      id: "sc11",
      dimension: "mindfulness",
      text: "I can acknowledge disappointment while keeping the rest of my situation in view.",
    },
    {
      id: "sc12",
      dimension: "overidentification",
      text: "A painful thought about myself can overshadow everything else I know about myself.",
    },
    {
      id: "sc13",
      dimension: "kindness",
      text: "When I notice a personal weakness, I can still treat myself with respect.",
    },
    {
      id: "sc14",
      dimension: "judgment",
      text: "I become impatient with myself for needing help.",
    },
    {
      id: "sc15",
      dimension: "humanity",
      text: "I can see my limitations as part of being human.",
    },
    {
      id: "sc16",
      dimension: "isolation",
      text: "When I feel inadequate, I focus on how much easier life appears for others.",
    },
    {
      id: "sc17",
      dimension: "mindfulness",
      text: "When upset, I try to notice what I am experiencing before reacting.",
    },
    {
      id: "sc18",
      dimension: "overidentification",
      text: "When I feel ashamed, it becomes difficult to imagine feeling differently later.",
    },
    {
      id: "sc19",
      dimension: "kindness",
      text: "I offer myself encouragement when progress is slower than expected.",
    },
    {
      id: "sc20",
      dimension: "judgment",
      text: "I feel that being understanding toward myself after a mistake would be letting myself off too easily.",
    },
    {
      id: "sc21",
      dimension: "humanity",
      text: "When my plans fall apart, I remember that setbacks are not unique to me.",
    },
    {
      id: "sc22",
      dimension: "isolation",
      text: "During setbacks, I feel like an outsider among people who have their lives together.",
    },
    {
      id: "sc23",
      dimension: "mindfulness",
      text: "I can recognize an uncomfortable emotion without deciding that it defines my whole day.",
    },
    {
      id: "sc24",
      dimension: "overidentification",
      text: "I repeatedly revisit upsetting details even when doing so no longer helps me understand them.",
    },
  ],
  dimensions: [
    {
      key: "kindness",
      label: "Self-Kindness",
      blurb: "Responding to personal difficulty with warmth.",
      bands: [
        {
          min: 0,
          max: 35,
          label: "Low",
          text: "You may find it difficult to offer yourself warmth when struggling. Try identifying what a supportive response would sound like.",
        },
        {
          min: 36,
          max: 65,
          label: "Moderate",
          text: "You may respond kindly in some circumstances but become harsher under pressure. Notice what changes your response.",
        },
        {
          min: 66,
          max: 100,
          label: "Elevated",
          text: "You report a tendency to respond to difficulty with care while acknowledging what needs attention.",
        },
      ],
    },
    {
      key: "judgment",
      label: "Self-Judgment",
      blurb: "Harsh evaluation of personal shortcomings.",
      bands: [
        {
          min: 0,
          max: 35,
          label: "Low",
          text: "You report relatively little harsh self-evaluation; accountability can coexist with kindness.",
        },
        {
          min: 36,
          max: 65,
          label: "Moderate",
          text: "Self-criticism may become more pronounced when expectations are unmet. Distinguish useful feedback from attacks on your worth.",
        },
        {
          min: 66,
          max: 100,
          label: "Elevated",
          text: "Harsh internal criticism may be a frequent response to setbacks. Consider describing what happened without assigning a global judgment to yourself.",
        },
      ],
    },
    {
      key: "humanity",
      label: "Common Humanity",
      blurb: "Recognizing difficulty as part of shared human experience.",
      bands: [
        {
          min: 0,
          max: 35,
          label: "Low",
          text: "It may be difficult to place personal struggles within a broader human context.",
        },
        {
          min: 36,
          max: 65,
          label: "Moderate",
          text: "You may recognize shared vulnerability more readily in some situations than others.",
        },
        {
          min: 66,
          max: 100,
          label: "Elevated",
          text: "You often recognize that imperfection and difficulty are shared human experiences without minimizing your own pain.",
        },
      ],
    },
    {
      key: "isolation",
      label: "Isolation",
      blurb: "Feeling uniquely alone in personal difficulty.",
      bands: [
        {
          min: 0,
          max: 35,
          label: "Low",
          text: "Personal difficulty may not routinely produce a sense of being uniquely deficient or alone.",
        },
        {
          min: 36,
          max: 65,
          label: "Moderate",
          text: "Setbacks may sometimes amplify feelings of separation. Remember that others' visible successes reveal little about their private struggles.",
        },
        {
          min: 66,
          max: 100,
          label: "Elevated",
          text: "Difficulty may frequently feel isolating. Safe connection or hearing others describe similar experiences may help broaden your perspective.",
        },
      ],
    },
    {
      key: "mindfulness",
      label: "Mindfulness",
      blurb: "Acknowledging difficult feelings with balanced attention.",
      bands: [
        {
          min: 0,
          max: 35,
          label: "Low",
          text: "Balanced attention may be difficult when emotions are intense. Briefly naming what you feel may be a useful starting point.",
        },
        {
          min: 36,
          max: 65,
          label: "Moderate",
          text: "You may maintain perspective in some situations while finding it harder during intense distress.",
        },
        {
          min: 66,
          max: 100,
          label: "Elevated",
          text: "You report being able to acknowledge difficult feelings while retaining a broader perspective.",
        },
      ],
    },
    {
      key: "overidentification",
      label: "Overidentification",
      blurb: "Becoming absorbed in distressing thoughts and feelings.",
      bands: [
        {
          min: 0,
          max: 35,
          label: "Low",
          text: "You report relatively little absorption in distressing thoughts, though difficult feelings may still arise.",
        },
        {
          min: 36,
          max: 65,
          label: "Moderate",
          text: "Some experiences may capture your attention more strongly than others. Notice when reflection turns into repetitive dwelling.",
        },
        {
          min: 66,
          max: 100,
          label: "Elevated",
          text: "Distressing thoughts or feelings may dominate your attention during setbacks. Gentle grounding and shifting attention to a manageable activity may help restore perspective.",
        },
      ],
    },
  ],
  scoreAnswers: (answers) => {
    const test = SELF_COMPASSION_TEST;
    const scores = scoreDimensions(test.items, test.scale, answers);
    const negative = new Set(["judgment", "isolation", "overidentification"]);
    const values = Object.entries(scores).map(([key, value]) =>
      negative.has(key) ? 100 - value : value,
    );
    return values.length === test.dimensions.length
      ? { ...scores, overall: Math.round(values.reduce((a, b) => a + b, 0) / values.length) }
      : scores;
  },
  resultLabel: (s) =>
    (s["overall"] ?? 0) <= 35
      ? "Lower Self-Compassion"
      : (s["overall"] ?? 0) <= 65
        ? "Mixed Self-Compassion"
        : "Higher Self-Compassion",
  resultSummary: (s) =>
    `Your overall descriptive score is ${s["overall"]}/100. Higher self-kindness, common humanity and mindfulness increase this composite; higher self-judgment, isolation and overidentification decrease it. Individual dimensions retain their original direction. The composite is an educational summary, not a validated scale score.`,
  archetypeNote: () => ({
    slugs: [],
    text: "Self-compassion can coexist with accountability, boundaries and personal growth. Consider each dimension in context.",
  }),
  dossierPatch: (scores) => ({ assessmentResults: { "self-compassion": scores } }),
};
