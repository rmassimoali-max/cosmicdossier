// Deterministic relationship / synastry engine.
import { GROUPS, type Report, type ReportSection } from "./report";
import { isBand, isL, type Profile } from "./profile";
import { ELEMENT_OF, type NatalChart } from "./astro";
import { BIG_FIVE, band } from "./interpret/bigfive";

type Pair = { a: Profile; b: Profile };
type PairRule = {
  kind: "strength" | "friction" | "misunderstanding" | "complement" | "similarity";
  evidence: ("attachment" | "personality" | "astrology" | "clinical" | "general")[];
  when: (p: Pair) => boolean;
  text: (p: Pair) => string;
};

const nameA = (p: Pair) => p.a.name;
const nameB = (p: Pair) => p.b.name;

const P = (
  kind: PairRule["kind"],
  when: PairRule["when"],
  text: string | PairRule["text"],
  evidence: PairRule["evidence"] = ["general"],
): PairRule => ({ kind, evidence, when, text: typeof text === "string" ? () => text : text });

// symmetric helper: true if one side matches x and the other matches y
const pairMatch = (p: Pair, x: (q: Profile) => boolean, y: (q: Profile) => boolean) =>
  (x(p.a) && y(p.b)) || (x(p.b) && y(p.a));

const isAtt = (s: string) => (q: Profile) => q.attachment?.style === s;

export type SynastryEvidence = {
  level: "insufficient" | "partial" | "sufficient";
  sharedDomains: number;
  relationshipDomains: number;
  attachment: boolean;
  personality: boolean;
  astrology: boolean;
  clinicalTraits: boolean;
};

export function synastryEvidence(a: Profile, b: Profile): SynastryEvidence {
  let sharedDomains = 0;
  let relationshipDomains = 0;
  if (a.chart && b.chart) {
    sharedDomains += 1;
  }
  if (a.mbti && b.mbti) {
    sharedDomains += 1;
    relationshipDomains += 1;
  }
  if (a.bigFive && b.bigFive) {
    sharedDomains += 1;
    relationshipDomains += 1;
  }
  if (a.ennea && b.ennea) {
    sharedDomains += 1;
    relationshipDomains += 1;
  }
  if (a.attachment && b.attachment) {
    sharedDomains += 1;
    relationshipDomains += 1;
  }
  if (a.hexaco && b.hexaco) {
    sharedDomains += 1;
    relationshipDomains += 1;
  }

  for (const slug of Object.keys(a.assessmentResults ?? {})) {
    if (b.assessmentResults?.[slug]) sharedDomains += 1;
  }

  const level =
    relationshipDomains === 0
      ? "insufficient"
      : relationshipDomains === 1
        ? "partial"
        : "sufficient";

  return {
    sharedDomains,
    relationshipDomains,
    level,
    attachment: Boolean(a.attachment && b.attachment),
    personality: Boolean(
      (a.mbti && b.mbti) ||
      (a.bigFive && b.bigFive) ||
      (a.ennea && b.ennea) ||
      (a.hexaco && b.hexaco),
    ),
    astrology: Boolean(a.chart && b.chart),
    clinicalTraits: Boolean(
      (a.assessmentResults?.["adhd-traits"] && b.assessmentResults?.["adhd-traits"]) ||
      (a.assessmentResults?.["autism-quotient"] && b.assessmentResults?.["autism-quotient"]),
    ),
  };
}

