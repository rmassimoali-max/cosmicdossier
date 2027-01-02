import { AGREE_5, buildDims, type DimSpec } from "./build";
import { bandFor, scoreDimensions, type TestDef } from "./types";

export const MACHIAVELLIAN_STRATEGY_SLUG = "machiavellian-strategy";
export const MACHIAVELLIAN_STRATEGY_NAME = "Machiavellian Strategy & Social Chess Inventory";
export const STRATEGY_DISCLAIMER =
  "Unvalidated educational self-report; not diagnostic. Percentages describe the possible score range, not population percentiles.";

// Original statements written for this inventory, not adapted from Mach-IV, SD3 or MPPS.
// Each dimension has three forward and three reverse-keyed items.
const dimensionsSpec = [
  {
    key: "cynical_worldview",
    label: "Cynical Worldview",
    blurb: "Expectations about competition, reciprocity and unstated personal incentives.",
    low: "You report relatively little suspicion of hidden self-interest, although trust need not exclude reasonable caution.",
    mid: "You sometimes question stated motives and consider hidden incentives, especially when interests diverge.",
    high: "You often interpret social exchanges through competing interests and may remain vigilant for hidden motives even when others appear cooperative.",
    archetypes: [],
    items: [
      "When a group agrees to help someone, I suspect private incentives play a larger role than they admit.",
      "-I regard cooperation without a personal payoff as a believable explanation for someone's behavior.",
      "I tend to expect goodwill to diminish when it no longer serves the giver's interests.",
      "-When others make generous commitments, I do not automatically look for an ulterior motive.",
      "I see many apparently friendly social exchanges as quiet contests over whose interests prevail.",
      "-I believe people can remain loyal even when a relationship offers them no obvious advantage.",
    ],
  },
  {
    key: "strategic_calculation",
    label: "Strategic Calculation",
    blurb: "Long-horizon planning, patience and weighing the downstream effects of commitments.",
    low: "You report relatively little emphasis on calculated timing or extended planning and may prefer more transparent, immediate decisions.",
    mid: "You sometimes weigh leverage, timing and downstream consequences before committing, while remaining open to acting spontaneously.",
    high: "You frequently plan several steps ahead, consider second-order consequences and may hold information back until the timing seems advantageous.",
    archetypes: [],
    items: [
      "Before making a commitment, I consider how it could change my options several decisions later.",
      "-When an issue involves other people, I usually make my intentions clear without waiting for a more favorable moment.",
      "I am willing to leave an unresolved matter alone while I assess how the circumstances are likely to develop.",
      "-I tend to decide what to do next without mapping how the other people involved might respond.",
      "I weigh which commitments would reduce my bargaining position before agreeing to them.",
      "-If an opportunity seems reasonable now, I rarely delay it to improve my relative position.",
    ],
  },
  {
    key: "emotional_detachment",
    label: "Emotional Detachment",
    blurb: "Separating personal feelings from practical judgments during conflict or negotiation.",
    low: "You report relatively little emotional compartmentalization and may give feelings a more immediate role in practical decisions.",
    mid: "You sometimes separate sentiment from practical considerations to maintain composure, while emotions remain relevant to some decisions.",
    high: "You often maintain cool composure under interpersonal pressure and separate personal sentiment from practical judgments, which can be useful unless emotional consequences are overlooked.",
    archetypes: [],
    items: [
      "During a tense exchange, I can focus on the practical question without becoming absorbed in the emotional tone.",
      "-When someone I care about is upset, their feelings readily shape the practical decision I make.",
      "I can keep a disagreement in perspective even when another person's remarks feel personal.",
      "-After an emotionally charged conversation, I find it difficult to evaluate the options without revisiting my feelings.",
      "I compartmentalize my emotional response when a negotiation requires a difficult judgment.",
      "-When a decision carries emotional weight for me, I prefer to incorporate those feelings rather than set them aside.",
    ],
  },
  {
    key: "impression_alliance_management",
    label: "Impression & Alliance Management",
    blurb: "Monitoring social context, reputation and the formation of goal-oriented connections.",
    low: "You report relatively little deliberate reputation or alliance management and may prefer relationships to develop without strategic screening.",
    mid: "You sometimes adapt your presentation to context and consider which connections support shared or personal goals.",
    high: "You frequently monitor how you are perceived, adapt your presentation to different audiences and regard alliances as relevant to achieving goals.",
    archetypes: [],
    items: [
      "In an unfamiliar group, I pay close attention to whose approval influences how others respond to me.",
      "-I prefer to present myself much the same way across groups even when a different image would work in my favor.",
      "When considering a new professional connection, I think about how it could affect my standing within the wider group.",
      "-I am comfortable letting my reputation develop naturally rather than deliberately managing it.",
      "I notice which people in a group have aligned interests when thinking about future cooperation.",
      "-When forming friendships, I give little weight to how a person's other connections might help me.",
    ],
  },
] satisfies DimSpec[];

