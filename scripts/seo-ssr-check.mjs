// Run after a production-preset build: node scripts/seo-ssr-check.mjs
// Exercise the actual built request handler, without a deployment or external accounts.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

Object.assign(process.env, {
  VERCEL_ENV: "production",
  EVOLUTIONARY_ASSESSMENT_ENABLED: "true",
  EVOLUTIONARY_INTEGRATION_VERIFIED: "true",
});
const { default: app } = await import("../.vercel/output/functions/__server.func/index.mjs");

const base = "https://www.cosmicdossier.com";
const reass = "/articles/why-some-people-need-reassurance-constantly";
const pleasing = "/articles/the-psychology-of-people-pleasing";
const codependency = "/articles/codependency-vs-anxious-attachment";
const evo = "/assessments/evolutionary-personality-inventory";
const dim = "/tests/dimensional-personality-style";
const hsp = "/tests/highly-sensitive-person";
const resilience = "/tests/resilience";
const love = "/tests/love-styles";
const loveArticle = "/articles/the-five-love-languages";
const hspArticle = "/articles/what-high-sensitivity-actually-is";
const resilienceArticle = "/articles/what-resilience-really-means";
const clinical = "/personality-disorders";
const mbtiBigFive = "/articles/mbti-vs-big-five-whats-the-difference";
const mbtiBigFiveSiblings = [
  "/articles/cognitive-function-stacks",
  "/articles/is-mbti-scientifically-valid",
  "/articles/why-two-people-with-the-same-mbti-type-can-be-completely-different",
  "/articles/typology-for-beginners",
];
const expandedDossiers = {
  "/articles/why-your-mbti-type-isnt-your-personality": {
    number: "11",
    title: "Why Your MBTI Type Isn't Your Personality",
    searchTitle: "Why Your MBTI Type Isn't Your Whole Personality",
    illustration: "personality-beyond-four-letters.svg",
    caption:
      "Personality encompasses traits, values, experiences, motivations and relational patterns that cannot be fully represented by a single type label.",
    headings: [
      "Preferences vs. Total Personality Architecture",
      "Why Four-Letter Labels Feel So Accurate (The Barnum Effect & Identity Fusion)",
      "Four Structural Blind Spots of Four-Letter Types",
      "How to Use Your MBTI Type Without Getting Boxed In",
    ],
    links: [
      mbtiBigFive,
      "/articles/why-two-people-with-the-same-mbti-type-can-be-completely-different",
      "/articles/is-mbti-scientifically-valid",
      "/articles/cognitive-function-stacks",
      "/articles/common-mbti-typing-mistakes",
      "/tests/big-five",
      "/tests/cognitive-functions",
    ],
    more: [
      mbtiBigFive,
      "/articles/what-the-big-five-actually-measures",
      "/articles/can-personality-really-change",
    ],
  },
  "/articles/can-personality-really-change": {
    number: "12",
    title: "Can Personality Really Change?",
    searchTitle: "Can Personality Change? Lifespan Traits & Research",
    illustration: "personality-stability-and-change.svg",
    caption:
      "Personality traits demonstrate relative stability while remaining capable of gradual change. Individual trajectories vary.",
    headings: [
      "Stability vs. Plasticity: What Psychologists Mean by Personality Change",
      "How Big Five Traits Shift Across the Lifespan",
      "What Drives Personality Change? (Life Events, Roles & Volitional Effort)",
      "Limits of Change: Temperament, Biology & Realistic Expectations",
    ],
    links: [
      "/articles/what-the-big-five-actually-measures",
      mbtiBigFive,
      "/articles/can-your-mbti-type-change",
      "/articles/personality-traits-vs-personality-disorders",
      "/tests/big-five",
    ],
    more: [
      "/articles/what-the-big-five-actually-measures",
      "/articles/why-your-mbti-type-isnt-your-personality",
      "/articles/what-resilience-really-means",
    ],
  },
  "/articles/what-the-big-five-actually-measures": {
    number: "20",
    title: "What the Big Five Actually Measures",
    searchTitle: "Big Five Personality Traits (OCEAN): Scores & Facets",
    illustration: "big-five-dimensions.svg",
    caption:
      "The Big Five describes continuous traits, not five personality types. The endpoint words are illustrative tendencies rather than exhaustive definitions or judgments of character.",
    headings: [
      "Origins of the Five-Factor Model (From the Lexical Hypothesis to OCEAN)",
      "The Five Dimensions and Their Core Facets",
      "How to Read Big Five Scores (Percentiles, Bell Curves & Facet Nuance)",
      "What the Big Five Does—and Does Not—Measure",
    ],
    links: [
      mbtiBigFive,
      "/articles/can-personality-really-change",
      "/articles/openness-neuroticism-and-the-overthinking-brain",
      "/articles/personality-traits-vs-personality-disorders",
      "/articles/what-hexaco-adds-to-the-big-five",
      "/tests/big-five",
    ],
    more: [
      "/articles/can-personality-really-change",
      "/articles/what-hexaco-adds-to-the-big-five",
      "/articles/personality-traits-vs-personality-disorders",
    ],
  },
  "/articles/introversion-vs-social-anxiety": {
    number: "13",
    title: "Introversion vs. Social Anxiety",
    searchTitle: "Introversion vs. Social Anxiety: Key Differences",
    illustration: "introversion-social-anxiety.svg",
    caption:
      "Introversion is a personality tendency; social anxiety concerns fear of scrutiny or negative evaluation. Introverts and extraverts can experience social anxiety, and solitude is not itself evidence of a disorder.",
    headings: [
      "Core Difference: Energy Regulation vs. Fear of Evaluation",
      "Introversion vs. Social Anxiety: Side-by-Side Comparison",
      "Can You Be Both Introverted and Socially Anxious? (And What About Extraverts?)",
      "How to Tell Whether You Need Rest or Exposure",
    ],
    links: [
      "/articles/what-the-big-five-actually-measures",
      "/articles/personality-traits-vs-personality-disorders",
      mbtiBigFive,
      "/anxiety-disorders/social-anxiety-disorder",
      "/tests/big-five",
    ],
    more: [
      "/articles/what-the-big-five-actually-measures",
      "/articles/personality-traits-vs-personality-disorders",
      "/articles/the-orchid-hypothesis-sensitivity-as-temperament",
    ],
  },
  "/articles/why-some-people-overanalyze-everything": {
    number: "14",
    title: "Why Some People Overanalyze Everything",
    searchTitle: "Why People Overthink: Rumination, Worry & Uncertainty",
    illustration: "reflection-rumination.svg",
    caption:
      "Analytical thinking can help solve problems. Repetitive, difficult-to-disengage thinking may maintain distress, especially when it produces little new information. Not every form of prolonged thought is rumination, and this contrast is not diagnostic.",
    headings: [
      "What Overanalyzing Actually Is: Rumination vs. Worry",
      "Productive Reflection vs. Overanalysis",
      "Four Psychological Drivers of Chronic Overthinking",
      "Why Thinking Harder Rarely Solves Emotional Uncertainty",
    ],
    links: [
      "/articles/openness-neuroticism-and-the-overthinking-brain",
      reass,
      "/articles/what-actually-happens-during-an-attachment-trigger",
      "/articles/why-some-people-have-extremely-strong-inner-worlds",
      "/tests/intolerance-of-uncertainty",
      "/anxiety-disorders/generalized-anxiety-disorder",
    ],
    more: [
      "/articles/openness-neuroticism-and-the-overthinking-brain",
      "/articles/why-some-people-have-extremely-strong-inner-worlds",
      resilienceArticle,
    ],
  },
  "/articles/openness-neuroticism-and-the-overthinking-brain": {
    number: "17",
    title: "Openness, Neuroticism, and the Overthinking Brain",
    searchTitle: "Openness, Neuroticism & Overthinking: Big Five Traits",
    illustration: "openness-neuroticism-overthinking.svg",
    caption:
      "Openness and neuroticism may contribute to different aspects of elaborate thinking and worry. Neither trait inevitably causes rumination.",
    headings: [
      "How Two Big Five Traits Combine to Fuel Mental Simulation",
      "The Four Openness × Neuroticism Combinations",
      "Why High Openness + High Neuroticism Creates Complex Overthinking",
      "The Upside and Protective Factors of This Trait Pairing",
    ],
    links: [
      "/articles/what-the-big-five-actually-measures",
      "/articles/why-some-people-overanalyze-everything",
      "/articles/why-some-people-have-extremely-strong-inner-worlds",
      "/articles/can-personality-really-change",
      "/tests/big-five",
    ],
    more: [
      "/articles/what-the-big-five-actually-measures",
      "/articles/why-some-people-overanalyze-everything",
      "/articles/why-some-people-have-extremely-strong-inner-worlds",
    ],
    doiCount: 6,
  },
  "/articles/secure-attachment-vs-emotional-detachment": {
    number: "06",
    title: "Secure Attachment vs. Emotional Detachment",
    searchTitle: "Secure Attachment vs. Emotional Detachment",
    illustration: "security-emotional-detachment.svg",
    caption:
      "Secure attachment involves flexible closeness and autonomy, not a lack of emotional need. Detachment can have many causes and is not synonymous with avoidant attachment, introversion or a clinical diagnosis.",
    headings: [
      "Why Calm Security and Emotional Detachment Look Alike From the Outside",
      "Secure Attachment vs. Emotional Detachment: Side-by-Side Comparison",
      "What Happens Internally: Co-Regulation vs. Deactivation",
      "How to Tell Whether You Are Grounded or Shut Down",
    ],
    links: [
      "/articles/avoidance-vs-healthy-independence",
      "/articles/why-avoidant-people-pull-away-when-they-care",
      "/articles/what-actually-happens-during-an-attachment-trigger",
      "/articles/disorganized-fearful-avoidant-attachment",
      "/tests/attachment-style",
    ],
    more: [
      "/articles/avoidance-vs-healthy-independence",
      "/articles/what-actually-happens-during-an-attachment-trigger",
      "/articles/disorganized-fearful-avoidant-attachment",
    ],
    moreCategories: ["Attachment & Relationships"],
  },
  "/articles/why-some-people-have-extremely-strong-inner-worlds": {
    number: "16",
    title: "Why Some People Have Extremely Strong Inner Worlds",
    searchTitle: "Rich Inner Worlds: Imagination & Absorption",
    illustration: "strong-inner-worlds.svg",
    caption:
      "A rich inner world can support creativity and insight while sometimes competing with external engagement. Flexibility is important.",
    headings: [
      "Why Some People Live More Intensely in Their Minds",
      "Absorption, Fantasy, and Symbolic Thinking",
      "The Inner World as a Place of Identity and Meaning",
      "Healthy Imaginative Absorption vs. Anxious Rumination vs. Dissociative Escapism",
      "The Rewards and Costs of an Active Imagination",
    ],
    links: [
      "/articles/openness-neuroticism-and-the-overthinking-brain",
      "/articles/why-some-people-overanalyze-everything",
      "/articles/what-the-big-five-actually-measures",
      "/articles/introversion-vs-social-anxiety",
      "/trauma/depersonalization-derealization-disorder",
      "/tests/big-five",
      "/tests/symbolic-metaphor",
      "/tests/psychological-flexibility",
      "/tests/perceptual-inkblot",
    ],
    more: [
      "/articles/openness-neuroticism-and-the-overthinking-brain",
      "/articles/why-some-people-overanalyze-everything",
      "/articles/what-the-big-five-actually-measures",
    ],
    doiCount: 6,
  },
  "/articles/why-two-people-with-the-same-mbti-type-can-be-completely-different": {
    number: "19",
    title: "Why Two People With the Same MBTI Type Can Be Completely Different",
    searchTitle: "Same MBTI Type, Different Personalities: Why?",
    illustration: "same-mbti-different-people.svg",
    caption:
      "People with identical MBTI classifications can differ substantially in traits, experiences, emotional responses and behavior.",
    headings: [
      "Same Four Letters, Different People: What a Type Code Leaves Unspecified",
      "Five Sources of Within-Type Variation",
      "Concrete Example: Two INFJs (or Two ENTPs) in Everyday Life",
      "What This Means for Typing Yourself and Others",
    ],
    links: [
      "/articles/why-your-mbti-type-isnt-your-personality",
      mbtiBigFive,
      "/articles/cognitive-function-stacks",
      "/articles/is-mbti-scientifically-valid",
      "/articles/common-mbti-typing-mistakes",
      "/tests/big-five",
      "/tests/cognitive-functions",
      "/tests/attachment-style",
    ],
    more: [
      "/articles/why-your-mbti-type-isnt-your-personality",
      mbtiBigFive,
      "/articles/cognitive-function-stacks",
    ],
  },
  "/articles/the-orchid-hypothesis-sensitivity-as-temperament": {
    number: "22",
    title: "The Orchid Hypothesis: Sensitivity as Temperament",
    searchTitle: "Orchid Hypothesis: Environmental Sensitivity",
    illustration: "orchid-dandelion.svg",
    caption:
      "Differential susceptibility proposes that some people may be more affected by both adverse and supportive environments. The flowers are metaphors for a continuum, not fixed categories or a diagnosis.",
    headings: [
      "What Is the Orchid Hypothesis? (Differential Susceptibility vs. Diathesis-Stress)",
      "Orchid, Tulip, and Dandelion Temperaments Compared",
      "How Environmental Sensitivity Interacts With Personality Traits",
      "Practical Implications: Designing Environments That Fit Your Temperament",
    ],
    links: [
      "/articles/openness-neuroticism-and-the-overthinking-brain",
      "/articles/introversion-vs-social-anxiety",
      "/articles/what-the-big-five-actually-measures",
      "/articles/what-high-sensitivity-actually-is",
      "/tests/highly-sensitive-person",
      "/tests/big-five",
    ],
    more: [
      "/articles/what-high-sensitivity-actually-is",
      "/articles/introversion-vs-social-anxiety",
      "/articles/openness-neuroticism-and-the-overthinking-brain",
    ],
  },
  "/articles/cultural-dimensions-theory": {
    number: "23",
    title: "Cultural Dimensions Theory: Why Cultures Think, Work and Relate Differently",
    searchTitle: "Hofstede's Six Cultural Dimensions Explained",
    illustration: "hofstede-cultural-dimensions.svg",
    caption:
      "Hofstede's framework compares cultural tendencies at the group level. It should not be used to predict individual personality.",
    headings: [
      "What Cultural Dimensions Theory Measures (Group Patterns vs. Individual Traits)",
      "The Six Cultural Dimensions at a Glance",
      "How Cultural Norms Shape Relationship Expectations and Conflict Styles",
      "Strengths, Criticisms, and Modern Cross-Cultural Models",
    ],
    links: [
      "/articles/what-the-big-five-actually-measures",
      "/articles/why-two-people-with-the-same-mbti-type-can-be-completely-different",
      "/articles/manufactured-consensus-and-social-pressure",
      "/articles/impression-management-and-social-camouflage",
      "/tests/big-five",
      "/guides/social-mechanics-and-influence",
    ],
    more: [
      "/articles/why-two-people-with-the-same-mbti-type-can-be-completely-different",
      "/articles/manufactured-consensus-and-social-pressure",
      "/articles/impression-management-and-social-camouflage",
    ],
    doiCount: 6,
    moreCategories: ["Personality & MBTI", "Social Mechanics & Influence"],
  },
  "/articles/typology-for-beginners": {
    number: "25",
    title: "Typology for Beginners: A Plain-English Guide to Personality Types",
    searchTitle: "Personality Typology for Beginners: MBTI & Jung",
    illustration: "typology-four-preference-pairs.svg",
    caption:
      "MBTI organizes personality preferences into four pairs. Dimensional models instead represent individual differences along continuous scales.",
    headings: [
      "What Is Personality Typology? (Categories vs. Traits)",
      "How Carl Jung's Ideas Led to the 16 Personality Types",
      "The Four MBTI Letter Pairs Explained Simply",
      "Where Typology Helps—and Where It Falls Short",
      "How to Explore Your Type Without Getting Boxed In",
    ],
    links: [
      "/articles/mbti-vs-big-five-whats-the-difference",
      "/articles/cognitive-functions-explained",
      "/articles/cognitive-function-stacks",
      "/articles/why-your-mbti-type-isnt-your-personality",
      "/articles/is-mbti-scientifically-valid",
      "/mbti",
      "/tests/mbti",
      "/tests/big-five",
    ],
    more: [
      "/articles/mbti-vs-big-five-whats-the-difference",
      "/articles/why-your-mbti-type-isnt-your-personality",
      "/articles/cognitive-function-stacks",
    ],
  },
  "/articles/is-mbti-scientifically-valid": {
    number: "33",
    title: "Is MBTI Scientifically Valid? A Fair Look at the Evidence",
    searchTitle: "Is MBTI Scientifically Valid? Research & Limits",
    illustration: "mbti-evidence-and-limitations.svg",
    caption:
      "MBTI can provide a vocabulary for self-reflection, but its categorical structure, predictive validity and cognitive function theory have important empirical limitations.",
    headings: [
      "The Short Answer: What Psychometric Research Actually Shows",
      "Four Key Dimensions of Scientific Validity in the MBTI",
      "Why Binary Types Create Measurement Problems",
      "What the MBTI Is Still Useful For (When Used Responsibly)",
    ],
    links: [
      "/articles/mbti-vs-big-five-whats-the-difference",
      "/articles/can-your-mbti-type-change",
      "/articles/common-mbti-typing-mistakes",
      "/articles/why-your-mbti-type-isnt-your-personality",
      "/articles/what-the-big-five-actually-measures",
      "/tests/big-five",
      "/mbti",
    ],
    more: [
      "/articles/mbti-vs-big-five-whats-the-difference",
      "/articles/common-mbti-typing-mistakes",
      "/articles/can-your-mbti-type-change",
    ],
  },
  "/articles/intj-vs-infj": {
    number: "35",
    title: "INTJ vs. INFJ: Two Visionaries, Two Different Operating Systems",
    searchTitle: "INTJ vs. INFJ: Ni–Se and Te–Fi vs. Fe–Ti",
    illustration: "intj-infj-comparison.svg",
    caption:
      "INTJ and INFJ share proposed dominant and inferior functions but differ in their auxiliary and tertiary functions. This ordering belongs to typology theory.",
    headings: [
      "Why INTJ and INFJ Look Similar on the Surface (Shared Ni–Se Axis)",
      "INTJ vs. INFJ: Side-by-Side Comparison",
      "The Core Split: Te–Fi vs. Fe–Ti in Everyday Decisions",
      "How to Tell Whether You Lean INTJ or INFJ",
    ],
    links: [
      "/articles/cognitive-function-stacks",
      "/articles/infj-vs-infp",
      "/articles/common-mbti-typing-mistakes",
      "/articles/cognitive-functions-explained",
      "/tests/cognitive-functions",
      "/mbti",
    ],
    more: [
      "/articles/infj-vs-infp",
      "/articles/cognitive-function-stacks",
      "/articles/common-mbti-typing-mistakes",
    ],
    doiCount: 2,
    tableRows: 6,
    wordRange: [1600, 1800],
  },
  "/articles/enfp-vs-infp": {
    number: "36",
    title: "ENFP vs. INFP: Same Heart, Different Energy",
    searchTitle: "ENFP vs. INFP: Ne–Fi vs. Fi–Ne Explained",
    illustration: "enfp-infp-comparison.svg",
    caption:
      "ENFP and INFP share the same four proposed cognitive functions in different orders. These stacks are theoretical preference hierarchies, not measured cognitive abilities.",
    headings: [
      "Same Four Functions, Different Driver: Ne–Fi vs. Fi–Ne",
      "ENFP vs. INFP: Side-by-Side Comparison",
      "Why ENFPs Often Mistype as INFPs (and Vice Versa)",
      "How Each Type Handles Conflict, Projects, and Overwhelm",
    ],
    links: [
      "/articles/introversion-vs-social-anxiety",
      "/articles/common-mbti-typing-mistakes",
      "/articles/can-your-mbti-type-change",
      "/articles/cognitive-function-stacks",
      "/articles/infj-vs-infp",
      "/mbti",
      "/tests/cognitive-functions",
    ],
    more: [
      "/articles/infj-vs-infp",
      "/articles/introversion-vs-social-anxiety",
      "/articles/common-mbti-typing-mistakes",
    ],
    doiCount: 2,
    tableRows: 6,
    wordRange: [1600, 1800],
  },
  "/articles/common-mbti-typing-mistakes": {
    number: "38",
    title: "Common MBTI Typing Mistakes (and Why So Many People Mistype Themselves)",
    searchTitle: "7 Common MBTI Typing Mistakes & Self-Report Bias",
    illustration: "mbti-typing-pitfalls.svg",
    caption:
      "Self-report biases, stereotypes and situational behavior can influence personality typing. Treat type classifications as tentative.",
    headings: [
      "Why Self-Typing Is Harder Than It Looks",
      "Seven Common MBTI Typing Mistakes",
      "How Big Five Traits and Attachment Patterns Muddy the Picture",
      "A Step-by-Step Way to Verify Your Best-Fit Preferences",
    ],
    links: [
      "/articles/is-mbti-scientifically-valid",
      "/articles/introversion-vs-social-anxiety",
      "/articles/can-your-mbti-type-change",
      "/articles/why-your-mbti-type-isnt-your-personality",
      "/articles/cognitive-function-stacks",
      "/articles/why-two-people-with-the-same-mbti-type-can-be-completely-different",
      "/tests/cognitive-functions",
      "/tests/big-five",
    ],
    more: [
      "/articles/is-mbti-scientifically-valid",
      "/articles/can-your-mbti-type-change",
      "/articles/why-your-mbti-type-isnt-your-personality",
    ],
    doiCount: 4,
    tableRows: 7,
    wordRange: [1500, 1800],
  },
  "/articles/famous-historical-figures-mbti-types": {
    number: "40",
    title: "Famous Historical Figures by MBTI Type: Informed Speculation",
    searchTitle: "Historical Figures and MBTI Types: Speculation",
    illustration: "historical-mbti-speculation.svg",
    caption:
      "Retrospective MBTI assignments are speculative interpretations rather than verified personality assessment results.",
    headings: [
      "How Retrospective Typing Works—and Why It Is Always Speculative",
      "Illustrative Historical Examples Across the Four Temperaments",
      "Why Two Typologists Often Assign Different Types to the Same Historical Figure",
      "What Historical Case Studies Can (and Cannot) Teach About Personality",
    ],
    links: [
      "/articles/common-mbti-typing-mistakes",
      "/articles/carl-jung-theories-explained",
      "/articles/typology-for-beginners",
      "/articles/is-mbti-scientifically-valid",
      "/articles/why-your-mbti-type-isnt-your-personality",
      "/mbti",
    ],
    more: [
      "/articles/typology-for-beginners",
      "/articles/carl-jung-theories-explained",
      "/articles/common-mbti-typing-mistakes",
    ],
    doiCount: 1,
    tableRows: 8,
    wordRange: [1500, 1700],
  },
  "/articles/sigmund-freud-theories-explained": {
    number: "26",
    title: "Sigmund Freud's Theories Explained: What Still Matters Today",
    searchTitle: "Sigmund Freud's Theories: Id, Ego, Superego & Legacy",
    illustration: "freud-structural-model.svg",
    caption:
      "Freud's structural model is a historically influential psychoanalytic theory. The id, ego and superego are conceptual constructs, not established anatomical or neurological structures.",
    headings: [
      "Why Sigmund Freud Still Matters (and Where Modern Psychology Diverges)",
      "Core Pillars of Freudian Theory at a Glance",
      "The Structural Model: Id, Ego, and Superego in Everyday Conflict",
      "What Modern Cognitive and Psychodynamic Science Kept vs. Revised",
    ],
    links: [
      "/articles/defense-mechanisms-examples",
      "/articles/kernberg-levels-of-personality-organization",
      "/articles/masterson-developmental-self-object-relations",
      "/articles/carl-jung-theories-explained",
      "/articles/psychodynamic-therapy",
      "/guides/personality-development",
      "/tests/defense-mechanisms",
    ],
    more: [
      "/articles/carl-jung-theories-explained",
      "/articles/defense-mechanisms-examples",
      "/articles/psychodynamic-therapy",
    ],
    doiCount: 3,
    tableRows: 5,
    wordRange: [1600, 1800],
    moreCategories: [
      "Psychology & Personality",
      "Therapy & Treatment Approaches",
      "Personality & MBTI",
      "Personality Development & Psychodynamic Theory",
    ],
  },
  "/articles/carl-jung-theories-explained": {
    number: "27",
    title: "Carl Jung's Theories Explained: Archetypes, the Shadow and the Path to the Self",
    searchTitle: "Carl Jung's Theories: Archetypes, Shadow & Individuation",
    illustration: "jung-conscious-unconscious.svg",
    caption:
      "Jung's analytical psychology distinguishes conscious experience, personal unconscious material and a proposed collective unconscious. These are historical theoretical constructs, not established neurological systems.",
    headings: [
      "How Carl Jung Broke From Freud to Build Analytical Psychology",
      "Core Concepts in Jungian Psychology",
      "The Persona and the Shadow: Navigating What We Show vs. Repress",
      "Individuation and Psychological Types: How Jung Inspired Modern Typology",
    ],
    links: [
      "/articles/sigmund-freud-theories-explained",
      "/articles/why-some-people-have-extremely-strong-inner-worlds",
      "/articles/typology-for-beginners",
      "/articles/cognitive-functions-explained",
      "/articles/cognitive-function-stacks",
      "/articles/jungian-therapy",
      "/archetype",
      "/tests/cognitive-functions",
    ],
    more: [
      "/articles/sigmund-freud-theories-explained",
      "/articles/jungian-therapy",
      "/articles/typology-for-beginners",
    ],
    doiCount: 4,
    tableRows: 6,
    wordRange: [1600, 1800],
    moreCategories: [
      "Psychology & Personality",
      "Therapy & Treatment Approaches",
      "Personality & MBTI",
      "Personality Development & Psychodynamic Theory",
    ],
  },
  "/articles/defense-mechanisms-examples": {
    number: "31",
    title: "Defense Mechanisms: 12 Examples You Probably Recognize in Yourself",
    searchTitle: "12 Defense Mechanisms: Examples & Defensive Functioning",
    illustration: "defense-mechanisms.svg",
    caption:
      "Defense mechanisms describe possible ways of managing psychological conflict or distress. A behavior can have many explanations, and no single example establishes which defense a person is using.",
    headings: [
      "What Psychological Defense Mechanisms Actually Do",
      "12 Common Defense Mechanisms Across Three Levels",
      "Everyday Examples: How Primitive, Neurotic, and Mature Defenses Differ",
      "Adaptive Protection vs. Rigid Defensiveness",
    ],
    links: [
      "/articles/sigmund-freud-theories-explained",
      "/articles/kernberg-levels-of-personality-organization",
      "/articles/secure-attachment-vs-emotional-detachment",
      "/articles/schema-therapy",
      "/articles/elinor-greenberg-personality-adaptations",
      "/tests/defense-mechanisms",
      "/guides/personality-development",
    ],
    more: [
      "/articles/sigmund-freud-theories-explained",
      "/articles/schema-therapy",
      "/articles/elinor-greenberg-personality-adaptations",
    ],
    doiCount: 1,
    tableRows: 12,
    wordRange: [1500, 1800],
    moreCategories: [
      "Psychology & Personality",
      "Therapy & Treatment Approaches",
      "Personality & MBTI",
      "Personality Development & Psychodynamic Theory",
    ],
  },
};
const normalizedDossiers = {
  "/articles/why-avoidant-people-pull-away-when-they-care": {
    number: "01",
    more: [
      "/articles/why-someone-can-love-you-and-still-push-you-away",
      "/articles/avoidance-vs-healthy-independence",
      "/articles/secure-attachment-vs-emotional-detachment",
    ],
  },
  "/articles/the-pursuer-distancer-cycle-explained": {
    number: "02",
    more: [
      "/articles/why-anxious-and-avoidant-people-become-addicted-to-each-other",
      "/articles/what-actually-happens-during-an-attachment-trigger",
      "/articles/karpman-drama-triangle",
    ],
  },
  "/articles/why-anxious-and-avoidant-people-become-addicted-to-each-other": {
    number: "03",
    more: [
      "/articles/the-pursuer-distancer-cycle-explained",
      "/articles/why-intermittent-reinforcement-makes-relationships-feel-addictive",
      "/articles/love-bombing-trauma-bonding-toxic-relationships",
    ],
  },
  "/articles/what-actually-happens-during-an-attachment-trigger": {
    number: "04",
    more: [
      "/articles/why-some-people-need-reassurance-constantly",
      "/articles/the-pursuer-distancer-cycle-explained",
      "/articles/disorganized-fearful-avoidant-attachment",
    ],
  },
  "/articles/why-someone-can-love-you-and-still-push-you-away": {
    number: "05",
    more: [
      "/articles/why-avoidant-people-pull-away-when-they-care",
      "/articles/disorganized-fearful-avoidant-attachment",
      "/articles/secure-attachment-vs-emotional-detachment",
    ],
  },
  "/articles/why-some-people-need-reassurance-constantly": {
    number: "07",
    more: [
      "/articles/what-actually-happens-during-an-attachment-trigger",
      "/articles/the-psychology-of-people-pleasing",
      "/articles/codependency-vs-anxious-attachment",
    ],
  },
  "/articles/avoidance-vs-healthy-independence": {
    number: "08",
    more: [
      "/articles/secure-attachment-vs-emotional-detachment",
      "/articles/why-avoidant-people-pull-away-when-they-care",
      "/articles/the-two-dimensions-of-attachment",
    ],
  },
  "/articles/why-intermittent-reinforcement-makes-relationships-feel-addictive": {
    number: "09",
    more: [
      "/articles/why-anxious-and-avoidant-people-become-addicted-to-each-other",
      "/articles/love-bombing-trauma-bonding-toxic-relationships",
      "/articles/what-actually-happens-during-an-attachment-trigger",
    ],
  },
  "/articles/the-psychology-of-people-pleasing": {
    number: "15",
    more: [
      "/articles/codependency-vs-anxious-attachment",
      "/articles/why-some-people-need-reassurance-constantly",
      "/articles/karpman-drama-triangle",
    ],
  },
  "/articles/personality-traits-vs-personality-disorders": {
    number: "18",
    more: [
      "/articles/what-the-big-five-actually-measures",
      "/articles/psychopathy-vs-sociopathy-vs-antisocial-personality-disorder",
      "/articles/defense-mechanisms-examples",
    ],
  },
  "/articles/the-two-dimensions-of-attachment": {
    number: "21",
    more: [
      "/articles/disorganized-fearful-avoidant-attachment",
      "/articles/secure-attachment-vs-emotional-detachment",
      "/articles/avoidance-vs-healthy-independence",
    ],
  },
  "/articles/disorganized-fearful-avoidant-attachment": {
    number: "24",
    more: [
      "/articles/the-two-dimensions-of-attachment",
      "/articles/why-someone-can-love-you-and-still-push-you-away",
      "/articles/what-actually-happens-during-an-attachment-trigger",
    ],
    tableRows: 5,
  },
  "/articles/karpman-drama-triangle": {
    number: "28",
    more: [
      "/articles/codependency-vs-anxious-attachment",
      "/articles/the-psychology-of-people-pleasing",
      "/articles/karpman-drama-triangle-vs-object-relations",
    ],
    references: 4,
    doiCount: 2,
  },
  "/articles/codependency-vs-anxious-attachment": {
    number: "29",
    more: [
      "/articles/the-psychology-of-people-pleasing",
      "/articles/karpman-drama-triangle",
      "/articles/why-some-people-need-reassurance-constantly",
    ],
    references: 5,
    doiCount: 4,
  },
  "/articles/love-bombing-trauma-bonding-toxic-relationships": {
    number: "30",
    more: [
      "/articles/why-intermittent-reinforcement-makes-relationships-feel-addictive",
      "/articles/why-anxious-and-avoidant-people-become-addicted-to-each-other",
      "/articles/psychopathy-vs-sociopathy-vs-antisocial-personality-disorder",
    ],
    references: 5,
    doiCount: 2,
  },
  "/articles/psychopathy-vs-sociopathy-vs-antisocial-personality-disorder": {
    number: "32",
    more: [
      "/articles/personality-traits-vs-personality-disorders",
      "/articles/love-bombing-trauma-bonding-toxic-relationships",
      "/articles/defense-mechanisms-examples",
    ],
    references: 5,
    doiCount: 4,
  },
  "/articles/cognitive-functions-explained": {
    number: "37",
    references: 5,
    doiCount: 5,
    contextualLink: "/articles/cognitive-function-stacks",
  },
  "/articles/can-your-mbti-type-change": {
    number: "39",
    contextualLink: "/articles/can-personality-really-change",
  },
};
const personalityFallbackCases = [
  "/articles/what-hexaco-adds-to-the-big-five",
  "/articles/what-high-sensitivity-actually-is",
];
const mbtiLinks = ["/mbti/esfp", "/mbti/esfj"];
const attachmentLinks = ["/tests/attachment-style", "/attachment/anxious", codependency];