export const PAIR_RULES: PairRule[] = [
  P(
    "misunderstanding",
    (p) => Boolean(p.a.mbti && p.b.mbti && p.a.mbti.type[0] !== p.b.mbti.type[0]),
    "Different social-energy preferences can make silence or conversation easy to misread.",
    ["personality"],
  ),
  P(
    "friction",
    (p) =>
      Boolean(p.a.attachment && p.b.attachment && p.a.attachment.style !== p.b.attachment.style),
    "Different attachment needs may create disagreement about the timing of reassurance or personal space.",
    ["attachment"],
  ),
  P(
    "friction",
    (p) => pairMatch(p, isAtt("Anxious"), isAtt("Avoidant")),
    (p) =>
      `Anxious and avoidant attachment styles may produce a pursue-withdraw dynamic: one may seek contact to settle while the other seeks distance. This is a possible pattern worth naming, not a predictable outcome for ${nameA(p)} and ${nameB(p)}.`,
    ["attachment"],
  ),
  P(
    "friction",
    (p) => pairMatch(p, isAtt("Anxious"), isAtt("Fearful-Avoidant")),
    "Anxious with fearful-avoidant styles may produce a cycle of closeness followed by distance. This is an interpretive possibility, not a predictable outcome.",
    ["attachment"],
  ),
  P(
    "strength",
    (p) => p.a.attachment?.style === "Secure" && p.b.attachment?.style === "Secure",
    "Two secure-style baselines may make proportional conflict and overnight uncertainty easier to tolerate. This is a possibility, not a promise of compatibility.",
    ["attachment"],
  ),
  P(
    "strength",
    (p) =>
      pairMatch(
        p,
        isAtt("Secure"),
        (q) => q.attachment?.style !== undefined && q.attachment.style !== "Secure",
      ),
    "One secure-style pattern may help stabilize a different attachment pattern, provided it does not become managing rather than relating.",
    ["attachment"],
  ),
  P(
    "friction",
    (p) =>
      pairMatch(
        p,
        (q) => isBand(q, "Neuroticism", "high"),
        (q) => isBand(q, "Neuroticism", "low"),
      ),
    "A higher-threat-system band and a lower-threat-system band may create different interpretations of urgency and calm. This is a possible mismatch in stress responses, not a verdict that either reading is wrong.",
    ["personality"],
  ),
  P(
    "friction",
    (p) =>
      pairMatch(
        p,
        (q) => isBand(q, "Conscientiousness", "high"),
        (q) => isBand(q, "Conscientiousness", "low"),
      ),
    "Different structure expectations are possible: one person may experience plans as commitments and the other as intentions. The resulting disagreement may concern respect as much as logistics.",
    ["personality"],
  ),
  P(
    "misunderstanding",
    (p) =>
      pairMatch(
        p,
        (q) => isBand(q, "Extraversion", "high"),
        (q) => isBand(q, "Extraversion", "low"),
      ),
    "Differing social-energy needs may require recovery time and stimulation to be negotiated explicitly rather than assumed.",
    ["personality"],
  ),
  P(
    "friction",
    (p) =>
      pairMatch(
        p,
        (q) => isBand(q, "Agreeableness", "high"),
        (q) => isAtt("Avoidant")(q),
      ),
    "High Agreeableness on one side and avoidance on the other may make conflict harder to raise or resolve. This is a possibility based on different frameworks, not a fixed outcome.",
    ["personality", "attachment"],
  ),
  P(
    "similarity",
    (p) =>
      p.a.bigFive && p.b.bigFive
        ? Math.abs((p.a.bigFive["Openness"] ?? 50) - (p.b.bigFive["Openness"] ?? 50)) <= 12
        : false,
    "Similar Openness bands may make conversation, novelty and taste easier to share, though this does not predict compatibility.",
    ["personality"],
  ),
  P(
    "complement",
    (p) =>
      pairMatch(
        p,
        (q) => isL(q, "J"),
        (q) => isL(q, "P"),
      ),
    "Judging with Perceiving may offer complementary timing: one preference may close decisions while the other keeps options open for alternatives.",
    ["personality"],
  ),
  P(
    "complement",
    (p) =>
      pairMatch(
        p,
        (q) => isL(q, "T"),
        (q) => isL(q, "F"),
      ),
    "Thinking with Feeling may offer complementary decision clarity and relational awareness. This is an interpretive possibility, not a fixed division.",
    ["personality"],
  ),
  P(
    "similarity",
    (p) => Boolean(p.a.mbti && p.b.mbti && p.a.mbti.type[1] === p.b.mbti.type[1]),
    "Shared perceiving preferences may help both people notice similar kinds of information. This does not establish relationship compatibility.",
    ["personality"],
  ),
  P(
    "misunderstanding",
    (p) => Boolean(p.a.mbti && p.b.mbti && p.a.mbti.type[1] !== p.b.mbti.type[1]),
    "One person may lead with concrete detail and the other with pattern and implication. This is one possible source of misunderstanding, not a fixed prediction.",
    ["personality"],
  ),
  P(
    "friction",
    (p) =>
      pairMatch(
        p,
        (q) => q.ennea?.type === 8,
        (q) => q.ennea?.type === 9,
      ),
    "Type 8 and Type 9 patterns may meet as escalation and withdrawal. These are possible dynamics, not a fixed interaction.",
    ["personality"],
  ),
  P(
    "strength",
    (p) => Boolean(p.a.ennea && p.b.ennea && p.a.ennea.type === p.b.ennea.type),
    "Sharing an Enneagram type may create immediate recognition, while also sharing a similar blind spot. Recognition does not establish compatibility.",
    ["personality"],
  ),
  P(
    "complement",
    (p) =>
      pairMatch(
        p,
        (q) => q.ennea?.type === 2,
        (q) => q.ennea?.type === 5,
      ),
    "Type 2 and Type 5 patterns may pair moving toward relationships with conserving personal space. Warmth may register as demand and independence as distance; this is a possibility.",
    ["personality"],
  ),
];

