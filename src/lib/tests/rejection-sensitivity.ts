import { scoreDimensions, type TestDef, type Band } from "./types";

const scenarios = [
  "You send a friend a message about something important, and several hours pass without a reply.",
  "You suggest a weekend activity to someone you are dating, and they say they need to check their plans.",
  "You share an opinion at a gathering and the conversation moves on without a response.",
  "A relative gives a brief answer when you ask to spend time together.",
  "You invite a coworker to lunch and they hesitate before answering.",
  "You tell a close friend about a personal difficulty and they become quiet.",
  "Someone you recently met cancels a planned outing without suggesting another date.",
  "You notice friends discussing an event you had not heard about.",
  "You ask a partner for more time together and they request time to think.",
  "You submit work for feedback and receive a short message asking to discuss it later.",
  "You offer help to a family member and they decline without explanation.",
  "You join a group conversation and someone changes the subject shortly afterward.",
  "You ask a friend whether something is bothering them and they say they are tired.",
  "You suggest reconnecting with an old acquaintance and receive a noncommittal reply.",
  "You express a preference that differs from your partner's and they pause.",
  "You greet someone you know and they seem distracted.",
  "You ask a trusted person for a small favor and they say they may be busy.",
  "You share a creative project with someone whose opinion matters and they offer little immediate feedback.",
];

const bands = (low: string, middle: string, high: string): Band[] => [
  { min: 0, max: 35, label: "Lower", text: low },
  { min: 36, max: 65, label: "Middle range", text: middle },
  { min: 66, max: 100, label: "Higher", text: high },
];

export const REJECTION_SENSITIVITY_TEST: TestDef = {
  slug: "rejection-sensitivity",
  name: "Rejection Sensitivity",
  category: "Relationships & Attachment",
  tagline: "Explore how you anticipate and emotionally respond to possible rejection.",
  metaDescription:
    "Explore rejection concern and expectancy with 18 original interpersonal scenarios and private, descriptive results.",
  whatItMeasures:
    "Concern about possible rejection and expectations of rejection in ambiguous interpersonal situations.",
  background:
    "Inspired by the expectancy-value model of rejection sensitivity. These original scenarios are not the validated RSQ or Adult RSQ. Scores describe self-reported reactions, not actual rejection probability.",
  citation:
    "Downey, G., & Feldman, S. I. (1996). Implications of rejection sensitivity for intimate relationships. Journal of Personality and Social Psychology, 70(6), 1327–1343. doi:10.1037/0022-3514.70.6.1327.",
  minutes: "~6–8 minutes",
  disclaimer:
    "Educational self-reflection only. This original questionnaire has not been psychometrically validated. Scores and bands are descriptive, not percentiles, diagnoses or clinical cutoffs. Actual experiences of exclusion and discrimination matter.",
  scale: {
    min: 1,
    max: 6,
    labels: ["Not at all", "Slightly", "Somewhat", "Moderately", "Very", "Extremely"],
  },
  items: scenarios.flatMap((scenario, i) => [
    {
      id: `rs${i + 1}c`,
      dimension: "concern",
      text: `${scenario} How concerned would you feel about being rejected?`,
    },
    {
      id: `rs${i + 1}e`,
      dimension: "expectancy",
      text: `${scenario} How strongly would you expect this to mean rejection?`,
    },
  ]),
  dimensions: [
    {
      key: "concern",
      label: "Rejection Concern",
      blurb: "Emotional concern about possible rejection.",
      bands: bands(
        "Possible rejection may evoke relatively little reported concern. This does not establish emotional security or rule out protective distancing.",
        "Concern may vary with the relationship and the importance of the situation. Notice which contexts make ambiguity harder to tolerate.",
        "Possible rejection may carry considerable emotional weight. Distinguish the feeling of threat from evidence about another person's intentions; actual unsafe relationships also deserve attention.",
      ),
    },
    {
      key: "expectancy",
      label: "Rejection Expectancy",
      blurb: "Anticipating rejection when interpersonal signals are ambiguous.",
      bands: bands(
        "You report relatively little expectation of rejection in these scenarios. This does not mean that rejection never occurs.",
        "Your expectations may vary across situations. Consider what information supports each interpretation and what remains unknown.",
        "You report frequently anticipating rejection in ambiguous situations. This may reflect experience or current context; it does not establish that your expectations are inaccurate.",
      ),
    },
    {
      key: "overall",
      label: "Combined Rejection Sensitivity",
      blurb:
        "Average of the paired concern and expectancy products, normalized to the possible range.",
      bands: bands(
        "Concern and expectancy rarely combine at the upper end of this questionnaire. Review both dimensions separately to understand your pattern.",
        "Concern and expectancy combine to a varying degree. Explore which situations produce both emotional concern and anticipated rejection.",
        "Concern and expectancy often coincide at higher levels. Consider how this combination relates to your choices, communication and boundaries, without assuming a diagnosis.",
      ),
    },
  ],
  scoreAnswers: (answers) => {
    const test = REJECTION_SENSITIVITY_TEST;
    if (
      test.items.some(
        ({ id }) => !Number.isInteger(answers[id]) || answers[id]! < 1 || answers[id]! > 6,
      )
    )
      return {};
    const scores = scoreDimensions(test.items, test.scale, answers);
    const mean =
      scenarios.reduce((sum, _, i) => sum + answers[`rs${i + 1}c`]! * answers[`rs${i + 1}e`]!, 0) /
      scenarios.length;
    return { ...scores, overall: Math.round(((mean - 1) / 35) * 100) };
  },
  resultSummary: (s) =>
    `Your combined descriptive score is ${s["overall"]}/100. Concern and expectancy are distinct: a person can anticipate rejection without reporting strong distress, or feel distressed while expecting acceptance. These scores do not establish attachment style, trauma history or a mental health condition.`,
  archetypeNote: () => ({
    slugs: [],
    text: "Consider these patterns alongside attachment and uncertainty reflections, without inferring causes or diagnoses.",
  }),
  dossierPatch: (scores) => ({ assessmentResults: { "rejection-sensitivity": scores } }),
};
