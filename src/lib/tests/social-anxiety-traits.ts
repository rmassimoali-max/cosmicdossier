import { scoreDimensions, type TestDef } from "./types";

export const SOCIAL_ANXIETY_TEST: TestDef = {
  slug: "social-anxiety-traits",
  name: "Social Anxiety Traits",
  category: "Sensitivity & Emotional Style",
  tagline: "Explore how fear of judgment shapes your social experiences.",
  metaDescription:
    "Explore four dimensions of social anxiety traits with a free, original 24-item educational reflection.",
  whatItMeasures:
    "Fear of negative evaluation, interaction anxiety, performance anxiety, and fear-driven avoidance. A preference for solitude is not itself social anxiety.",
  background:
    "Informed by research on social interaction anxiety, social phobia and cognitive models of social anxiety. These original items are not the SIAS or SPIN and have not been psychometrically validated.",
  citation:
    "Mattick, R. P., & Clarke, J. C. (1998). Development and validation of measures of social phobia scrutiny fear and social interaction anxiety. Behaviour Research and Therapy, 36(4), 455–470. doi:10.1016/S0005-7967(97)10031-6. Connor, K. M., et al. (2000). Psychometric properties of the Social Phobia Inventory (SPIN). British Journal of Psychiatry, 176, 379–386. doi:10.1192/bjp.176.4.379.",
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
    "Educational self-reflection only. Not a validated psychological test, diagnostic screen, or substitute for professional assessment or treatment. Scores and bands are descriptive, not clinical cutoffs or population norms. Consider cultural context, accessibility, actual threats, and personal preferences.",
  items: [
    {
      id: "sa1",
      dimension: "evaluation",
      text: "After a conversation, I search my memory for things that might have made me look foolish.",
    },
    {
      id: "sa2",
      dimension: "interaction",
      text: "Starting a conversation with someone unfamiliar makes me tense.",
    },
    {
      id: "sa3",
      dimension: "performance",
      text: "I become tense when I have to demonstrate a familiar skill while someone watches.",
    },
    {
      id: "sa4",
      dimension: "avoidance",
      text: "I decline invitations I would otherwise enjoy because I fear embarrassing myself.",
    },
    {
      id: "sa5",
      dimension: "evaluation",
      text: "A neutral expression from someone can make me wonder whether I have offended them.",
    },
    {
      id: "sa6",
      dimension: "interaction",
      text: "I struggle to concentrate on what someone says when I am worried about my own responses.",
    },
    {
      id: "sa7",
      dimension: "performance",
      text: "I worry about visible signs of nervousness when speaking to a group.",
    },
    {
      id: "sa8",
      dimension: "avoidance",
      text: "I rely on my phone during social gatherings to avoid potentially awkward exchanges.",
    },
    {
      id: "sa9",
      dimension: "evaluation",
      text: "I worry that small social mistakes will change how people see me.",
    },
    {
      id: "sa10",
      dimension: "interaction",
      text: "I feel nervous when a casual conversation has an unexpected silence.",
    },
    {
      id: "sa11",
      dimension: "performance",
      text: "Being asked to introduce myself in front of others makes me apprehensive.",
    },
    {
      id: "sa12",
      dimension: "avoidance",
      text: "I rehearse simple remarks repeatedly to reduce the chance of sounding foolish.",
    },
    {
      id: "sa13",
      dimension: "evaluation",
      text: "I find it difficult to express an opinion when others might disapprove.",
    },
    {
      id: "sa14",
      dimension: "interaction",
      text: "Joining an ongoing group conversation feels intimidating even when I want to participate.",
    },
    {
      id: "sa15",
      dimension: "performance",
      text: "I find it harder to perform a routine task when I feel that others are assessing me.",
    },
    {
      id: "sa16",
      dimension: "avoidance",
      text: "I leave interactions earlier than I want to because I fear being judged.",
    },
    {
      id: "sa17",
      dimension: "evaluation",
      text: "I can tolerate someone forming an unfavorable impression of me.",
      reverse: true,
    },
    {
      id: "sa18",
      dimension: "interaction",
      text: "I can ask an unfamiliar person a simple question without much apprehension.",
      reverse: true,
    },
    {
      id: "sa19",
      dimension: "performance",
      text: "I can explain something I know well while several people listen without much fear.",
      reverse: true,
    },
    {
      id: "sa20",
      dimension: "avoidance",
      text: "I can attend an activity I value even when I expect some social nervousness.",
      reverse: true,
    },
    {
      id: "sa21",
      dimension: "evaluation",
      text: "I can let a minor awkward moment pass without questioning my worth.",
      reverse: true,
    },
    {
      id: "sa22",
      dimension: "interaction",
      text: "I can enjoy an unplanned conversation without needing to rehearse my responses.",
      reverse: true,
    },
    {
      id: "sa23",
      dimension: "performance",
      text: "I can recover from losing my train of thought while speaking in front of others.",
      reverse: true,
    },
    {
      id: "sa24",
      dimension: "avoidance",
      text: "I can allow myself to speak naturally without carefully controlling every word.",
      reverse: true,
    },
  ],
  dimensions: [
    {
      key: "evaluation",
      label: "Fear of Negative Evaluation",
      blurb: "Concern about how others interpret your behavior.",
      bands: [
        {
          min: 0,
          max: 35,
          label: "Low",
          text: "Other people's opinions may matter without dominating your attention. Notice when feedback is useful rather than assuming all concern is unnecessary.",
        },
        {
          min: 36,
          max: 65,
          label: "Moderate",
          text: "You may monitor impressions more closely in unfamiliar or important relationships. Consider separating observable feedback from predictions about what others think.",
        },
        {
          min: 66,
          max: 100,
          label: "Elevated",
          text: "Anticipated criticism may occupy substantial attention before or after interactions. Consider whether your conclusions reflect actual feedback or feared possibilities.",
        },
      ],
    },
    {
      key: "interaction",
      label: "Social Interaction Anxiety",
      blurb: "Discomfort during ordinary interpersonal exchanges.",
      bands: [
        {
          min: 0,
          max: 35,
          label: "Low",
          text: "Ordinary exchanges may feel manageable even if you prefer limited social contact.",
        },
        {
          min: 36,
          max: 65,
          label: "Moderate",
          text: "Some exchanges may feel comfortable while others demand extra mental effort. Notice which contexts increase tension.",
        },
        {
          min: 66,
          max: 100,
          label: "Elevated",
          text: "Anxiety may interfere with spontaneous conversation even when connection is desired. Small, voluntary interactions in supportive settings may be useful practice.",
        },
      ],
    },
    {
      key: "performance",
      label: "Performance Anxiety",
      blurb: "Anxiety when attention is directed toward your actions.",
      bands: [
        {
          min: 0,
          max: 35,
          label: "Low",
          text: "Being observed may not substantially disrupt your usual abilities.",
        },
        {
          min: 36,
          max: 65,
          label: "Moderate",
          text: "Evaluative situations may increase tension, especially when the stakes feel high. Distinguish preparation from attempts to eliminate all uncertainty.",
        },
        {
          min: 66,
          max: 100,
          label: "Elevated",
          text: "Being watched or evaluated may make familiar tasks unusually demanding. Consider gradual practice in manageable settings rather than forcing overwhelming exposure.",
        },
      ],
    },
    {
      key: "avoidance",
      label: "Avoidance and Safety Behaviors",
      blurb: "Actions intended to prevent feared social outcomes.",
      bands: [
        {
          min: 0,
          max: 35,
          label: "Low",
          text: "Fear may rarely dictate whether or how you participate. Choosing solitude for enjoyment is distinct from avoidance.",
        },
        {
          min: 36,
          max: 65,
          label: "Moderate",
          text: "Protective habits may help you manage discomfort in some settings. Notice whether they also limit experiences you value.",
        },
        {
          min: 66,
          max: 100,
          label: "Elevated",
          text: "Fear-related avoidance or protective habits may restrict desired activities. If this pattern causes persistent distress or impairment, professional support may help.",
        },
      ],
    },
  ],
  scoreAnswers: (answers) => {
    const test = SOCIAL_ANXIETY_TEST;
    const scores = scoreDimensions(test.items, test.scale, answers);
    const values = Object.values(scores);
    return values.length === test.dimensions.length
      ? { ...scores, overall: Math.round(values.reduce((a, b) => a + b, 0) / values.length) }
      : scores;
  },
  resultLabel: (s) =>
    (s["overall"] ?? 0) <= 35
      ? "Low Social Anxiety Traits"
      : (s["overall"] ?? 0) <= 65
        ? "Moderate Social Anxiety Traits"
        : "Elevated Social Anxiety Traits",
  resultSummary: (s) =>
    `Your overall descriptive score is ${s["overall"]}/100. Explore the four dimensions individually; this score does not establish social anxiety disorder or distinguish its possible causes.`,
  archetypeNote: () => ({
    slugs: [],
    text: "Consider these self-reported patterns alongside your other reflections without equating social fear with introversion or a diagnosis.",
  }),
  dossierPatch: (scores) => ({ assessmentResults: { "social-anxiety-traits": scores } }),
};