const ATTACHMENT_NEEDS: Record<string, string> = {
  Secure: "maintaining connection while allowing independence",
  Anxious: "seeking reassurance when connection feels uncertain",
  Avoidant: "protecting autonomy and taking space under pressure",
  "Fearful-Avoidant": "balancing a desire for closeness with concerns about vulnerability",
};

function attachmentInteraction(a: Profile, b: Profile): string {
  if (!a.attachment || !b.attachment) return "";
  const x = ATTACHMENT_NEEDS[a.attachment.style];
  const y = ATTACHMENT_NEEDS[b.attachment.style];
  if (!x || !y) return "";
  return `${a.name}'s reported attachment style emphasizes ${x}, while ${b.name}'s emphasizes ${y}. During disagreement, the meaning of contact or distance may differ between them. Agreeing on how to request space, offer reassurance, and reconnect can help prevent either person's needs from being mistaken for rejection or pressure.`;
}

function communicationInteraction(a: Profile, b: Profile): string {
  if (!a.mbti || !b.mbti) return "";
  const x = a.mbti.type;
  const y = b.mbti.type;
  const shared =
    x[1] === y[1]
      ? x[1] === "N"
        ? "Both types emphasize patterns and implications, offering a shared starting point for abstract conversation."
        : "Both types emphasize concrete information, offering a shared starting point for practical discussion."
      : "Their different information preferences invite explicit discussion of both concrete details and broader implications.";
  const energy =
    x[0] !== y[0]
      ? `${x[0] === "I" ? a.name : b.name} may prefer more time for private reflection, while ${x[0] === "E" ? a.name : b.name} may prefer more interaction while processing an experience. A request for quiet need not signal disinterest, and a request to talk need not signal pressure.`
      : "Their shared energy preference offers a topic for discussing how much interaction and recovery time each actually needs.";
  return [shared, energy].join(" ");
}

function relationshipSynthesis(
  a: Profile,
  b: Profile,
  matched: Record<PairRule["kind"], string[]>,
): string {
  const first = [
    a.mbti && b.mbti
      ? `For ${a.name} and ${b.name}, the ${a.mbti.type} and ${b.mbti.type} preferences offer a way to examine how each reaches an understanding of a shared experience. ${a.mbti.type[0] !== b.mbti.type[0] ? "The timing of a conversation may matter as much as its content: one person may be ready to discuss an issue before the other has formed a response." : "Even similar preferences leave room for different limits on attention and social energy."}`
      : "",
    a.ennea && b.ennea
      ? `Their Type ${a.ennea.type} and Type ${b.ennea.type} motivations add another question: whether a proposed solution addresses what each person values, rather than merely ending a disagreement.`
      : "",
    !a.mbti && a.bigFive && b.bigFive ? bigFiveGap(a, b) : "",
  ]
    .filter(Boolean)
    .join(" ");
  const second = [
    a.attachment && b.attachment
      ? `The ${a.attachment.style} and ${b.attachment.style} patterns invite attention to the difference between intention and impact. A gesture intended to protect the relationship may not be experienced that way by the other person. Understanding this distinction can make it easier to discuss boundaries without treating them as a measure of affection.`
      : "",
    a.chart && b.chart
      ? "The symbolic chart comparison provides a separate vocabulary for exploring differences in emotional expression; it does not confirm the psychological observations."
      : "",
    !a.attachment && matched.friction.length
      ? "The reported differences are best explored through specific examples of everyday interactions."
      : "",
  ]
    .filter(Boolean)
    .join(" ");
  const third =
    "A useful shared practice is to agree on what a successful conversation looks like before attempting to solve a difficult issue. Each person can name a need, reflect back what they heard, and propose a next step that respects both perspectives. Over time, actual experiences of follow-through offer more useful information about the relationship than agreement between personality labels.";
  return [
    first ||
      `The shared profile information for ${a.name} and ${b.name} provides a starting point for discussing their individual preferences.`,
    second ||
      "The available frameworks do not establish a specific pattern of emotional regulation or conflict between these two people.",
    third,
    "Read this synthesis as an interpretive map of relationship dynamics across self-report and symbolic frameworks rather than a prediction of compatibility or relationship outcomes.",
  ].join("\n\n");
}

