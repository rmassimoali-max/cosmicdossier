// Big Five — Mini-IPIP (Donnellan et al., 2006), 20 public-domain items.
import type { TestDef } from "./types";
import { scoreDimensions } from "./types";

const SCALE = {
  min: 1,
  max: 5,
  labels: ["Very Inaccurate", "Inaccurate", "Neither", "Accurate", "Very Accurate"],
};

export const BIG_FIVE_TEST: TestDef = {
  slug: "big-five",
  name: "Big Five Personality",
  category: "Personality",
  tagline: "The most empirically grounded map of personality we have.",
  metaDescription:
    "Take the free Big Five Personality Test (OCEAN), a 20-item Mini-IPIP assessment with five trait scores, personalized insights, and no required payment.",
  whatItMeasures:
    "The Big Five measures personality across five broad, continuous dimensions: Openness, Conscientiousness, Extraversion, Agreeableness and Neuroticism. Unlike type-based systems, it places you on continuous scales rather than in a box.",
  background:
    "The five-factor model emerged from decades of factor-analytic research beginning with Allport and Odbert's 1930s trait lexicon, converging into its modern form through the work of Lewis Goldberg, Paul Costa and Robert McCrae. This test uses the Mini-IPIP, a 20-item short form of the International Personality Item Pool, which is in the public domain.",
  citation:
    "Donnellan, M. B., Oswald, F. L., Baird, B. M., & Lucas, R. E. (2006). The Mini-IPIP Scales. Psychological Assessment, 18(2), 192–203.",
  minutes: "~3 minutes",
  scale: SCALE,
  disclaimer:
    "These Big Five scores describe self-reported trait tendencies, not fixed labels or a clinical assessment. Scores are estimates and may vary with mood, context and the instrument used.",
  items: [
    { id: "bf1", text: "Am the life of the party.", dimension: "extraversion" },
    { id: "bf2", text: "Sympathize with others' feelings.", dimension: "agreeableness" },
    { id: "bf3", text: "Get chores done right away.", dimension: "conscientiousness" },
    { id: "bf4", text: "Have frequent mood swings.", dimension: "neuroticism" },
    { id: "bf5", text: "Have a vivid imagination.", dimension: "openness" },
    { id: "bf6", text: "Don't talk a lot.", dimension: "extraversion", reverse: true },
    {
      id: "bf7",
      text: "Am not really interested in others.",
      dimension: "agreeableness",
      reverse: true,
    },
    { id: "bf8", text: "Like order.", dimension: "conscientiousness" },
    { id: "bf9", text: "Get upset easily.", dimension: "neuroticism" },
    {
      id: "bf10",
      text: "Have difficulty understanding abstract ideas.",
      dimension: "openness",
      reverse: true,
    },
    {
      id: "bf11",
      text: "Talk to a lot of different people at parties.",
      dimension: "extraversion",
    },
    { id: "bf12", text: "Feel others' emotions.", dimension: "agreeableness" },
    {
      id: "bf13",
      text: "Often forget to put things back in their proper place.",
      dimension: "conscientiousness",
      reverse: true,
    },
    { id: "bf14", text: "Am relaxed most of the time.", dimension: "neuroticism", reverse: true },
    {
      id: "bf15",
      text: "Am not interested in abstract ideas.",
      dimension: "openness",
      reverse: true,
    },
    { id: "bf16", text: "Keep in the background.", dimension: "extraversion", reverse: true },
    {
      id: "bf17",
      text: "Am not interested in other people's problems.",
      dimension: "agreeableness",
      reverse: true,
    },
    { id: "bf18", text: "Make a mess of things.", dimension: "conscientiousness", reverse: true },
    { id: "bf19", text: "Seldom feel blue.", dimension: "neuroticism", reverse: true },
    { id: "bf20", text: "Do not have a good imagination.", dimension: "openness", reverse: true },
  ],
  dimensions: [
    {
      key: "openness",
      label: "Openness to Experience",
      blurb: "Appetite for ideas, novelty, art and internal complexity.",
      bands: [
        {
          min: 0,
          max: 35,
          label: "Lower Range",
          text: "You may favor familiar methods and concrete information, supporting practical decisions. Leave room for unfamiliar approaches when established methods stop working.",
        },
        {
          min: 36,
          max: 65,
          label: "Balanced / Mid-Range",
          text: "You may combine curiosity with familiar methods, adapting without chasing every novelty. Notice when comfort or novelty alone drives a decision.",
        },
        {
          min: 66,
          max: 100,
          label: "Higher Range",
          text: "You may enjoy exploring imaginative possibilities, supporting creative problem-solving. Give promising ideas a clear next step so exploration does not crowd out completion.",
        },
      ],
    },
    {
      key: "conscientiousness",
      label: "Conscientiousness",
      blurb: "Orderliness, follow-through and impulse regulation.",
      bands: [
        {
          min: 0,
          max: 35,
          label: "Lower Range",
          text: "You may adapt readily to changing priorities and work spontaneously. External reminders and small deadlines can protect commitments when motivation shifts.",
        },
        {
          min: 36,
          max: 65,
          label: "Balanced / Mid-Range",
          text: "You may balance planning with flexibility, adjusting structure to the task. Check whether less interesting commitments receive enough attention.",
        },
        {
          min: 66,
          max: 100,
          label: "Higher Range",
          text: "You may bring organization and persistence to commitments. Allow room for rest and revised plans when standards become unnecessarily rigid.",
        },
      ],
    },
    {
      key: "extraversion",
      label: "Extraversion",
      blurb: "Where your energy comes from and how outwardly you spend it.",
      bands: [
        {
          min: 0,
          max: 35,
          label: "Lower Range",
          text: "You may enjoy independent work and observing before speaking. Make important needs visible rather than assuming others will notice them.",
        },
        {
          min: 36,
          max: 65,
          label: "Balanced / Mid-Range",
          text: "You may shift between social participation and quiet reflection as circumstances require. Notice when you need recovery time rather than automatically matching others' energy.",
        },
        {
          min: 66,
          max: 100,
          label: "Higher Range",
          text: "You may readily initiate conversations and energize group activities. Make space for quieter voices and reflection before acting.",
        },
      ],
    },
    {
      key: "agreeableness",
      label: "Agreeableness",
      blurb: "Default posture toward others: accommodation versus challenge.",
      bands: [
        {
          min: 0,
          max: 35,
          label: "Lower Range",
          text: "You may readily challenge assumptions and protect your interests. Pair direct feedback with curiosity about how it lands.",
        },
        {
          min: 36,
          max: 65,
          label: "Balanced / Mid-Range",
          text: "You may balance cooperation with assertiveness, supporting connection and boundaries. Notice when pressure to compromise overrides your priorities.",
        },
        {
          min: 66,
          max: 100,
          label: "Higher Range",
          text: "You may readily consider others' needs and seek cooperative solutions. State your limits before accommodation becomes resentment.",
        },
      ],
    },
    {
      key: "neuroticism",
      label: "Neuroticism (Emotional Sensitivity)",
      blurb: "Sensitivity of the threat and distress system.",
      bands: [
        {
          min: 0,
          max: 35,
          label: "Lower Range",
          text: "You may remain relatively steady under pressure, supporting clear decisions. Check for legitimate risks or others' distress even when you feel calm.",
        },
        {
          min: 36,
          max: 65,
          label: "Balanced / Mid-Range",
          text: "You may balance emotional responsiveness with recovery across everyday situations. Notice which circumstances increase stress and plan recovery time accordingly.",
        },
        {
          min: 66,
          max: 100,
          label: "Higher Range",
          text: "You may notice potential problems and emotional changes quickly. When worry persists, distinguish observable evidence from anticipated outcomes and give yourself time to recover.",
        },
      ],
    },
  ],
  resultSummary: (scores) => {
    const sorted = Object.entries(scores).sort((a, b) => b[1] - a[1]);
    const names: Record<string, string> = {
      openness: "Openness",
      conscientiousness: "Conscientiousness",
      extraversion: "Extraversion",
      agreeableness: "Agreeableness",
      neuroticism: "Neuroticism",
    };
    const top = sorted[0];
    return top ? `${names[top[0]] ?? top[0]} is your most pronounced trait right now.` : "";
  },
  archetypeNote: (scores) => {
    const o = scores["openness"] ?? 50;
    const a = scores["agreeableness"] ?? 50;
    const e = scores["extraversion"] ?? 50;
    if (o >= 66 && e >= 66) {
      return {
        slugs: ["the-visionary", "the-firestarter"],
        text: "High Openness paired with high Extraversion often pairs with The Visionary or The Firestarter archetype — minds that see possibilities and move toward them out loud.",
      };
    }
    if (o >= 66) {
      return {
        slugs: ["the-visionary", "the-observer"],
        text: "Your Openness score sits in the upper range. In the Cosmic Dossier system this often pairs with The Visionary or The Observer archetype — minds that hold more than they immediately reveal.",
      };
    }
    if (a >= 66) {
      return {
        slugs: ["the-empath", "the-harmonizer"],
        text: "High Agreeableness often resonates with The Empath or The Harmonizer archetype — people who read the emotional temperature of a room before anyone speaks.",
      };
    }
    return {
      slugs: ["the-warden", "the-strategist"],
      text: "A grounded, steady profile like this often resonates with The Warden or The Strategist archetype — people who build, keep and deliberate rather than chase novelty.",
    };
  },
  articleSlug: "what-the-big-five-actually-measures",
  dossierPatch: (scores) => ({
    bigFive: {
      Openness: scores["openness"] ?? 50,
      Conscientiousness: scores["conscientiousness"] ?? 50,
      Extraversion: scores["extraversion"] ?? 50,
      Agreeableness: scores["agreeableness"] ?? 50,
      Neuroticism: scores["neuroticism"] ?? 50,
    },
  }),
};

export function scoreBigFiveTest(answers: Record<string, number>) {
  return scoreDimensions(BIG_FIVE_TEST.items, SCALE, answers);
}
