export type ArticleIllustration = {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
};

export const articleIllustrations: Record<string, ArticleIllustration | undefined> = {
  "cognitive-functions-explained": {
    src: "/images/articles/cognitive-functions.svg",
    alt: "The eight cognitive functions grouped into perceiving and judging.",
    caption:
      "A simplified map of cognitive functions in Jungian and MBTI typology. These are theoretical constructs, not established neurological systems.",
    width: 800,
    height: 520,
  },
  "disorganized-fearful-avoidant-attachment": {
    src: "/images/articles/fearful-avoidant.svg",
    alt: "Two interpersonal scenarios showing approach and withdrawal.",
    caption:
      "Fearful-avoidant attachment may involve competing desires for emotional connection and self-protection. Individual experiences vary.",
    width: 800,
    height: 520,
  },
  "the-pursuer-distancer-cycle-explained": {
    src: "/images/articles/pursuer-distancer.svg",
    alt: "A circular sequence connecting perceived distance, pursuit, pressure and withdrawal.",
    caption:
      "Pursuit and withdrawal can reinforce each other. Either partner may occupy either role, and these patterns can change.",
    width: 800,
    height: 520,
  },

  "kernberg-levels-of-personality-organization": {
    src: "/images/articles/splitting-and-integration.svg",
    alt: "Splitting represents the same person as entirely good or entirely bad. Integration holds positive and negative qualities together in one coherent representation.",
    caption:
      "A conceptual illustration of splitting and identity integration in Kernberg's object relations framework. One reaction alone does not establish personality organization.",
    width: 800,
    height: 520,
  },
  "mahler-separation-individuation-theory": {
    src: "/images/articles/emotional-object-constancy.svg",
    alt: "Two people share a connection when together. When apart, a symbolic heart and dotted line represent the continuing internal sense of connection.",
    caption:
      "In Mahler's theoretical framework, emotional object constancy describes the capacity to maintain a relatively stable internal representation of a loved person despite absence or frustration. Her original developmental timetable is not a universal milestone.",
    width: 800,
    height: 520,
  },
  "the-two-dimensions-of-attachment": {
    src: "/images/articles/attachment-dimensions.svg",
    alt: "Four quadrants showing secure attachment at low anxiety and low avoidance, anxious at high anxiety and low avoidance, dismissive at low anxiety and high avoidance, and fearful at high levels of both.",
    caption:
      "Anxiety and avoidance are continuous dimensions. The four familiar attachment styles are useful conceptual regions, not fixed categories or diagnoses.",
    width: 800,
    height: 520,
  },
  "understanding-the-dark-triad": {
    src: "/images/articles/dark-triad-overlap.svg",
    alt: "Three overlapping circles represent narcissism and entitlement, Machiavellianism and strategic manipulation, and psychopathy and callousness. Their common intersection represents shared antagonistic tendencies.",
    caption:
      "These overlapping personality constructs have distinct features and shared antagonistic tendencies. Circle sizes and overlap are illustrative, not statistical. Trait elevations are not diagnoses.",
    width: 800,
    height: 520,
  },
  "defense-mechanisms-examples": {
    src: "/images/articles/defense-mechanisms.svg",
    alt: "Three hypothetical examples: projection attributes one's own feelings to another person, displacement redirects emotion toward another target, and sublimation channels an impulse into a constructive activity.",
    caption:
      "Defense mechanisms describe possible ways of managing psychological conflict or distress. A behavior can have many explanations, and no single example establishes which defense a person is using.",
    width: 800,
    height: 520,
  },
  "cognitive-behavioral-therapy-cbt": {
    src: "/images/articles/cbt-cognitive-triangle.svg",
    alt: "A triangle connects thoughts, feelings, and behaviors with two-way arrows, illustrating their reciprocal influence.",
    caption:
      "CBT examines the relationships among thoughts, emotions and behavior within a person's circumstances. Changes in one area may influence the others.",
    width: 800,
    height: 520,
  },
};