/* --------------------------- cross-chart synastry -------------------------- */

const PLANET_THEMES: Record<string, string> = {
  Sun: "identity and self-expression",
  Moon: "emotional rhythms and comfort needs",
  Venus: "affection and personal values",
  Mars: "initiative, desire, and assertiveness",
  Mercury: "communication and interpretation",
  Saturn: "responsibility, limits, and commitment",
};

function aspectInterpretation(a: string, b: string, type: string): string {
  const themes = a === b ? PLANET_THEMES[a] : `${PLANET_THEMES[a]} meeting ${PLANET_THEMES[b]}`;
  const readings: Record<string, string> = {
    conjunction: "emphasizes shared or intensified themes",
    opposition: "invites reflection on contrasting needs and perspectives",
    square: "invites reflection on tension and negotiation",
    trine: "symbolizes possible ease and mutual recognition",
    sextile: "symbolizes opportunities for cooperation",
  };
  return `In traditional astrological symbolism, this aspect ${readings[type] ?? "invites reflection"} around ${themes}.`;
}

const CROSS_PAIRS = ["Sun", "Moon", "Venus", "Mars", "Mercury", "Saturn"];
const ANGLES: { type: string; angle: number; orb: number }[] = [
  { type: "conjunction", angle: 0, orb: 6 },
  { type: "opposition", angle: 180, orb: 6 },
  { type: "trine", angle: 120, orb: 5 },
  { type: "square", angle: 90, orb: 5 },
  { type: "sextile", angle: 60, orb: 4 },
];

export function crossAspects(a: NatalChart, b: NatalChart) {
  const out: { a: string; b: string; type: string; orb: number }[] = [];
  for (const pa of a.placements.filter((x) => CROSS_PAIRS.includes(x.label))) {
    for (const pb of b.placements.filter((x) => CROSS_PAIRS.includes(x.label))) {
      const diff = Math.abs(((pa.longitude - pb.longitude + 540) % 360) - 180);
      const sep = diff;
      for (const asp of ANGLES) {
        const orb = Math.abs(sep - asp.angle);
        if (orb <= asp.orb) out.push({ a: pa.label, b: pb.label, type: asp.type, orb });
      }
    }
  }
  return out.sort((x, y) => x.orb - y.orb).slice(0, 8);
}

function elementMix(a: NatalChart, b: NatalChart) {
  const sunA = ELEMENT_OF[a.sun];
  const sunB = ELEMENT_OF[b.sun];
  if (!sunA || !sunB) return "";
  if (sunA === sunB)
    return `Both Suns share the ${sunA} element, which may offer a symbolic similarity in pace or style; it does not establish compatibility.`;
  const easy: Record<string, string> = { Fire: "Air", Air: "Fire", Earth: "Water", Water: "Earth" };
  return easy[sunA] === sunB
    ? `${sunA} and ${sunB} Suns are a traditionally easy mix — different registers that feed each other rather than compete.`
    : `${sunA} and ${sunB} Suns are a traditionally contrasting mix in this symbolic framework. The chart may suggest different tempos or registers to discuss, not a relationship verdict or an empirical cause of conflict.`;
}

/* --------------------------------- public --------------------------------- */