export type StrategyDimension = (typeof dimensionsSpec)[number]["key"];
const { items, dimensions } = buildDims("ms-", dimensionsSpec);

export function scoreMachiavellianStrategy(answers: Record<string, number>) {
  for (const item of items) {
    const answer = answers[item.id];
    if (!Number.isInteger(answer) || answer! < 1 || answer! > 5)
      throw new RangeError(`Invalid response for ${item.id}.`);
  }
  return scoreDimensions(items, AGREE_5, answers);
}

export function machiavellianStrategyFromScores(scores: Record<string, number>) {
  if (Object.keys(scores).length !== dimensions.length)
    throw new RangeError("Invalid strategy scores.");
  // Six 1–5 items have 25 possible raw totals. Reconstruct the exact total
  // from the persisted rounded 0–100 score instead of averaging rounded percentages.
  const ranked = dimensions
    .map((dimension) => {
      const stored = scores[dimension.key];
      if (!Number.isInteger(stored) || stored! < 0 || stored! > 100)
        throw new RangeError(`Invalid strategy score for ${dimension.key}.`);
      const raw = 6 + Math.round((stored! * 24) / 100);
      const mean = raw / 6;
      const percentage = ((raw - 6) * 100) / 24;
      if (Math.round(percentage) !== stored) throw new RangeError("Unattainable strategy score.");
      return {
        key: dimension.key,
        label: dimension.label,
        raw,
        mean,
        percentage,
        band: bandFor(dimension, stored!),
      };
    })
    .sort((a, b) => b.raw - a.raw);
  const primary = ranked.filter((entry) => entry.raw === ranked[0]!.raw);
  const remaining = ranked.filter((entry) => entry.raw < ranked[0]!.raw);
  const secondary = remaining.filter((entry) => entry.raw === remaining[0]?.raw);
  const label = (entries: typeof ranked) => entries.map((entry) => entry.label).join(" & ");
  const total = ranked.reduce((sum, entry) => sum + entry.raw, 0);
  return {
    ranked,
    primary,
    secondary,
    primaryLabel: label(primary),
    secondaryLabel: label(secondary) || "No distinct secondary style",
    overallMean: total / 24,
    overallPercentage: ((total - 24) * 100) / 96,
  };
}

export type StrategyProfile = ReturnType<typeof machiavellianStrategyFromScores>;

export function strategySummary(profile: StrategyProfile): string {
  const { primary, primaryLabel, secondary, secondaryLabel, overallMean, overallPercentage } =
    profile;
  const emphasis: Record<string, string> = {
    cynical_worldview: "questioning stated motives",
    strategic_calculation: "weighing timing and later consequences",
    emotional_detachment: "separating sentiment from practical judgments",
    impression_alliance_management: "monitoring reputation and social connections",
  };
  const tendencies = (entries: typeof primary) =>
    entries.map((entry) => emphasis[entry.key]).join(" and ");
  const first =
    primary.length === 4
      ? `All four strategic orientations share your highest score, with ${primary[0]!.band.label.toLowerCase()} endorsement across the profile rather than a distinct leading style.`
      : `${primaryLabel} ${primary.length > 1 ? "share" : "has"} your highest relative score, ${primary[0]!.band.label === "Lower" ? "although you report relatively little tendency toward" : primary[0]!.band.label === "Higher" ? "suggesting frequent emphasis on" : "suggesting occasional emphasis on"} ${tendencies(primary)}.`;
  const second = secondary.length
    ? secondary[0]!.band.label === "Lower"
      ? `Your secondary tactical style, ${secondaryLabel}, is less strongly endorsed, so ${tendencies(secondary)} may not regularly complement the leading pattern.`
      : `Your secondary tactical style, ${secondaryLabel}, suggests that ${tendencies(secondary)} may complement ${tendencies(primary)} when interpersonal priorities are in tension.`
    : "The tied profile offers no distinct secondary tactical style.";
  const cynical = profile.ranked.find((entry) => entry.key === "cynical_worldview")!;
  const alliance = profile.ranked.find((entry) => entry.key === "impression_alliance_management")!;
  const planning = profile.ranked.find((entry) => entry.key === "strategic_calculation")!;
  const composure = profile.ranked.find((entry) => entry.key === "emotional_detachment")!;
  const index = `Your overall Machiavellian Strategy Index is ${overallMean.toFixed(2)}/5.00 (${overallPercentage.toFixed(0)}%)`;
  const contrast =
    cynical.band.label === "Higher" || alliance.band.label === "Higher"
      ? "suggesting that strategic responses warrant reflection on whether suspicion or reputation concerns crowd out reciprocity, without assuming manipulative intent"
      : planning.band.label === "Higher" || composure.band.label === "Higher"
        ? "with a pattern more consistent with self-reported foresight or composure than strongly endorsed cynicism or alliance management"
        : overallPercentage < 36
          ? "indicating relatively little endorsement of these tendencies, regardless of which ranks first"
          : "reflecting a mix of tendencies that may differ across situations, not a measure of manipulative behavior";
  return `${first} ${second} ${index}, ${contrast}.`;
}

