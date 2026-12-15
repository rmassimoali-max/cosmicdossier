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

  "karpman-drama-triangle": {
    src: "/images/articles/karpman-drama-triangle.svg",
    alt: "A triangle connects the Rescuer, Victim and Persecutor roles, showing that people may shift between roles.",
    caption:
      "Karpman's Drama Triangle describes recurring interpersonal roles within transactional analysis. These are not fixed personality types, and the Victim role must not be confused with actual victimization or responsibility for abuse.",
    width: 800,
    height: 520,
  },
  "masterson-developmental-self-object-relations": {
    src: "/images/articles/masterson-abandonment-depression.svg",
    alt: "A three-stage cycle illustrates Real Self activation, painful abandonment-related feelings, and defensive responses that may interfere with further self-assertion.",
    caption:
      "Masterson's theoretical sequence describes how self-activation may evoke abandonment depression and subsequent defenses. This is a psychodynamic formulation, not a universal sequence or a diagnostic test.",
    width: 800,
    height: 520,
  },
  "erikson-stages-of-psychosocial-development": {
    src: "/images/articles/erikson-eight-stages.svg",
    alt: "Erikson's eight stages, from infancy to later adulthood: trust versus mistrust, autonomy versus shame and doubt, initiative versus guilt, industry versus inferiority, identity versus role confusion, intimacy versus isolation, generativity versus stagnation, and integrity versus despair.",
    caption:
      "Erikson's historical theory organizes development around psychosocial challenges throughout life. These themes can recur and do not establish fixed milestones or personal success.",
    width: 800,
    height: 520,
  },
  "what-actually-happens-during-an-attachment-trigger": {
    src: "/images/articles/attachment-trigger-cycle.svg",
    alt: "A delayed reply is interpreted as possible rejection, followed by distress and a protective response. These responses may influence subsequent interactions.",
    caption:
      "An illustrative attachment-related feedback loop. Interpretations, emotions and protective responses can interact in different orders. Actual threats and unsafe relationships require appropriate protective action.",
    width: 800,
    height: 520,
  },
  "cognitive-function-stacks": {
    src: "/images/articles/cognitive-function-stack.svg",
    alt: "An INFJ example shows four functions in order: dominant Introverted Intuition, auxiliary Extraverted Feeling, tertiary Introverted Thinking, and inferior Extraverted Sensing.",
    caption:
      "The INFJ stack illustrates the conventional four-function order in MBTI-derived typology. The widths indicate conceptual ordering, not measured abilities, brain activity or validated neurological structures.",
    width: 800,
    height: 520,
  },
  "internal-family-systems-ifs-therapy": {
    src: "/images/articles/internal-family-systems.svg",
    alt: "Self is shown at the center, connected to Managers, Firefighters and Exiles. Managers try to prevent pain, Firefighters respond to distress and Exiles carry painful experiences.",
    caption:
      "Internal Family Systems conceptualizes internal experiences as parts and emphasizes compassionate Self-led relationships with them. These are therapeutic metaphors, not separate identities or anatomical structures.",
    width: 800,
    height: 520,
  },
  "love-bombing-trauma-bonding-toxic-relationships": {
    src: "/images/articles/trauma-bonding-cycle.svg",
    alt: "An illustrative cycle of harm or control, temporary relief, affection or remorse, and renewed harm. Unpredictable relief may strengthen attachment within an abusive relationship.",
    caption:
      "Traumatic bonding may develop in relationships involving abuse, power imbalances and intermittent reinforcement. Not all abusive relationships follow this sequence, and responsibility for abuse lies with the person committing it.",
    width: 800,
    height: 520,
  },
  "avoidance-vs-healthy-independence": {
    src: "/images/articles/independence-vs-avoidance.svg",
    alt: "Two contrasting scenes show people maintaining connection while taking space, and people separated by a symbolic barrier representing protective emotional withdrawal.",
    caption:
      "Healthy independence can coexist with intimacy and support. Defensive avoidance may limit connection when vulnerability feels threatening. Solitude, introversion and protective distance in unsafe relationships do not establish attachment avoidance.",
    width: 800,
    height: 520,
  },
  "what-the-big-five-actually-measures": {
    src: "/images/articles/big-five-dimensions.svg",
    alt: "Five continuous scales represent openness, conscientiousness, extraversion, agreeableness and neuroticism, with illustrative low and high tendencies. No individual scores are plotted.",
    caption:
      "The Big Five describes continuous traits, not five personality types. The endpoint words are illustrative tendencies rather than exhaustive definitions or judgments of character.",
    width: 800,
    height: 520,
  },
  "the-orchid-hypothesis-sensitivity-as-temperament": {
    src: "/images/articles/orchid-dandelion.svg",
    alt: "A stylized orchid represents greater environmental sensitivity and a dandelion represents lower sensitivity. Both can benefit from supportive environments.",
    caption:
      "Differential susceptibility proposes that some people may be more affected by both adverse and supportive environments. The flowers are metaphors for a continuum, not fixed categories or a diagnosis.",
    width: 800,
    height: 520,
  },
  "what-hexaco-adds-to-the-big-five": {
    src: "/images/articles/hexaco-six-dimensions.svg",
    alt: "Six domains are named and illustrated with sample characteristics: Honesty–Humility, Emotionality, Extraversion, Agreeableness, Conscientiousness and Openness.",
    caption:
      "HEXACO is a six-dimensional trait model. Honesty–Humility is a distinguishing domain, and Emotionality and Agreeableness also differ in content from their approximate Big Five counterparts.",
    width: 800,
    height: 520,
  },
  "mbti-vs-big-five-whats-the-difference": {
    src: "/images/articles/mbti-vs-big-five.svg",
    alt: "MBTI preference pairs are contrasted with five unscored Big Five trait continua labeled OCEAN.",
    caption:
      "MBTI categorizes preferences into type combinations, while the Big Five describes continuous traits. The models are not interchangeable; the Big Five has substantially stronger empirical support as a trait framework.",
    width: 800,
    height: 520,
  },
  "schema-therapy": {
    src: "/images/articles/schema-coping-responses.svg",
    alt: "An activated schema branches into three possible coping responses: surrender, avoidance and overcompensation.",
    caption:
      "Schema therapy describes patterns of coping with early maladaptive schemas through surrender, avoidance or overcompensation. These responses may overlap or change with context; the diagram is a simplified clinical model, not a diagnosis.",
    width: 800,
    height: 520,
  },
  "codependency-vs-anxious-attachment": {
    src: "/images/articles/codependency-anxious-attachment.svg",
    alt: "Overlapping circles contrast codependency, including overfocus on others and self-neglect, with anxious attachment, including abandonment fears and reassurance seeking.",
    caption:
      "Codependency is a broad and variably defined relational concept; attachment anxiety is a studied dimension of attachment. Some behaviors overlap, but neither automatically implies the other. Circle sizes are conceptual, not prevalence estimates.",
    width: 800,
    height: 520,
  },
  "acceptance-and-commitment-therapy-act": {
    src: "/images/articles/act-psychological-flexibility.svg",
    alt: "Six ACT processes surround psychological flexibility: acceptance, cognitive defusion, present-moment awareness, self-as-context, values and committed action.",
    caption:
      "Acceptance and Commitment Therapy describes six interrelated processes supporting psychological flexibility. These are not sequential stages or instructions to accept unsafe circumstances.",
    width: 800,
    height: 520,
  },
  "dialectical-behavior-therapy-dbt": {
    src: "/images/articles/dbt-four-skills.svg",
    alt: "Four skill areas surround the dialectic of acceptance and change: mindfulness, distress tolerance, emotion regulation and interpersonal effectiveness.",
    caption:
      "Dialectical Behavior Therapy balances acceptance with change. Its four skills modules are mindfulness, distress tolerance, emotion regulation and interpersonal effectiveness. Skills training is one component of comprehensive DBT.",
    width: 800,
    height: 520,
  },
  "psychopathy-vs-sociopathy-vs-antisocial-personality-disorder": {
    src: "/images/articles/psychopathy-sociopathy-aspd.svg",
    alt: "Three columns distinguish psychopathy as a research and forensic construct, sociopathy as an informal term, and antisocial personality disorder as a clinical diagnosis.",
    caption:
      "These terms are related but not interchangeable. Psychopathy is a research and forensic construct, sociopathy has no agreed formal criteria, and ASPD requires professional assessment against diagnostic and developmental criteria. None of these labels alone establishes dangerousness.",
    width: 800,
    height: 520,
  },
  "the-psychology-of-people-pleasing": {
    src: "/images/articles/people-pleasing-cycle.svg",
    alt: "A possible loop connects fear of disapproval, automatic agreement, temporary relief, and accumulating costs such as exhaustion or resentment.",
    caption:
      "People-pleasing may function as a strategy for avoiding conflict or maintaining approval. This example is not universal: kindness, cultural expectations and safety considerations may also influence agreement. Boundary-setting should account for context and safety.",
    width: 800,
    height: 520,
  },
};