const cases = {
  "/account-data": [],
  "/billing": [],
  "/tests/big-five": [],
  "/tests/attachment-style": [],
  "/tests/cognitive-functions": [],
  "/archetype": [],
  "/tests/defense-mechanisms": [],
  "/guides/personality-development": [],
  "/articles/psychodynamic-therapy": [],
  "/articles/jungian-therapy": [],
  "/articles/schema-therapy": [],
  "/articles/kernberg-levels-of-personality-organization": [],
  "/articles/masterson-developmental-self-object-relations": [],
  "/articles/elinor-greenberg-personality-adaptations": [],
  "/trauma/depersonalization-derealization-disorder": [],
  "/tests/symbolic-metaphor": [],
  "/tests/psychological-flexibility": [],
  "/tests/perceptual-inkblot": [],
  "/tests/intolerance-of-uncertainty": [],
  "/anxiety-disorders/social-anxiety-disorder": [],
  "/anxiety-disorders/generalized-anxiety-disorder": [],
  [evo]: [dim, clinical],
  [dim]: [evo, clinical],
  [hsp]: [hspArticle],
  [resilience]: [resilienceArticle],
  [love]: [loveArticle],
  [loveArticle]: [love, "/mbti", "/attachment/anxious"],
  [clinical]: [dim],
  [hspArticle]: [hsp],
  [resilienceArticle]: [resilience],
  "/mbti": mbtiLinks,
  "/tests/mbti": [],
  "/guides/social-mechanics-and-influence": [],
  "/articles/manufactured-consensus-and-social-pressure": [],
  "/articles/impression-management-and-social-camouflage": [],
  ...Object.fromEntries(
    Object.entries(expandedDossiers).map(([path, definition]) => [path, definition.links]),
  ),
  ...Object.fromEntries(personalityFallbackCases.map((path) => [path, []])),
  ...Object.fromEntries(Object.keys(normalizedDossiers).map((path) => [path, []])),
  "/articles/karpman-drama-triangle-vs-object-relations": [],
  "/articles/understanding-the-dark-triad": [],
  [mbtiBigFive]: [
    "/mbti",
    "/tests/big-five",
    ...mbtiBigFiveSiblings,
    "/articles/what-the-big-five-actually-measures",
    "/articles/why-your-mbti-type-isnt-your-personality",
    "/articles/can-personality-really-change",
  ],
  "/articles/cognitive-function-stacks": mbtiLinks,
  "/articles/cognitive-functions-explained": mbtiLinks,
  "/articles/infj-vs-infp": [],
  [reass]: attachmentLinks,
  [pleasing]: attachmentLinks,
  [codependency]: [reass, pleasing],
  "/attachment/anxious": [reass, pleasing],
  "/articles": [reass, pleasing],
};

