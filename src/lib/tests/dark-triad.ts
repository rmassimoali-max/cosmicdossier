// Short Dark Triad (Jones & Paulhus, 2014), 27 items.
import type { TestDef } from "./types";
import { scoreDimensions } from "./types";

const SCALE = {
  min: 1,
  max: 5,
  labels: ["Strongly Disagree", "Disagree", "Neutral", "Agree", "Strongly Agree"],
};

export const DARK_TRIAD_TEST: TestDef = {
  slug: "dark-triad",
  name: "Dark Triad",
  category: "Dark Traits",
  tagline:
    "Measure your subclinical Machiavellianism, Narcissism, and Psychopathy tendencies using the validated 27-item SD3 inventory.",
  metaDescription:
    "Take the free 27-item Short Dark Triad (SD3) personality test to measure Machiavellianism, Narcissism, and Psychopathy traits with instant, research-backed scoring.",
  whatItMeasures:
    "The Dark Triad measures three related but distinct tendencies: Machiavellianism (strategic manipulation), Narcissism (grandiosity and entitlement) and Psychopathy (callousness and low remorse). Everyone scores somewhere — these are dimensions, not diagnoses.",
  background:
    "Paulhus and Williams introduced the Dark Triad in 2002. This assessment uses the 27-item Short Dark Triad (SD3) developed by Jones and Paulhus, with nine items per trait and five reverse-scored items.",
  citation:
    "Jones, D. N., & Paulhus, D. L. (2014). Introducing the Short Dark Triad (SD3): A brief measure of dark personality traits. Assessment, 21(1), 28–41.",
  minutes: "~4 minutes",
  scale: SCALE,
  disclaimer:
    "The SD3 measures subclinical traits on a continuum. It cannot diagnose narcissistic personality disorder (NPD), antisocial personality disorder (ASPD), or any other mental health condition.",
  items: [
    {
      id: "sd3-1",
      text: "It's not wise to tell your secrets.",
      dimension: "machiavellianism",
    },
    {
      id: "sd3-2",
      text: "I like to use clever manipulation to get my way.",
      dimension: "machiavellianism",
    },
    {
      id: "sd3-3",
      text: "Whatever it takes, you must get the important people on your side.",
      dimension: "machiavellianism",
    },
    {
      id: "sd3-4",
      text: "Avoid direct conflict with others because they may be useful in the future.",
      dimension: "machiavellianism",
    },
    {
      id: "sd3-5",
      text: "It's wise to keep track of information that you can use against people later.",
      dimension: "machiavellianism",
    },
    {
      id: "sd3-6",
      text: "You should wait for the right time to get back at people.",
      dimension: "machiavellianism",
    },
    {
      id: "sd3-7",
      text: "There are things you should hide from other people to preserve your reputation.",
      dimension: "machiavellianism",
    },
    {
      id: "sd3-8",
      text: "Make sure your plans benefit yourself, not others.",
      dimension: "machiavellianism",
    },
    {
      id: "sd3-9",
      text: "Most people can be manipulated.",
      dimension: "machiavellianism",
    },
    {
      id: "sd3-10",
      text: "People see me as a natural leader.",
      dimension: "narcissism",
    },
    {
      id: "sd3-11",
      text: "I hate being the center of attention.",
      dimension: "narcissism",
      reverse: true,
    },
    {
      id: "sd3-12",
      text: "Many group activities tend to be dull without me.",
      dimension: "narcissism",
    },
    {
      id: "sd3-13",
      text: "I know that I am special because everyone keeps telling me so.",
      dimension: "narcissism",
    },
    {
      id: "sd3-14",
      text: "I like to get acquainted with important people.",
      dimension: "narcissism",
    },
    {
      id: "sd3-15",
      text: "I feel embarrassed if someone compliments me.",
      dimension: "narcissism",
      reverse: true,
    },
    {
      id: "sd3-16",
      text: "I have been compared to famous people.",
      dimension: "narcissism",
    },
    {
      id: "sd3-17",
      text: "I am an average person.",
      dimension: "narcissism",
      reverse: true,
    },
    {
      id: "sd3-18",
      text: "I insist on getting the respect I deserve.",
      dimension: "narcissism",
    },
    {
      id: "sd3-19",
      text: "I like to get revenge on authorities.",
      dimension: "psychopathy",
    },
    {
      id: "sd3-20",
      text: "I avoid dangerous situations.",
      dimension: "psychopathy",
      reverse: true,
    },
    {
      id: "sd3-21",
      text: "Payback needs to be quick and nasty.",
      dimension: "psychopathy",
    },
    {
      id: "sd3-22",
      text: "People often say I'm out of control.",
      dimension: "psychopathy",
    },
    {
      id: "sd3-23",
      text: "It's true that I can be mean to others.",
      dimension: "psychopathy",
    },
    {
      id: "sd3-24",
      text: "People who mess with me always regret it.",
      dimension: "psychopathy",
    },
    {
      id: "sd3-25",
      text: "I have never gotten into trouble with the law.",
      dimension: "psychopathy",
      reverse: true,
    },
    {
      id: "sd3-26",
      text: "I enjoy having sex with people I hardly know.",
      dimension: "psychopathy",
    },
    {
      id: "sd3-27",
      text: "I'll say anything to get what I want.",
      dimension: "psychopathy",
    },
  ],
  dimensions: [
    {
      key: "machiavellianism",
      label: "Machiavellianism",
      blurb: "Strategic, calculating orientation toward getting what you want.",
      bands: [
        {
          min: 0,
          max: 33,
          label: "Low",
          text: "Your Machiavellianism score is low. You tend toward straightforward dealing and prefer influence you do not have to engineer.",
        },
        {
          min: 34,
          max: 66,
          label: "Moderate",
          text: "Your Machiavellianism score is moderate. You can be strategic when the stakes call for it without making strategy your default posture.",
        },
        {
          min: 67,
          max: 100,
          label: "High",
          text: "Your Machiavellianism score is high. You read situations in terms of leverage and are willing to shape outcomes rather than wait for them. The same instrumentality that wins games can quietly tax trust.",
        },
      ],
    },
    {
      key: "narcissism",
      label: "Narcissism",
      blurb: "Appetite for admiration, status and special standing.",
      bands: [
        {
          min: 0,
          max: 33,
          label: "Low",
          text: "Your Narcissism score is low. Recognition is pleasant but not fuel; you do not need the room to orbit you.",
        },
        {
          min: 34,
          max: 66,
          label: "Moderate",
          text: "Your Narcissism score is moderate. You enjoy being seen and valued, within the normal human range of wanting to matter.",
        },
        {
          min: 67,
          max: 100,
          label: "High",
          text: "Your Narcissism score is high. Admiration and status register as needs rather than bonuses. The confidence can be genuinely magnetic; the growth edge is what happens when the spotlight moves.",
        },
      ],
    },
    {
      key: "psychopathy",
      label: "Psychopathy",
      blurb: "Callousness, low remorse and cynicism — the coldest of the three.",
      bands: [
        {
          min: 0,
          max: 33,
          label: "Low",
          text: "Your Psychopathy score is low. Others' feelings register as real claims on you, and your conscience is an active participant in your decisions.",
        },
        {
          min: 34,
          max: 66,
          label: "Moderate",
          text: "Your Psychopathy score is moderate. You can be hard-headed when necessary without losing the thread of empathy.",
        },
        {
          min: 67,
          max: 100,
          label: "High",
          text: "Your Psychopathy score is high. You tend toward detachment — less moved by guilt, sentiment or moral pressure than most. That detachment can be clarity under pressure; it can also cost the relationships that make pressure worth bearing.",
        },
      ],
    },
  ],
  resultSummary: () =>
    "Your three scores describe separate self-reported tendencies, not a single measure of character or clinical risk.",
  archetypeNote: () => ({
    slugs: ["the-strategist", "the-maverick"],
    text: "In Cosmic Dossier language, pronounced dark-triad traits can resemble a shadow expression of The Strategist or The Maverick — the same independence and long-game thinking, turned inward toward self-interest. The archetype is not the trait; it is what the trait looks like when it is also in service of something larger.",
  }),
  articleSlug: "understanding-the-dark-triad",
  dossierPatch: (scores) => ({ assessmentResults: { "dark-triad": scores } }),
};

export function scoreDarkTriadTest(answers: Record<string, number>) {
  return scoreDimensions(DARK_TRIAD_TEST.items, SCALE, answers);
}