export function generateSynastry(a: Profile, b: Profile): Report {
  const evidence = synastryEvidence(a, b);
  const pair: Pair = { a, b };
  const matched: Record<PairRule["kind"], string[]> = {
    strength: [],
    friction: [],
    misunderstanding: [],
    complement: [],
    similarity: [],
  };
  for (const rule of PAIR_RULES) {
    try {
      const supported = rule.evidence.every((category) => {
        if (category === "attachment") return evidence.attachment;
        if (category === "personality") return evidence.personality;
        if (category === "astrology") return evidence.astrology;
        if (category === "clinical") return evidence.clinicalTraits;
        return evidence.level !== "insufficient";
      });
      if (supported && rule.when(pair)) matched[rule.kind].push(rule.text(pair));
    } catch {
      /* ignore malformed profile data */
    }
  }

  const sections: ReportSection[] = [];
  const G = GROUPS;

  sections.push({
    group: G.cross,
    title: "Overall Dynamic",
    body:
      evidence.level === "insufficient"
        ? `Insufficient shared data is available for ${a.name} and ${b.name}; no relationship dynamics are established by this report.`
        : evidence.level === "partial"
          ? "Only partial shared assessment data is available, so the observations below are limited examples rather than a comprehensive dynamic."
          : [
              a.mbti && b.mbti && a.attachment && b.attachment
                ? `${a.name} and ${b.name} bring together personality preferences and different ways of navigating closeness. Shared interests do not necessarily imply shared needs for connection or recovery.`
                : a.bigFive && b.bigFive
                  ? bigFiveGap(a, b)
                  : `${a.name} and ${b.name} report different or shared personality preferences that provide topics for discussion.`,
              matched.friction.length
                ? "Potential friction patterns are listed below as possibilities, not predictions."
                : "No high-friction structural pattern was surfaced, but this does not establish compatibility.",
              matched.complement.length
                ? "Possible complements are differences that may function as capability rather than conflict."
                : "",
            ]
              .filter(Boolean)
              .join(" "),
  });

  sections.push({
    group: G.rel,
    title: "Attachment Dynamic",
    body:
      evidence.attachment && a.attachment && b.attachment
        ? attachmentInteraction(a, b)
        : "Insufficient evidence: both people need a completed attachment assessment to describe an attachment dynamic.",
    premium: true,
  });

  sections.push({
    group: G.rel,
    title: "Communication Compatibility",
    body:
      a.mbti && b.mbti
        ? communicationInteraction(a, b)
        : "Insufficient evidence: both people need a shared personality framework, such as MBTI, to support this comparison.",
  });

  sections.push({
    group: G.rel,
    title: "Emotional Compatibility",
    body: evidence.personality
      ? [
          a.bigFive && b.bigFive ? bigFiveGap(a, b) : "",
          a.ennea && b.ennea
            ? `Motivationally, a Type ${a.ennea.type} and a Type ${b.ennea.type} may want different things from the same situation: ${lower(a.ennea.coreDesire).replace(/[.!]+$/, "")} versus ${lower(b.ennea.coreDesire).replace(/[.!]+$/, "")}. This is an interpretive possibility, not a compatibility verdict.`
            : "",
        ]
          .filter(Boolean)
          .join(" ") ||
        "Insufficient evidence: the shared personality data do not support a specific emotional comparison."
      : "Insufficient evidence: both people need shared personality assessment data for an emotional compatibility comparison.",
    premium: true,
  });

  sections.push({
    group: G.rel,
    title: "Conflict Dynamic",
    body:
      evidence.level === "insufficient"
        ? "Insufficient evidence: no relationship-specific conflict pattern can be established from the data provided."
        : evidence.attachment || evidence.personality
          ? (evidence.attachment
              ? "During disagreement, separate the issue being discussed from the need to regulate distress. Agree on a time to resume a paused conversation, and distinguish a request for space from ending the discussion."
              : matched.friction.length
                ? "When expectations differ, identify the specific disagreement before interpreting it as a personal failing. Agree on a concrete next step and revisit whether it helped."
                : "") ||
            "No supported structural conflict pattern was identified. This does not establish compatibility or incompatibility."
          : "Insufficient evidence: the shared data do not support a conflict interpretation.",
    premium: true,
  });

  sections.push({
    group: G.rel,
    title: "Intimacy Dynamic",
    body:
      evidence.attachment || evidence.astrology
        ? [
            evidence.attachment && a.attachment
              ? `${a.name} may experience intimacy through ${ATTACHMENT_NEEDS[a.attachment.style] ?? "individual preferences for connection"}.`
              : "",
            evidence.attachment && b.attachment
              ? `For ${b.name}, closeness may involve ${ATTACHMENT_NEEDS[b.attachment.style] ?? "individual preferences for connection"}.`
              : "",
            evidence.astrology && a.chart && b.chart
              ? venusMars(a.chart, b.chart, a.name, b.name)
              : "",
          ]
            .filter(Boolean)
            .join(" ") ||
          "Insufficient evidence: the available data do not support a specific intimacy interpretation."
        : "Insufficient evidence: both people need shared attachment or astrology information for this section.",
    premium: true,
  });

  sections.push({
    group: G.strengths,
    title: "Strengths",
    body: "Possible resources for mutual understanding.",
    bullets: [...matched.strength, ...matched.complement].length
      ? [...matched.strength, ...matched.complement]
      : ["Not enough shared data yet to identify structural strengths."],
  });

  sections.push({
    group: G.strengths,
    title: "Friction Points",
    body: "Interpretive possibilities, not predictions.",
    bullets: matched.friction.length
      ? matched.friction
      : ["No structural friction pattern detected from the data provided."],
    premium: true,
  });

  sections.push({
    group: G.strengths,
    title: "Potential Misunderstandings",
    body: "Possible differences in interpretation to discuss.",
    bullets: matched.misunderstanding.length
      ? matched.misunderstanding
      : ["None flagged from current data."],
    premium: true,
  });

  sections.push({
    group: G.cross,
    title: "Similarities & Differences",
    body: "",
    bullets: [
      ...matched.similarity.map((s) => `Similar: ${s}`),
      ...matched.complement.map((s) => `Complementary: ${s}`),
    ].length
      ? [
          ...matched.similarity.map((s) => `Similar: ${s}`),
          ...matched.complement.map((s) => `Complementary: ${s}`),
        ]
      : ["Complete more assessments for both people to populate this comparison."],
  });

  if (a.chart && b.chart) {
    const cross = crossAspects(a.chart, b.chart);
    sections.push({
      group: G.lenses,
      title: "Astrology — Synastry",
      body: [
        elementMix(a.chart, b.chart),
        modalityNote(a.chart, b.chart),
        "All cross-aspect interpretations below are traditional astrological symbolism, not evidence of actual relationship behavior or causes of conflict.",
      ]
        .filter(Boolean)
        .join(" "),
      bullets: cross.map(
        (c) =>
          `${a.name}'s ${c.a} ${c.type} ${b.name}'s ${c.b} (orb ${c.orb.toFixed(1)}°) — ${aspectInterpretation(c.a, c.b, c.type)}`,
      ),
      premium: true,
    });
  }

  if (a.mbti && b.mbti) {
    sections.push({
      group: G.lenses,
      title: `MBTI Interaction — ${a.mbti.type} × ${b.mbti.type}`,
      body: [
        letterCompare(a, b, 0, "energy direction"),
        letterCompare(a, b, 1, "how you take in information"),
        letterCompare(a, b, 2, "how you decide"),
        letterCompare(a, b, 3, "how you handle structure"),
      ]
        .filter(Boolean)
        .join(" "),
    });
  }

  if (a.bigFive && b.bigFive) {
    sections.push({
      group: G.lenses,
      title: "Big Five Interaction",
      body: "Trait-by-trait comparison, read as gaps rather than scores.",
      bullets: BIG_FIVE.map((t) => {
        const va = a.bigFive?.[t] ?? 50;
        const vb = b.bigFive?.[t] ?? 50;
        const gap = Math.abs(va - vb);
        const label =
          gap <= 12 ? "closely matched" : gap <= 30 ? "moderately different" : "sharply different";
        return `${t}: ${a.name} is in the ${band(va)} band while ${b.name} is in the ${band(vb)} band — these bands are ${label} on a self-report estimate.`;
      }),
      premium: true,
    });
  }

  if (a.ennea && b.ennea) {
    sections.push({
      group: G.lenses,
      title: `Enneagram Interaction — ${a.ennea.type} × ${b.ennea.type}`,
      body: `${a.name} identifies with Type ${a.ennea.type}, with the stated motivation "${a.ennea.coreMotivation.replace(/[.!]+$/, "")}". ${b.name} identifies with Type ${b.ennea.type}, with the stated motivation "${b.ennea.coreMotivation.replace(/[.!]+$/, "")}". Explore how these motivations shape expectations of support, autonomy, and reassurance rather than assuming either person responds to stress in a predetermined way.`,
      premium: true,
    });
  }

  sections.push({
    group: G.final,
    title: "Cross-System Relationship Synthesis",
    body:
      evidence.level === "insufficient"
        ? `Insufficient shared assessment data is available for ${a.name} and ${b.name}. This section does not establish resonance, friction, compatibility, or incompatibility. Complete more assessments for both people before drawing relationship conclusions.`
        : evidence.level === "partial"
          ? `Partial data is available through ${evidence.sharedDomains} shared assessment domain. Observations below are limited and should not be treated as a comprehensive relationship reading.`
          : relationshipSynthesis(a, b, matched),
  });

  const evidenceSummary =
    evidence.level === "insufficient"
      ? `Insufficient shared assessment data (${evidence.sharedDomains} shared domains); no relationship conclusion is supported.`
      : evidence.level === "partial"
        ? `Partial shared data (${evidence.sharedDomains} shared domain); only limited observations are available.`
        : `${evidence.sharedDomains} shared assessment domains provide possible cross-system observations, not a compatibility verdict.`;

  return {
    headline:
      evidence.level === "insufficient"
        ? "Insufficient Data"
        : evidence.level === "partial"
          ? "Limited Data — Partial Reading"
          : pairHeadline(matched),
    executiveSummary: `${a.name} and ${b.name}. ${evidenceSummary}`,
    dominantTraits: [
      ...(a.mbti && b.mbti ? [`${a.mbti.type} × ${b.mbti.type}`] : []),
      ...(a.ennea && b.ennea ? [`Type ${a.ennea.type} × Type ${b.ennea.type}`] : []),
      ...(a.attachment && b.attachment ? [`${a.attachment.style} × ${b.attachment.style}`] : []),
      ...(a.chart && b.chart ? [`${a.chart.sun} × ${b.chart.sun} Suns`] : []),
    ],
    sections: sections.filter((s) => s.body || (s.bullets && s.bullets.length)),
    generatedAt: new Date().toISOString(),
    engine: "deterministic",
  };
}