export const MACHIAVELLIAN_STRATEGY_TEST: TestDef = {
  slug: MACHIAVELLIAN_STRATEGY_SLUG,
  name: MACHIAVELLIAN_STRATEGY_NAME,
  category: "Dark Traits",
  tagline:
    "Explore cynical expectations, strategic foresight, emotional composure, and social alliance management.",
  metaDescription:
    "Explore Machiavellian strategy with a free 24-item reflection on cynical worldview, strategic calculation, emotional detachment and social alliances.",
  whatItMeasures:
    "Four self-reported tendencies in social decision-making, from pragmatic planning and emotional compartmentalization to transactional expectations and reputation management. Reflect on your typical behavior rather than your ideal response.",
  background:
    "Inspired by broad personality research on Machiavellianism and strategic interpersonal behavior. This original educational inventory is not the Mach-IV, SD3 or MPPS, and has not undergone psychometric validation. Planning and composure are not inherently exploitative; context, consent and reciprocity matter.",
  minutes: "~4 minutes",
  scale: AGREE_5,
  disclaimer: STRATEGY_DISCLAIMER,
  items,
  dimensions,
  scoreAnswers: scoreMachiavellianStrategy,
  resultLabel: (scores) => machiavellianStrategyFromScores(scores).primaryLabel,
  resultSummary: (scores) => strategySummary(machiavellianStrategyFromScores(scores)),
  archetypeNote: () => ({
    slugs: [],
    text: "Compare your reported strategic style with your Dark Triad, narcissistic dynamics, psychopathy traits and agency reflections. A strategic preference does not establish motives, character, or a fixed archetype.",
  }),
  articleSlug: "understanding-the-dark-triad",
  dossierPatch: (scores) => ({ assessmentResults: { [MACHIAVELLIAN_STRATEGY_SLUG]: scores } }),
};

export const machiavellianStrategyFaq = [
  {
    question: "What is the Machiavellian Strategy & Social Chess Inventory?",
    answer:
      "A free, original 24-item educational self-report about cynical expectations, long-term calculation, emotional detachment and deliberate impression or alliance management.",
  },
  {
    question: "How are Machiavellian strategy scores calculated?",
    answer:
      "Each of four dimensions contains six statements rated 1 to 5, three of which are reverse scored. Each mean ranges from 1 to 5; percentages map the possible range to 0 to 100. The overall index is the mean of all 24 adjusted responses. The primary and secondary orientations are the highest and next distinct scores, with ties retained.",
  },
  {
    question: "Does a high strategic calculation score mean someone is manipulative?",
    answer:
      "No. Planning, composure and social adaptability can be useful without exploitation. These responses do not establish a person's intentions, conduct, or a clinical diagnosis; consider context and the impact on others.",
  },
  {
    question: "Is this a validated Machiavellianism test?",
    answer:
      "No. This unvalidated original reflection is not the Mach-IV, SD3 or MPPS. Scores are descriptive, not norms, population percentiles or clinical cutoffs.",
  },
  {
    question: "Can I save my results?",
    answer:
      "Yes. Completed results are automatically added to your Dossier and saved to your account if signed in. Guests keep the latest result in this browser.",
  },
];
