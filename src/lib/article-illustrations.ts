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

  "elinor-greenberg-personality-adaptations": {
    src: "/images/articles/greenberg-personality-adaptations.svg",
    alt: "Greenberg’s framework contrasts three relational priorities: love in borderline adaptation, admiration in narcissistic adaptation, and safety in schizoid adaptation.",
    caption:
      "Greenberg’s Gestalt-informed clinical framework describes different organizing concerns in relationships. The simplified themes are not diagnostic criteria, and ordinary needs for love, recognition or safety do not indicate a personality disorder.",
    width: 800,
    height: 520,
  },
  "loevinger-stages-of-ego-development": {
    src: "/images/articles/loevinger-ego-development.svg",
    alt: "Eight stages E2 to E9 follow a sequential path: impulsive, self-protective, conformist, self-aware, conscientious, individualistic, autonomous and integrated.",
    caption:
      "A simplified view of Loevinger’s proposed sequence, beginning with E2 rather than the earliest presocial or symbiotic phase. The framework describes increasingly complex meaning-making, not moral worth, intelligence or a guaranteed developmental timetable.",
    width: 800,
    height: 520,
  },
  "emotional-intelligence-what-it-is-and-isnt": {
    src: "/images/articles/emotional-intelligence-abilities.svg",
    alt: "Four related abilities in the Mayer and Salovey model: perceiving, using, understanding and managing emotions.",
    caption:
      "The four-branch ability model is one influential account of emotional intelligence. Other models define and measure it differently. Emotional skill is not the same as constant calm, agreeableness or a measure of personal worth.",
    width: 800,
    height: 520,
  },
  "what-resilience-really-means": {
    src: "/images/articles/resilience-trajectories.svg",
    alt: "Three illustrative trajectories after adversity show relatively stable functioning, gradual recovery, and variable recovery over time.",
    caption:
      "These conceptual curves are not data, forecasts or exhaustive categories. Resilience can involve maintaining or recovering functioning under adversity; distress and setbacks can coexist with adaptation. Support and circumstances matter.",
    width: 800,
    height: 520,
  },
  "why-anxious-and-avoidant-people-become-addicted-to-each-other": {
    src: "/images/articles/anxious-avoidant-dynamics.svg",
    alt: "Two partners illustrate possible competing protective needs: seeking closeness when distance feels threatening, and seeking space when pressure feels threatening. Opposing arrows indicate mutual influence.",
    caption:
      "Attachment-related pursuit and withdrawal can interact, but pairings do not inevitably become unstable or addictive. Roles can change, closeness and autonomy are legitimate needs, and actual mistreatment must not be excused as attachment insecurity.",
    width: 800,
    height: 520,
  },
  "why-some-people-need-reassurance-constantly": {
    src: "/images/articles/reassurance-seeking-cycle.svg",
    alt: "Uncertainty prompts reassurance seeking, temporary relief and potentially returning doubt, forming a feedback loop.",
    caption:
      "Repeated reassurance seeking can sometimes maintain anxiety when relief is brief and doubt returns. Ordinary requests for support are healthy; the cycle is illustrative and does not establish a disorder or imply that reassurance is always harmful.",
    width: 800,
    height: 520,
  },
  "introversion-vs-social-anxiety": {
    src: "/images/articles/introversion-social-anxiety.svg",
    alt: "Introversion is illustrated as a preference for quieter settings or solitude; social anxiety is illustrated as fear of evaluation that can lead to avoiding desired contact.",
    caption:
      "Introversion is a personality tendency; social anxiety concerns fear of scrutiny or negative evaluation. Introverts and extraverts can experience social anxiety, and solitude is not itself evidence of a disorder.",
    width: 800,
    height: 520,
  },
  "secure-attachment-vs-emotional-detachment": {
    src: "/images/articles/security-emotional-detachment.svg",
    alt: "Two pairs contrast maintaining connection while taking space with reduced emotional engagement, represented by a broken connecting line.",
    caption:
      "Secure attachment involves flexible closeness and autonomy, not a lack of emotional need. Detachment can have many causes and is not synonymous with avoidant attachment, introversion or a clinical diagnosis.",
    width: 800,
    height: 520,
  },
  "why-some-people-overanalyze-everything": {
    src: "/images/articles/reflection-rumination.svg",
    alt: "A difficult question branches into productive reflection, which may identify a next step, and rumination, which may repeatedly revisit the same concern.",
    caption:
      "Analytical thinking can help solve problems. Repetitive, difficult-to-disengage thinking may maintain distress, especially when it produces little new information. Not every form of prolonged thought is rumination, and this contrast is not diagnostic.",
    width: 800,
    height: 520,
  },
  "personality-traits-vs-personality-disorders": {
    src: "/images/articles/traits-vs-personality-disorders.svg",
    alt: "A continuous trait scale is contrasted with clinical considerations including persistence, inflexibility, and distress or impairment.",
    caption:
      "Personality disorders involve enduring patterns with clinically significant difficulties and specific diagnostic requirements; elevated traits alone are insufficient. Clinical assessment also considers context, development and other explanations.",
    width: 800,
    height: 520,
  },
  "psychological-reactance": {
    src: "/images/articles/psychological-reactance.svg",
    alt: "Two stick-figure scenes contrast choosing a task freely with resisting a demand, followed by a possible sequence of perceived freedom threat, resistance and attempts to restore choice.",
    caption:
      "An illustrative example of Brehm’s reactance theory. Threats to perceived freedom may motivate attempts to restore choice; opposition is only one possible response. The gesture is humorous, not a suggested way to communicate.",
    width: 800,
    height: 520,
  },

  "emotionally-focused-therapy-eft": {
    src: "/images/articles/eft-underlying-emotions.svg",
    alt: "A conceptual diagram distinguishes outward protective reactions from underlying vulnerable emotions and attachment needs.",
    caption:
      "Emotionally Focused Therapy explores the vulnerable emotions and attachment needs that may underlie protective reactions. Anger and withdrawal can have many causes, and underlying emotions should not be assumed.",
    width: 800,
    height: 520,
  },
  "emdr-therapy": {
    src: "/images/articles/emdr-eight-phases.svg",
    alt: "A diagram presents the eight phases of EMDR therapy, from history taking and preparation through reevaluation.",
    caption:
      "EMDR follows an eight-phase clinical framework. Phases may be revisited according to individual needs, readiness and clinical judgment. This overview is educational, not a self-treatment protocol.",
    width: 800,
    height: 520,
  },
  "existential-therapy": {
    src: "/images/articles/existential-four-givens.svg",
    alt: "Four existential concerns are represented: death, freedom, isolation and meaninglessness.",
    caption:
      "Yalom's existential framework explores four fundamental concerns of human existence. These themes are philosophical and therapeutic concepts, not symptoms or diagnostic categories.",
    width: 800,
    height: 520,
  },
  "exposure-therapy": {
    src: "/images/articles/exposure-new-learning.svg",
    alt: "A conceptual diagram illustrates how exposure can support new learning alongside existing fear associations.",
    caption:
      "Inhibitory learning models emphasize developing new associations that can compete with existing fear expectations. Anxiety need not disappear during exposure for learning to occur. Exposure should account for actual safety and individual clinical needs.",
    width: 800,
    height: 520,
  },
  "family-systems-therapy": {
    src: "/images/articles/family-systems-triangulation.svg",
    alt: "Three people illustrate how tension between two individuals may involve a third person in a relational triangle.",
    caption:
      "In Bowen's family systems framework, triangles may redistribute interpersonal tension without resolving its underlying source. Triangles are not inherently pathological, and the diagram does not assign blame.",
    width: 800,
    height: 520,
  },
  "gestalt-therapy": {
    src: "/images/articles/gestalt-empty-chair.svg",
    alt: "Two chairs and opposing arrows represent dialogue between a client and an imagined other.",
    caption:
      "The empty-chair technique can help clients explore unresolved feelings, relational experiences or internal conflicts. Its use depends on therapeutic goals, readiness and context.",
    width: 800,
    height: 520,
  },
  "person-centered-therapy-rogerian": {
    src: "/images/articles/rogers-core-conditions.svg",
    alt: "Empathy, congruence and unconditional positive regard converge on the therapeutic relationship.",
    caption:
      "These three therapist attitudes are central to Rogers' person-centered approach. Unconditional positive regard means valuing the person, not necessarily approving every behavior.",
    width: 800,
    height: 520,
  },
  "sigmund-freud-theories-explained": {
    src: "/images/articles/freud-structural-model.svg",
    alt: "The ego is shown mediating between the instinctual demands of the id and the internalized ideals of the superego.",
    caption:
      "Freud's structural model is a historically influential psychoanalytic theory. The id, ego and superego are conceptual constructs, not established anatomical or neurological structures.",
    width: 800,
    height: 520,
  },
  "carl-jung-theories-explained": {
    src: "/images/articles/jung-conscious-unconscious.svg",
    alt: "Three conceptual regions represent conscious awareness, the personal unconscious and the proposed collective unconscious.",
    caption:
      "Jung's analytical psychology distinguishes conscious experience, personal unconscious material and a proposed collective unconscious. These are historical theoretical constructs, not established neurological systems.",
    width: 800,
    height: 520,
  },
  "why-intermittent-reinforcement-makes-relationships-feel-addictive": {
    src: "/images/articles/intermittent-reinforcement.svg",
    alt: "Two rows contrast continuous reinforcement, where every response is rewarded, with intermittent reinforcement, where only some responses are rewarded.",
    caption:
      "Intermittent reinforcement can contribute to persistent responding. Its application to relationships is a conceptual explanation, not proof of addiction, intentional manipulation or abuse in any particular relationship.",
    width: 800,
    height: 520,
  },
  "cognitive-processing-therapy": {
    src: "/images/articles/cpt-stuck-points.svg",
    alt: "Diagram contrasting trauma-related assimilation, overaccommodation and balanced accommodation.",
    caption:
      "Cognitive Processing Therapy examines rigid trauma-related interpretations and supports more accurate, flexible beliefs.",
    width: 800,
    height: 520,
  },
  "interpersonal-therapy-ipt": {
    src: "/images/articles/ipt-four-problem-areas.svg",
    alt: "Four interpersonal therapy problem areas: grief, role disputes, role transitions and interpersonal deficits.",
    caption:
      "IPT organizes treatment around interpersonal difficulties that may interact with mood and functioning.",
    width: 800,
    height: 520,
  },
  "jungian-therapy": {
    src: "/images/articles/jungian-individuation.svg",
    alt: "Illustration of Jungian individuation and the integration of conscious and unconscious aspects of personality.",
    caption:
      "Individuation is a theoretical concept in Jungian analytical psychology describing movement toward psychological integration.",
    width: 800,
    height: 520,
  },
  "psychodynamic-therapy": {
    src: "/images/articles/psychodynamic-relational-patterns.svg",
    alt: "Diagram connecting early relational experiences, internal expectations, recurring patterns and therapeutic awareness.",
    caption:
      "Psychodynamic therapy explores how earlier experiences may influence present relationships, while developing awareness and alternative responses.",
    width: 800,
    height: 520,
  },
  "somatic-experiencing-therapy": {
    src: "/images/articles/somatic-titration-pendulation.svg",
    alt: "Conceptual illustration of gradual engagement with distress and movement between uncomfortable and neutral or comfortable sensations.",
    caption:
      "Titration and pendulation are techniques used in Somatic Experiencing. The illustration represents therapeutic concepts, not established physiological mechanisms.",
    width: 800,
    height: 520,
  },
  "cultural-dimensions-theory": {
    src: "/images/articles/hofstede-cultural-dimensions.svg",
    alt: "Six dimensions of Hofstede's cultural framework, including power distance, individualism and uncertainty avoidance.",
    caption:
      "Hofstede's framework compares cultural tendencies at the group level. It should not be used to predict individual personality.",
    width: 800,
    height: 520,
  },
  "the-five-love-languages": {
    src: "/images/articles/five-love-languages.svg",
    alt: "Five categories of affection: affirmation, quality time, gifts, acts of service and physical touch.",
    caption:
      "The five love languages offer a popular vocabulary for discussing affection, although evidence for distinct love-language types is limited.",
    width: 800,
    height: 520,
  },
  "can-personality-really-change": {
    src: "/images/articles/personality-stability-and-change.svg",
    alt: "Diagram showing how existing personality traits may interact with experience, relationships and habits over time.",
    caption:
      "Personality traits demonstrate relative stability while remaining capable of gradual change. Individual trajectories vary.",
    width: 800,
    height: 520,
  },
  "why-avoidant-people-pull-away-when-they-care": {
    src: "/images/articles/avoidant-closeness-distancing.svg",
    alt: "A possible relationship cycle connecting closeness, perceived vulnerability, distancing and temporary relief.",
    caption:
      "Distancing can function as a protective response to perceived vulnerability. Withdrawal alone does not establish attachment style or hidden affection.",
    width: 800,
    height: 520,
  },
  "openness-neuroticism-and-the-overthinking-brain": {
    src: "/images/articles/openness-neuroticism-overthinking.svg",
    alt: "Diagram showing a possible interaction between imaginative thinking and sensitivity to distress.",
    caption:
      "Openness and neuroticism may contribute to different aspects of elaborate thinking and worry. Neither trait inevitably causes rumination.",
    width: 800,
    height: 520,
  },
  "can-your-mbti-type-change": {
    src: "/images/articles/mbti-type-stability.svg",
    alt: "Illustration distinguishing changing MBTI classifications from gradual personality development.",
    caption:
      "A changed MBTI result may reflect measurement variability, context or genuine trait development. These possibilities are not equivalent.",
    width: 800,
    height: 520,
  },
  "common-mbti-typing-mistakes": {
    src: "/images/articles/mbti-typing-pitfalls.svg",
    alt: "Common sources of error when interpreting MBTI personality types.",
    caption:
      "Self-report biases, stereotypes and situational behavior can influence personality typing. Treat type classifications as tentative.",
    width: 800,
    height: 520,
  },
  "enfp-vs-infp": {
    src: "/images/articles/enfp-infp-comparison.svg",
    alt: "Side-by-side comparison of the conventional ENFP and INFP cognitive function stacks.",
    caption:
      "ENFP and INFP share the same four proposed cognitive functions in different orders. These stacks are theoretical preference hierarchies, not measured cognitive abilities.",
    width: 800,
    height: 520,
  },
  "infj-vs-infp": {
    src: "/images/articles/infj-infp-comparison.svg",
    alt: "Side-by-side comparison of the conventional INFJ and INFP cognitive function stacks.",
    caption:
      "Despite sharing three MBTI letters, INFJ and INFP have different proposed function stacks within Jungian typology. These are theoretical constructs.",
    width: 800,
    height: 520,
  },
  "intj-vs-infj": {
    src: "/images/articles/intj-infj-comparison.svg",
    alt: "Side-by-side comparison of the conventional INTJ and INFJ cognitive function stacks.",
    caption:
      "INTJ and INFJ share proposed dominant and inferior functions but differ in their auxiliary and tertiary functions. This ordering belongs to typology theory.",
    width: 800,
    height: 520,
  },
  "is-mbti-scientifically-valid": {
    src: "/images/articles/mbti-evidence-and-limitations.svg",
    alt: "Comparison of the potential uses and scientific limitations of MBTI.",
    caption:
      "MBTI can provide a vocabulary for self-reflection, but its categorical structure, predictive validity and cognitive function theory have important empirical limitations.",
    width: 800,
    height: 520,
  },
  "typology-for-beginners": {
    src: "/images/articles/typology-four-preference-pairs.svg",
    alt: "The four MBTI preference pairs used to construct sixteen personality types.",
    caption:
      "MBTI organizes personality preferences into four pairs. Dimensional models instead represent individual differences along continuous scales.",
    width: 800,
    height: 520,
  },
  "why-your-mbti-type-isnt-your-personality": {
    src: "/images/articles/personality-beyond-four-letters.svg",
    alt: "Illustration showing personality as broader than a four-letter MBTI classification.",
    caption:
      "Personality encompasses traits, values, experiences, motivations and relational patterns that cannot be fully represented by a single type label.",
    width: 800,
    height: 520,
  },
  "why-two-people-with-the-same-mbti-type-can-be-completely-different": {
    src: "/images/articles/same-mbti-different-people.svg",
    alt: "Illustration of individual variation between people sharing the same MBTI type.",
    caption:
      "People with identical MBTI classifications can differ substantially in traits, experiences, emotional responses and behavior.",
    width: 800,
    height: 520,
  },
  "what-high-sensitivity-actually-is": {
    src: "/images/articles/high-sensitivity-does.svg",
    alt: "The DOES framework describing four commonly discussed aspects of sensory processing sensitivity.",
    caption:
      "The DOES framework summarizes depth of processing, overstimulation, emotional responsiveness and sensitivity to subtleties. Sensory processing sensitivity is not itself a clinical diagnosis.",
    width: 800,
    height: 520,
  },
  "anxiety-disorders": {
    src: "/images/articles/anxiety-disorder-families.svg",
    alt: "Educational overview of anxiety disorder presentations.",
    caption:
      "Anxiety disorders involve different patterns of fear, worry and avoidance. Clinical assessment considers symptoms, context and impairment.",
    width: 800,
    height: 520,
  },
  "attachment-relationships": {
    src: "/images/articles/attachment-relationships-overview.svg",
    alt: "Four panels illustrating connection, autonomy, emotional regulation and relationship repair.",
    caption:
      "Healthy relationships accommodate both emotional connection and individual autonomy, supported by regulation and repair.",
    width: 800,
    height: 520,
  },
  "clinical-personality-disorders": {
    src: "/images/articles/clinical-personality-models.svg",
    alt: "Comparison of categorical models, personality functioning, dimensional traits and clinical context.",
    caption:
      "Personality disorder assessment involves more than elevated traits. Functioning, context and clinical impairment also matter.",
    width: 800,
    height: 520,
  },
  "personality-development-psychodynamic-theory": {
    src: "/images/articles/personality-development-influences.svg",
    alt: "Four influences on personality development: temperament, early relationships, psychological adaptations and ongoing experience.",
    caption:
      "Personality develops through interacting biological, relational and psychological influences throughout life.",
    width: 800,
    height: 520,
  },
  "personality-types-traits": {
    src: "/images/articles/personality-types-and-traits.svg",
    alt: "Side-by-side comparison of categorical personality types and continuous trait dimensions.",
    caption:
      "Type models organize preferences into categories, while trait models describe individual differences along continua. Scores shown are illustrative.",
    width: 800,
    height: 520,
  },
  "therapy-treatment-approaches": {
    src: "/images/articles/therapy-approaches-map.svg",
    alt: "Examples of cognitive and behavioral, relational and depth-oriented, trauma-focused and experiential therapies.",
    caption:
      "Therapeutic approaches differ in emphasis but frequently overlap. Treatment suitability depends on individual needs and clinical context.",
    width: 800,
    height: 520,
  },
  "trauma-and-stressor-disorders": {
    src: "/images/articles/trauma-stress-responses.svg",
    alt: "Four possible trauma-related responses: heightened arousal, avoidance, intrusive experiences and dissociation.",
    caption:
      "Trauma-related responses vary considerably between individuals. No single response establishes a diagnosis.",
    width: 800,
    height: 520,
  },
  "why-some-people-have-extremely-strong-inner-worlds": {
    src: "/images/articles/strong-inner-worlds.svg",
    alt: "Four panels exploring imagination, reflection, potential strengths and challenges of a rich inner world.",
    caption:
      "A rich inner world can support creativity and insight while sometimes competing with external engagement. Flexibility is important.",
    width: 800,
    height: 520,
  },
  "why-someone-can-love-you-and-still-push-you-away": {
    src: "/images/articles/love-and-intimacy-capacity.svg",
    alt: "Comparison of feeling affection and practicing emotional intimacy through communication, consistency and repair.",
    caption:
      "Love and emotional availability are distinct capacities. Withdrawal alone does not establish that someone feels love.",
    width: 800,
    height: 520,
  },
  "famous-historical-figures-mbti-types": {
    src: "/images/articles/historical-mbti-speculation.svg",
    alt: "Historical personality typing illustrated through evidence, uncertainty, interpretation and tentative hypotheses.",
    caption:
      "Retrospective MBTI assignments are speculative interpretations rather than verified personality assessment results.",
    width: 800,
    height: 520,
  },
  "astrology-symbolic-systems": {
    src: "/images/articles/astrology-symbolic-architecture.svg",
    alt: "Diagram illustrating the symbolic architecture of astrological interpretation.",
    caption:
      "Astrology combines symbolic interpretive layers for reflection rather than scientific personality classification.",
    width: 800,
    height: 520,
  },
  "hard-aspects-in-synastry": {
    src: "/images/articles/synastry-hard-aspect-geometry.svg",
    alt: "Geometric comparison of conjunctions, squares and oppositions at zero, ninety and one hundred eighty degrees.",
    caption:
      "Aspect geometry describes symbolic interaction. Friction and emotional intensity do not establish relationship compatibility.",
    width: 800,
    height: 520,
  },
  "saturn-chiron-nodes-synastry": {
    src: "/images/articles/saturn-chiron-lunar-nodes.svg",
    alt: "Diagram comparing the symbolic functions of Saturn, Chiron and the lunar nodes.",
    caption:
      "These placements introduce traditional interpretive themes involving responsibility, vulnerability and development without establishing relationship destiny.",
    width: 800,
    height: 520,
  },
  "sun-moon-rising-chart-rulers": {
    src: "/images/articles/sun-moon-rising-chart-ruler.svg",
    alt: "Four panels explaining the Sun, Moon, Ascendant and chart ruler within natal astrology.",
    caption:
      "The Sun, Moon, Ascendant and chart ruler represent distinct symbolic functions interpreted within the complete natal chart.",
    width: 800,
    height: 520,
  },
  "synastry-chart-explained": {
    src: "/images/articles/synastry-chart-comparison.svg",
    alt: "Two schematic natal charts combined into a concentric comparison diagram with illustrative interchart contacts.",
    caption:
      "Synastry compares planetary contacts, house overlays and chart angles rather than producing a definitive compatibility score.",
    width: 800,
    height: 520,
  },
  "synastry-house-overlays": {
    src: "/images/articles/synastry-directional-house-overlays.svg",
    alt: "Two directional examples comparing Venus overlays in the eighth and eleventh houses.",
    caption:
      "House overlays describe different receiving symbolic contexts. Their direction does not establish which person is more emotionally invested.",
    width: 800,
    height: 520,
  },
};
