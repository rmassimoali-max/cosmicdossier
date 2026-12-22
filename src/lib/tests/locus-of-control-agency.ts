import { AGREE_5, buildDims } from "./build";
import { scoreDimensions, type TestDef } from "./types";

const { items, dimensions } = buildDims("loc", [
  {
    key: "internal",
    label: "Internal Agency & Self-Efficacy",
    blurb: "Belief that deliberate choices, skill and strategy can influence outcomes.",
    low: "You report less confidence that changing your own approach will make a difference. This may reflect real constraints or recent experiences, not a lack of ability. Look for one action whose effect you can observe.",
    mid: "You see some room for personal influence, while recognizing that effort alone cannot settle every outcome. Notice where your confidence changes with the task or resources available.",
    high: "You tend to invest in preparation, skill and adjustments to strategy. This can support persistence and initiative. Distinguish responsibility for your choices from responsibility for the entire outcome.",
    archetypes: [],
    items: [
      "When a plan stalls, I look for a different strategy before waiting for circumstances to change.",
      "I can develop skills that meaningfully improve my chances of achieving a goal.",
      "-When a difficult goal seems out of reach, I doubt that changing my approach will help.",
      "-I rarely feel that I can shape the next step after a setback.",
    ],
  },
  {
    key: "chance",
    label: "External / Chance Attribution",
    blurb: "The extent to which you attribute outcomes to timing, luck and unpredictable events.",
    low: "You tend to place less explanatory weight on chance. This can encourage action, but outcomes can still be affected by events no amount of preparation could prevent.",
    mid: "You recognize that timing and unpredictable events can matter without necessarily treating them as the main explanation. Distinguishing uncertainty from impossibility may help you allocate effort.",
    high: "You place considerable weight on luck, timing and unpredictable circumstances. This may reflect realistic limits on control. The useful distinction is between an outcome you cannot guarantee and one you cannot influence at all.",
    archetypes: [],
    items: [
      "Being in the right place at the right time often matters more than careful preparation.",
      "Unexpected events tend to determine how my plans turn out, even when I prepare.",
      "-Most outcomes I care about depend less on luck than on the steps available to me.",
      "-Changes in timing or fortune rarely explain the outcome of my efforts.",
    ],
  },
  {
    key: "powerfulOthers",
    label: "Powerful Others & Systemic Leverage",
    blurb: "Perceived influence of institutions, authority, access and interpersonal power.",
    low: "You report less emphasis on influential people and institutional constraints. Direct effort may feel like a viable route; remain attentive to actual gatekeepers, rules and access barriers.",
    mid: "You recognize the influence of systems and people in authority, while leaving room for direct action. Consider which constraints are fixed and which can be negotiated or navigated.",
    high: "You pay particular attention to how access, hierarchy and institutional decisions shape opportunities. This can support realistic planning in unequal environments. Test assumptions about barriers against current evidence rather than treating all systems as equally restrictive.",
    archetypes: [],
    items: [
      "Access to influential people often shapes opportunities more than individual merit.",
      "In many settings, unwritten power dynamics determine which options are available.",
      "-My progress usually depends little on the decisions of people in authority.",
      "-Institutional hierarchies rarely determine whether I can pursue my goals.",
    ],
  },
  {
    key: "autonomyProtection",
    label: "Hyper-Control & Autonomy Protection",
    blurb:
      "Preference for retaining personal control when dependence or outside influence feels risky.",
    low: "You report relatively little resistance to sharing responsibility or accepting input. This can make collaboration easier, provided your consent and boundaries remain intact.",
    mid: "You value independence but may be willing to share control under some conditions. Notice what makes help feel supportive rather than intrusive and where retaining oversight is genuinely useful.",
    high: "You report a strong preference for retaining control when another person's choices could affect you. Self-protection can be understandable, particularly where trust is limited. Distinguish preserving your autonomy from needing to manage every variable or refusing useful support.",
    archetypes: [],
    items: [
      "Relying on another person for an important outcome feels risky even when they are dependable.",
      "When someone tries to steer my decision, I feel an immediate urge to reclaim control.",
      "-I can accept reliable help without feeling that my independence is threatened.",
      "-I can let someone else manage part of an important task without needing to supervise it.",
    ],
  },
]);