function schemas(html) {
  return [
    ...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g),
  ].flatMap(([, raw]) => {
    const json = JSON.parse(raw);
    return json["@graph"] ?? [json];
  });
}
function bodyContent(html) {
  return html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "");
}
function plainText(html) {
  return html
    .replace(/<[^>]+>/g, "")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/\s+/g, " ")
    .trim();
}

for (const [pathname, links] of Object.entries(cases)) {
  const response = await app.fetch(new Request(base + pathname));
  assert.equal(response.status, 200, pathname);
  const html = await response.text();
  const content = bodyContent(html);
  const main = content.match(/<main[\s\S]*?<\/main>/)?.[0] ?? content;
  assert.equal([...main.matchAll(/<h1\b/g)].length, 1, pathname + " H1 count");
  assert.ok(html.includes(`rel="canonical" href="${base + pathname}"`), pathname + " canonical");
  const noindex = /<meta[^>]*name="robots"[^>]*content="[^"]*noindex[^"]*nofollow/.test(html);
  assert.equal(noindex, ["/billing", "/account-data"].includes(pathname), pathname + " robots");
  for (const link of links) {
    assert.ok(
      main.match(/<a\b[^>]*>/g)?.some((tag) => tag.includes(`href="${link}"`)),
      pathname + " → " + link,
    );
  }
  if ([dim, hsp, resilience].includes(pathname)) {
    assert.ok(plainText(main).includes("Sample Items & What Scores Mean"), pathname);
    assert.ok(plainText(main).includes("Lower scores:"), pathname);
    assert.ok(plainText(main).includes("Higher scores:"), pathname);
  }
  if (pathname === evo) {
    for (const heading of [
      "What It Measures",
      "The Personality Styles & Distress Domains",
      "Methodology & Scoring",
      "Frequently Asked Questions",
    ]) {
      assert.ok(plainText(main).includes(heading), heading);
    }
    const faq = schemas(html).find((item) => item["@type"] === "FAQPage");
    assert.equal(faq?.mainEntity.length, 5);
    for (const q of faq.mainEntity) {
      assert.ok(plainText(main).includes(q.name), q.name);
      assert.ok(plainText(main).includes(q.acceptedAnswer.text), q.name + " answer");
    }
  }
  if (pathname === mbtiBigFive) {
    assert.equal(
      plainText(main.match(/<h1\b[^>]*>[\s\S]*?<\/h1>/)?.[0] ?? ""),
      "MBTI vs. Big Five: What's the Difference?",
    );
    assert.equal(
      plainText(html.match(/<title>[\s\S]*?<\/title>/)?.[0] ?? ""),
      "MBTI vs. Big Five (OCEAN): Key Differences & Research | Cosmic Dossier",
    );
    assert.ok(plainText(main).includes("Updated December 31, 2026"));
    assert.ok(main.includes("/images/articles/mbti-vs-big-five.svg"));
    assert.ok(
      plainText(main).includes(
        "MBTI categorizes preferences into type combinations, while the Big Five describes continuous traits. The models are not interchangeable; the Big Five has substantially stronger empirical support as a trait framework.",
      ),
    );
    assert.ok(main.includes("<table"));
    assert.ok(main.includes('scope="col"'));
    assert.ok(main.includes('scope="row"'));
    // Check that the text links and callout render as HTML, not just the related cards.
    const body = main.split("RELATED FILES")[0];
    for (const heading of [
      "MBTI vs. Big Five: Side-by-Side Comparison",
      "How MBTI Letters Map Onto the Big Five",
      "The Missing Fifth Factor: Neuroticism",
      "What Psychometric Research Says",
      "When to Use Each Personality Framework",
      "Frequently Asked Questions",
      "References and Further Reading",
    ]) {
      assert.ok(
        [...body.matchAll(/<h2\b[^>]*>([\s\S]*?)<\/h2>/g)].some(
          ([, text]) => plainText(text) === heading,
        ),
        heading,
      );
    }
    for (const link of ["/mbti", "/tests/big-five", ...mbtiBigFiveSiblings]) {
      assert.ok(
        body.match(/<a\b[^>]*>/g)?.some((tag) => tag.includes(`href="${link}"`)),
        link,
      );
    }
    assert.ok(!body.includes("[[mbti-big-five-assessment-cta]]"));
    const schema = schemas(html);
    assert.equal(schema.find((item) => item["@type"] === "Article")?.dateModified, "2026-12-31");
    const faq = schema.find((item) => item["@type"] === "FAQPage");
    assert.equal(faq?.mainEntity.length, 5);
    for (const q of faq.mainEntity) {
      assert.ok(plainText(main).includes(q.name), q.name);
      assert.ok(plainText(main).includes(q.acceptedAnswer.text), q.name + " answer");
    }
    const moreFiles = main.split("MORE FILES")[1] ?? "";
    for (const link of [
      "/articles/what-the-big-five-actually-measures",
      "/articles/why-your-mbti-type-isnt-your-personality",
      "/articles/can-personality-really-change",
    ]) {
      assert.ok(moreFiles.includes(`href="${link}"`), link);
    }
    assert.ok(!moreFiles.includes("/articles/why-avoidant-people-pull-away-when-they-care"));
  }
  if (pathname === "/articles/infj-vs-infp") {
    assert.equal(
      plainText(main.match(/<h1\b[^>]*>[\s\S]*?<\/h1>/)?.[0] ?? ""),
      "INFJ vs. INFP: How to Tell These Idealistic Types Apart",
    );
    assert.ok(plainText(main).includes("DOSSIER #34"));
    assert.ok(plainText(main).includes("Updated December 31, 2026"));
    assert.ok(main.includes("/images/articles/infj-infp-comparison.svg"));
    assert.ok(
      plainText(main).includes(
        "Despite sharing three MBTI letters, INFJ and INFP have different proposed function stacks within Jungian typology. These are theoretical constructs.",
      ),
    );
    const table = main.match(/<table\b[^>]*>[\s\S]*?<\/table>/)?.[0] ?? "";
    assert.ok(table, "Dossier #34 must render a semantic comparison table");
    assert.equal([...table.matchAll(/scope="col"/g)].length, 3);
    assert.equal([...table.matchAll(/scope="row"/g)].length, 5);
    for (const label of [
      "Dominant and auxiliary functions",
      "Tertiary and inferior functions",
      "Decision-making lens",
      "Time and structure",
      "Stress response and grip language",
    ]) {
      assert.ok(plainText(table).includes(label), label);
    }
    assert.ok(!plainText(main).includes("| Dimension | INFJ | INFP |"));
    const schema = schemas(html);
    assert.equal(schema.find((item) => item["@type"] === "Article")?.dateModified, "2026-12-31");
    assert.equal(schema.find((item) => item["@type"] === "FAQPage")?.mainEntity.length, 5);
    const sitemap = readFileSync(new URL("../public/sitemap.xml", import.meta.url), "utf8");
    assert.ok(sitemap.includes(`<loc>${base + pathname}</loc><lastmod>2026-12-31</lastmod>`));
  }
  const batchArticle = expandedDossiers[pathname];
  if (batchArticle) {
    assert.ok(plainText(main).includes(`DOSSIER #${batchArticle.number}`));
    assert.equal(plainText(main.match(/<h1\b[^>]*>[\s\S]*?<\/h1>/)?.[0] ?? ""), batchArticle.title);
    assert.equal(
      plainText(html.match(/<title>[\s\S]*?<\/title>/)?.[0] ?? ""),
      `${batchArticle.searchTitle} | Cosmic Dossier`,
    );
    const description = html.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? "";
    assert.ok(plainText(description).length >= 130 && plainText(description).length <= 155);
    assert.ok(plainText(main).includes("Updated December 31, 2026"));
    assert.ok(plainText(main).includes("9 min read"));
    assert.ok(main.includes(`/images/articles/${batchArticle.illustration}`));
    assert.ok(plainText(main).includes(batchArticle.caption));
    const body = main.split("RELATED FILES")[0].split("MORE FILES")[0];
    assert.ok(body.includes("<table"));
    assert.ok(body.includes('scope="col"'));
    assert.ok(body.includes('scope="row"'));
    if (batchArticle.tableRows) {
      const table = body.match(/<table\b[^>]*>[\s\S]*?<\/table>/)?.[0] ?? "";
      assert.equal([...table.matchAll(/scope="row"/g)].length, batchArticle.tableRows);
      assert.ok(!body.includes("| --- |"));
    }
    if (batchArticle.wordRange) {
      const editorialBody = body
        .split('class="panel mt-10 p-6 sm:p-9"')[1]
        .split("References and Further Reading")[0]
        .replace(/<figure\b[^>]*>[\s\S]*?<\/figure>|<aside\b[^>]*>[\s\S]*?<\/aside>/g, "");
      const words =
        plainText(editorialBody.replace(/<[^>]+>/g, " ")).match(
          /[\p{L}\p{N}]+(?:[-’'][\p{L}\p{N}]+)*/gu,
        ) ?? [];
      const [min, max] = batchArticle.wordRange;
      assert.ok(
        words.length >= min && words.length <= max,
        pathname + " body words " + words.length,
      );
    }
    const headings = [...body.matchAll(/<h2\b[^>]*>([\s\S]*?)<\/h2>/g)].map(([, text]) =>
      plainText(text),
    );
    for (const heading of [
      ...batchArticle.headings,
      "Frequently Asked Questions",
      "References and Further Reading",
    ]) {
      assert.ok(headings.includes(heading), heading);
    }
    for (const link of batchArticle.links) {
      assert.ok(
        body.match(/<a\b[^>]*>/g)?.some((tag) => tag.includes(`href="${link}"`)),
        pathname + " inline link " + link,
      );
    }
    assert.equal(
      [...body.matchAll(/href="https:\/\/doi\.org\//g)].length,
      batchArticle.doiCount ?? 5,
    );
    assert.ok(!body.includes("-assessment-cta]]"));
    assert.ok(
      plainText(body).includes(
        "This article is for educational and self-reflection purposes only.",
      ),
    );
    const schema = schemas(html);
    const articleSchema = schema.find((item) => item["@type"] === "Article");
    assert.equal(articleSchema?.headline, batchArticle.title);
    assert.equal(articleSchema?.dateModified, "2026-12-31");
    const faq = schema.find((item) => item["@type"] === "FAQPage");
    assert.equal(faq?.mainEntity.length, 5);
    for (const q of faq.mainEntity) {
      assert.ok(plainText(body).includes(q.name), q.name);
      assert.ok(plainText(body).includes(q.acceptedAnswer.text), q.name + " answer");
    }
    const sitemap = readFileSync(new URL("../public/sitemap.xml", import.meta.url), "utf8");
    assert.ok(sitemap.includes(`<loc>${base + pathname}</loc><lastmod>2026-12-31</lastmod>`));
    const more = main.split("MORE FILES")[1]?.split("</section>")[0] ?? "";
    for (const link of batchArticle.more) {
      assert.ok(more.includes(`href="${link}"`), "more files: " + link);
    }
  }
  if (batchArticle || personalityFallbackCases.includes(pathname)) {
    const more = main.split("MORE FILES")[1]?.split("</section>")[0] ?? "";
    const cards = [...more.matchAll(/href="(\/articles\/[^"]+)"/g)].map(([, link]) => link);
    assert.equal(cards.length, 3, pathname + " More Files count");
    assert.equal(new Set(cards).size, 3, pathname + " unique More Files");
    assert.ok(!cards.includes(pathname), pathname + " no self link");
    for (const link of [
      "/articles/why-avoidant-people-pull-away-when-they-care",
      "/articles/the-pursuer-distancer-cycle-explained",
      "/articles/why-anxious-and-avoidant-people-become-addicted-to-each-other",
    ]) {
      assert.ok(!cards.includes(link), pathname + " no generic attachment fallback");
    }
    const categories = [
      ...more.matchAll(
        /<p class="text-\[0\.65rem\] uppercase tracking-widest text-primary\/70">([^<]+)<\/p>/g,
      ),
    ].map(([, category]) => plainText(category));
    assert.equal(categories.length, 3);
    for (const category of categories) {
      assert.ok(
        (
          batchArticle?.moreCategories ?? [
            "Personality & MBTI",
            "Personality",
            "Psychology & Personality",
            "Sensitivity & Emotional Style",
          ]
        ).includes(category),
        pathname + " More Files category " + category,
      );
    }
    const related = main.split("RELATED FILES")[1]?.split("</section>")[0] ?? "";
    for (const link of cards) {
      assert.ok(!related.includes(`href="${link}"`), pathname + " no repeated card");
    }
  }
  const normalized = normalizedDossiers[pathname];
  if (normalized) {
    assert.ok(plainText(main).includes(`DOSSIER #${normalized.number}`), pathname);
    assert.ok(plainText(main).includes("Updated December 31, 2026"), pathname);
    const schema = schemas(html);
    assert.equal(
      schema.find((item) => item["@type"] === "Article")?.dateModified,
      "2026-12-31",
      pathname,
    );
    assert.ok(
      schema.find((item) => item["@type"] === "FAQPage")?.mainEntity.length >= 4,
      pathname + " FAQ",
    );
    const sitemap = readFileSync(new URL("../public/sitemap.xml", import.meta.url), "utf8");
    assert.ok(
      sitemap.includes(`<loc>${base + pathname}</loc><lastmod>2026-12-31</lastmod>`),
      pathname,
    );
    const more = main.split("MORE FILES")[1]?.split("</section>")[0] ?? "";
    const cards = [...more.matchAll(/href="(\/articles\/[^"]+)"/g)].map(([, link]) => link);
    if (normalized.more) {
      assert.deepEqual(cards, normalized.more, pathname + " exact More Files");
      const related = main.split("RELATED FILES")[1]?.split("</section>")[0] ?? "";
      for (const link of cards)
        assert.ok(!related.includes(`href="${link}"`), pathname + " no repeated card");
    }
    if (normalized.references || normalized.tableRows) {
      const headings = [...main.matchAll(/<h2\b[^>]*>([\s\S]*?)<\/h2>/g)].map(([, h]) =>
        plainText(h),
      );
      assert.equal(
        headings.filter((h) => /^(Academic References|References and Further Reading)$/i.test(h))
          .length,
        1,
        pathname + " one bibliography",
      );
      assert.ok(headings.includes("References and Further Reading"));
    }
    if (normalized.references) {
      const refSection = main.split("References and Further Reading")[1].split("</section>")[0];
      assert.equal(
        [...refSection.matchAll(/<li\b/g)].length,
        normalized.references,
        pathname + " academic citations",
      );
      assert.equal(
        [...refSection.matchAll(/href="https:\/\/doi\.org\//g)].length,
        normalized.doiCount,
        pathname + " clickable DOI count",
      );
    }
    if (normalized.tableRows) {
      const tables = [...main.matchAll(/<table\b[^>]*>[\s\S]*?<\/table>/g)].map(([table]) => table);
      const table = tables.find((t) => plainText(t).includes("Core relational fear"));
      assert.ok(table, pathname + " semantic comparison table");
      assert.equal([...table.matchAll(/scope="col"/g)].length, 4);
      assert.equal([...table.matchAll(/scope="row"/g)].length, normalized.tableRows);
      assert.ok(!main.includes("| --- | --- | --- | --- |"));
      assert.ok(plainText(table).includes("Internal experience"));
    }
    if (normalized.contextualLink) {
      const body = main
        .split('class="panel mt-10 p-6 sm:p-9"')[1]
        .split("RELATED FILES")[0]
        .split("MORE FILES")[0];
      assert.ok(
        body.includes(`href="${normalized.contextualLink}"`),
        pathname + " inline differentiation link",
      );
    }
    if (pathname === "/articles/psychopathy-vs-sociopathy-vs-antisocial-personality-disorder") {
      assert.ok(
        main
          .split("RELATED FILES")[1]
          ?.split("</section>")[0]
          .includes('href="/articles/understanding-the-dark-triad"'),
      );
    }
  }
  if ([reass, pleasing].includes(pathname)) {
    assert.ok(main.includes('dateTime="2026-12-31"') || main.includes('datetime="2026-12-31"'));
    const schema = schemas(html);
    assert.equal(schema.find((item) => item["@type"] === "Article")?.dateModified, "2026-12-31");
    assert.ok(schema.find((item) => item["@type"] === "FAQPage")?.mainEntity.length >= 4);
    assert.ok(plainText(main).includes("References and further reading"));
  }
  console.log("PASS", pathname);
}

// Confirm disabling the release still hides content and the cross-link.
process.env.EVOLUTIONARY_ASSESSMENT_ENABLED = "false";
const unavailable = await app.fetch(new Request(base + evo));
const unavailableHtml = await unavailable.text();
assert.ok(unavailableHtml.includes("Assessment unavailable"));
assert.ok(unavailableHtml.includes("noindex,nofollow"));
assert.ok(!bodyContent(unavailableHtml).includes("What It Measures"));
const dimDisabled = await app.fetch(new Request(base + dim));
assert.ok(
  !bodyContent(await dimDisabled.text()).match(
    /<a\b[^>]*href="\/assessments\/evolutionary-personality-inventory"/g,
  ),
);
console.log("PASS evolutionary release gate");
console.log(`Verified ${Object.keys(cases).length} built SSR pages.`);
