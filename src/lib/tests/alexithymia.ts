import { scoreDimensions, type TestDef } from "./types";

export const ALEXITHYMIA_TEST: TestDef = {
  slug: "alexithymia",
  name: "Alexithymia",
  category: "Sensitivity & Emotional Style",
  tagline: "Explore how you recognize, describe and attend to your feelings.",
  metaDescription:
    "Explore three dimensions of alexithymic traits with a free, original 24-item educational reflection.",
  whatItMeasures:
    "Difficulty identifying feelings, difficulty describing feelings, and externally oriented thinking. These traits do not imply an absence of emotions or empathy.",
  background:
    "Informed by the three-factor Toronto Alexithymia Scale framework. This questionnaire uses original items, is not the TAS-20, and has not been psychometrically validated.",
  citation:
    "Bagby, R. M., Parker, J. D. A., & Taylor, G. J. (1994). The twenty-item Toronto Alexithymia Scale—I. Item selection and cross-validation of the factor structure. Journal of Psychosomatic Research, 38(1), 23–32. doi:10.1016/0022-3999(94)90005-1.",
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
    "Educational self-reflection only. Not a validated psychological test, diagnostic screen, or substitute for professional assessment or treatment. Scores and bands are descriptive, not population norms or clinical cutoffs. Language, culture, stress, communication preferences and neurodevelopmental differences may influence responses.",
  items: [
    {
      id: "al1",
      dimension: "identifying",
      text: "I notice that something has affected me emotionally before I can tell what I am feeling.",
    },
    {
      id: "al2",
      dimension: "describing",
      text: "Even when I know what I feel, I struggle to put it into words.",
    },
    {
      id: "al3",
      dimension: "external",
      text: "When reflecting on my day, I focus on what happened rather than how I felt.",
    },
    {
      id: "al4",
      dimension: "identifying",
      text: "When several emotions arise together, I struggle to distinguish them.",
    },
    {
      id: "al5",
      dimension: "describing",
      text: "When someone asks how I feel, I often give a vague answer because precise words are difficult to find.",
    },
    {
      id: "al6",
      dimension: "external",
      text: "I tend to consider practical details before exploring my emotional response to an experience.",
    },
    {
      id: "al7",
      dimension: "identifying",
      text: "I sometimes cannot tell whether my physical tension reflects an emotion or something else.",
    },
    {
      id: "al8",
      dimension: "describing",
      text: "I find it easier to explain what happened than to describe how it affected me emotionally.",
    },
    {
      id: "al9",
      dimension: "external",
      text: "When resolving a disagreement, my attention naturally goes to the sequence of events rather than my feelings.",
    },
    {
      id: "al10",
      dimension: "identifying",
      text: "After an upsetting event, I need considerable time to understand my emotional reaction.",
    },
    {
      id: "al11",
      dimension: "describing",
      text: "My attempts to describe feelings sometimes fail to capture what I experience.",
    },
    {
      id: "al12",
      dimension: "external",
      text: "I rarely examine how an ordinary experience has affected my mood.",
    },
    {
      id: "al13",
      dimension: "identifying",
      text: "I know that my mood has changed but cannot readily identify the feeling involved.",
    },
    {
      id: "al14",
      dimension: "describing",
      text: "I struggle to explain subtle differences between my emotional reactions.",
    },
    {
      id: "al15",
      dimension: "external",
      text: "When making sense of a difficult experience, I concentrate mainly on its observable facts.",
    },
    {
      id: "al16",
      dimension: "identifying",
      text: "When I feel unsettled, I struggle to distinguish fear from sadness or anger.",
    },
    {
      id: "al17",
      dimension: "describing",
      text: "When I want to share an emotional experience, I have difficulty finding a starting point.",
    },
    {
      id: "al18",
      dimension: "external",
      text: "I tend to move on from completed tasks without considering their emotional impact.",
    },
    {
      id: "al19",
      dimension: "identifying",
      text: "I can usually identify which emotion is influencing my reaction.",
      reverse: true,
    },
    {
      id: "al20",
      dimension: "describing",
      text: "I can usually find words that accurately convey my feelings.",
      reverse: true,
    },
    {
      id: "al21",
      dimension: "external",
      text: "I regularly make room to reflect on my emotional reactions to everyday events.",
      reverse: true,
    },
    {
      id: "al22",
      dimension: "identifying",
      text: "I can distinguish between different feelings even when they occur together.",
      reverse: true,
    },
    {
      id: "al23",
      dimension: "describing",
      text: "I can explain the emotional impact of an event when I choose to share it.",
      reverse: true,
    },
    {
      id: "al24",
      dimension: "external",
      text: "Understanding my internal response is a natural part of how I reflect on experiences.",
      reverse: true,
    },
  ],
  dimensions: [
    {
      key: "identifying",
      label: "Difficulty Identifying Feelings",
      blurb: "Recognizing and differentiating your own emotional states.",
      bands: [
        {
          min: 0,
          max: 35,
          label: "Low",
          text: "You report relatively little difficulty recognizing and differentiating feelings. Emotional clarity can still vary with stress and context.",
        },
        {
          min: 36,
          max: 65,
          label: "Moderate",
          text: "Some emotions may be recognizable while others remain unclear, particularly during complex or stressful experiences. Noticing bodily sensations and the circumstances around them may provide useful clues.",
        },
        {
          min: 66,
          max: 100,
          label: "Elevated",
          text: "You may often recognize that something is happening internally without being able to identify the emotion. This does not imply an absence of feeling. A gradual approach to naming sensations, situations and possible emotions may be useful.",
        },
      ],
    },
    {
      key: "describing",
      label: "Difficulty Describing Feelings",
      blurb: "Finding language that communicates your emotional experience.",
      bands: [
        {
          min: 0,
          max: 35,
          label: "Low",
          text: "You report being able to find language for feelings when you wish to communicate them. This does not require frequent disclosure.",
        },
        {
          min: 36,
          max: 65,
          label: "Moderate",
          text: "You may find some feelings easier to describe than others. Taking time to write or reflect before communicating may help when words are elusive.",
        },
        {
          min: 66,
          max: 100,
          label: "Elevated",
          text: "Finding words for internal experiences may frequently be difficult, even when you want to communicate them. This is distinct from choosing privacy or lacking empathy. Alternative forms of expression may be helpful.",
        },
      ],
    },
    {
      key: "external",
      label: "Externally Oriented Thinking",
      blurb:
        "A tendency to focus attention on concrete events rather than internal emotional experience.",
      bands: [
        {
          min: 0,
          max: 35,
          label: "Low",
          text: "You report a tendency to include internal emotional experience in your reflections. This can coexist with practical thinking.",
        },
        {
          min: 36,
          max: 65,
          label: "Moderate",
          text: "Your attention may alternate between concrete details and internal experiences depending on the situation. Neither approach is inherently superior.",
        },
        {
          min: 66,
          max: 100,
          label: "Elevated",
          text: "Your reflections may emphasize observable events and practical details over emotional exploration. This can be useful in many contexts and does not establish emotional impairment. Consider whether greater attention to feelings would serve your goals.",
        },
      ],
    },
  ],
  scoreAnswers: (answers) => {
    const test = ALEXITHYMIA_TEST;
    const scores = scoreDimensions(test.items, test.scale, answers);
    const values = Object.values(scores);
    return values.length === test.dimensions.length
      ? { ...scores, overall: Math.round(values.reduce((a, b) => a + b, 0) / values.length) }
      : scores;
  },
  resultLabel: (s) =>
    (s["overall"] ?? 0) <= 35
      ? "Low Alexithymic Traits"
      : (s["overall"] ?? 0) <= 65
        ? "Moderate Alexithymic Traits"
        : "Elevated Alexithymic Traits",
  resultSummary: (s) =>
    `Your overall descriptive score is ${s["overall"]}/100. Explore each dimension separately: recognizing feelings, communicating them and directing attention inward are distinct processes. This result does not establish a diagnosis, cause, or level of empathy.`,
  archetypeNote: () => ({
    slugs: [],
    text: "Consider emotional recognition and expression alongside your other self-reported traits without assuming that any one pattern causes another.",
  }),
  dossierPatch: (scores) => ({ assessmentResults: { alexithymia: scores } }),
};