const profiles = {
  internal: {
    label: "Strategic Internal",
    summary:
      "Your responses emphasize deliberate action and confidence in adjusting your approach.",
    strength: "Initiative, adaptive problem-solving and investment in skills you can develop.",
    blindSpot:
      "Over-responsibility: treating outcomes outside your influence as evidence that you did not work hard enough.",
    leverage:
      "Separate the actions you can choose from outcomes you can only influence, then evaluate your strategy rather than blaming yourself for every result.",
    integrated:
      "Deliberate effort is a prominent resource in your responses; the distinction between directing your own actions and controlling outcomes is worth preserving.",
  },
  chance: {
    label: "External / Circumstance-Attuned",
    summary: "Your responses emphasize the role of timing and unpredictable circumstances.",
    strength: "Recognition of uncertainty and limits on personal responsibility.",
    blindSpot: "Underestimating available influence when an outcome cannot be guaranteed.",
    leverage:
      "Identify a small, reversible action that improves your options even if the result remains uncertain.",
    integrated:
      "Your attention to uncertainty invites distinguishing what is genuinely unpredictable from what can still be influenced through a modest action.",
  },
  powerfulOthers: {
    label: "Systemic Realist",
    summary: "Your responses emphasize how authority, institutions and access shape opportunities.",
    strength: "Awareness of gatekeepers, structural constraints and the importance of context.",
    blindSpot:
      "Assuming a barrier is permanent or universal before testing whether a different route exists.",
    leverage:
      "Identify actual constraints, available allies and legitimate alternatives; invest in leverage where there is evidence it exists.",
    integrated:
      "Your responses locate important constraints in institutions and interpersonal power, inviting a distinction between actual barriers and room for action within them.",
  },
  autonomyProtection: {
    label: "Guarded Autonomous",
    summary:
      "Your responses emphasize protecting independence and reducing exposure to others' decisions.",
    strength:
      "Awareness of vulnerability, personal boundaries and the importance of retaining meaningful choice.",
    blindSpot:
      "Over-functioning or rejecting dependable help when sharing control feels more costly than doing everything yourself.",
    leverage:
      "Keep non-negotiable boundaries while testing limited, reversible collaboration with people who have demonstrated reliability.",
    integrated:
      "Protecting autonomy is prominent in your responses; choosing where to retain oversight and where to accept dependable support may be more useful than maximizing control.",
  },
  mixed: {
    label: "Mixed / Context-Dependent",
    summary:
      "No single orientation is clearly elevated above the others. Different control beliefs may coexist or vary by situation.",
    strength: "Potential for considering more than one explanation for an outcome.",
    blindSpot:
      "A broad or modest pattern can obscure which kind of leverage is actually available in a particular situation.",
    leverage:
      "Compare a recent success and setback: what was yours to choose, what depended on other people, and what was unpredictable?",
    integrated:
      "Your agency responses do not point to one clearly dominant orientation; consider how perceived influence and autonomy shift across different settings.",
  },
};

const possibleScores = new Set(Array.from({ length: 17 }, (_, n) => Math.round((n / 16) * 100)));

export function validAgencyScores(scores: Record<string, number>): boolean {
  return (
    Object.keys(scores).length === dimensions.length &&
    dimensions.every((dimension) => possibleScores.has(scores[dimension.key]!))
  );
}

export function agencyProfile(scores: Record<string, number>) {
  if (!validAgencyScores(scores)) return profiles.mixed;
  const ranked = (["internal", "chance", "powerfulOthers", "autonomyProtection"] as const)
    .map((key) => ({ key, score: scores[key]! }))
    .sort((a, b) => b.score - a.score);
  const [first, second] = ranked;
  // Descriptive design rule, not an empirically validated classification.
  return first && second && first.score >= 66 && first.score - second.score >= 12
    ? profiles[first.key]
    : profiles.mixed;
}

export const LOCUS_OF_CONTROL_AGENCY_TEST: TestDef = {
  slug: "locus-of-control-agency",
  name: "Locus of Control & Agency Inventory",
  category: "Sensitivity & Emotional Style",
  tagline:
    "Explore how you attribute outcomes—and where you invest strategic effort vs. defensive control.",
  metaDescription:
    "Explore internal agency, chance attribution, systemic influence and autonomy protection with a free, original 16-item locus of control reflection.",
  whatItMeasures:
    "Four independent dimensions describe perceived personal influence, the role of chance, the influence of powerful others and how strongly you protect your autonomy. Perceived control is not the same as actual control, and systemic barriers can be real.",
  background:
    "Rotter’s locus of control framework concerns expectations about what influences outcomes. Bandura’s self-efficacy concerns perceived capability to act, while Levenson distinguished chance from powerful-others attribution. This original inventory combines those ideas with an exploratory autonomy-protection dimension informed by reactance. It is not their validated instruments. Each dimension has four items, two reverse-keyed (6 minus the response); the adjusted mean is mapped to 0–100. A named orientation requires a highest score of at least 66 and a lead of at least 12 points; otherwise the profile is mixed. No scores are combined into a single good-or-bad agency index.",
  citation:
    "Theoretical background: Rotter, J. B. (1966). Generalized expectancies for internal versus external control of reinforcement. Psychological Monographs, 80(1), 1–28. Bandura, A. (1997). Self-efficacy: The exercise of control. W. H. Freeman. Levenson, H. (1981). Differentiating among internality, powerful others, and chance. In Research with the Locus of Control Construct, vol. 1.",
  minutes: "~3 minutes",
  scale: AGREE_5,
  disclaimer:
    "Educational self-reflection only. This original inventory has not been psychometrically validated and is not a diagnostic screen or standardized assessment. Scores describe response ranges, not population percentiles or clinical cutoffs. Profiles are illustrative, not fixed personality types or proof of actual control.",
  items,
  dimensions,
  scoreAnswers: (answers) =>
    items.every(
      (item) =>
        Number.isInteger(answers[item.id]) && answers[item.id]! >= 1 && answers[item.id]! <= 5,
    )
      ? scoreDimensions(items, AGREE_5, answers)
      : {},
  resultLabel: (scores) => agencyProfile(scores).label,
  resultSummary: (scores) =>
    agencyProfile(scores).summary +
    " These orientations can coexist; none implies a diagnosis or a universally better way to respond.",
  resultDetails: (scores) => {
    const profile = agencyProfile(scores);
    return [
      { label: "Core Strength", text: profile.strength },
      { label: "Primary Blind Spot", text: profile.blindSpot },
      { label: "Strategic Leverage", text: profile.leverage },
    ];
  },
  archetypeNote: () => ({
    slugs: [],
    text: "Autonomy protection may be a useful lens on defensive distance or strategic self-sufficiency, but it does not determine an attachment style or archetype.",
  }),
  articleSlugs: [
    "psychological-reactance-and-autonomy-threat",
    "psychological-reactance",
    "what-resilience-really-means",
    "why-some-people-overanalyze-everything",
  ],
  dossierPatch: (scores) => ({ assessmentResults: { "locus-of-control-agency": scores } }),
};