function bigFiveGap(a: Profile, b: Profile) {
  const gaps = BIG_FIVE.map((t) => ({
    t,
    gap: Math.abs((a.bigFive?.[t] ?? 50) - (b.bigFive?.[t] ?? 50)),
  })).sort((x, y) => y.gap - x.gap);
  const biggest = gaps[0];
  const smallest = gaps[gaps.length - 1];
  if (!biggest || !smallest) return "";
  return `The broadest Big Five band difference is ${biggest.t}; the closest band comparison is ${smallest.t}. These are possible areas of translation or recognition, not confirmed causes of relationship difficulty.`;
}

function venusMars(a: NatalChart, b: NatalChart, na: string, nb: string) {
  const va = a.placements.find((x) => x.label === "Venus")?.sign;
  const mb = b.placements.find((x) => x.label === "Mars")?.sign;
  if (!va || !mb) return "";
  return `Symbolically, ${na}'s Venus in ${va} and ${nb}'s Mars in ${mb} describe what one values in closeness meeting how the other pursues it.`;
}

function modalityNote(a: NatalChart, b: NatalChart) {
  const topA = Object.entries(a.modalities).sort((x, y) => y[1] - x[1])[0]?.[0];
  const topB = Object.entries(b.modalities).sort((x, y) => y[1] - x[1])[0]?.[0];
  if (!topA || !topB) return "";
  return topA === topB
    ? `Both charts lean ${topA}, which traditionally symbolizes a similar approach to change.`
    : `One chart leans ${topA} and the other ${topB}, which traditionally reads as different relationships to change and commitment.`;
}

function letterCompare(a: Profile, b: Profile, i: number, domain: string) {
  const la = a.mbti?.type[i];
  const lb = b.mbti?.type[i];
  if (!la || !lb) return "";
  return la === lb
    ? `You share ${la} on ${domain}, which may offer a shared starting point.`
    : `You differ on ${domain} (${la} vs ${lb}) — a difference worth discussing rather than assuming it causes conflict.`;
}

function pairHeadline(m: Record<PairRule["kind"], string[]>) {
  const support = m.strength.length + m.complement.length + m.similarity.length;
  const friction = m.friction.length + m.misunderstanding.length;
  if (friction === 0 && support === 0) return "Insufficient Data";
  if (support > friction * 1.5) return "Steady Ground, Sharp Edges";
  if (friction > support * 1.5) return "High Voltage, High Maintenance";
  return "Resonance With Real Friction";
}

const lower = (s: string) => (s ? s.charAt(0).toLowerCase() + s.slice(1) : s);
