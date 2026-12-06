import { scoreDimensions, type TestDef } from "./types";

const functions = [
  [
    "Ni",
    "Introverted Intuition",
    "Synthesizing impressions into an underlying interpretation.",
    [
      "I look for a central theme connecting apparently unrelated events.",
      "When considering the future, I often develop one coherent picture of how things might unfold.",
      "I let impressions settle before trying to explain what they mean.",
      "I look beyond the immediate facts for the pattern organizing them.",
      "I often arrive at an interpretation before I can articulate each step.",
      "I enjoy distilling complex ideas into a single underlying insight.",
      "I rarely try to integrate separate observations into a broader meaning.",
      "I tend to leave impressions unconnected rather than form an overarching interpretation."
    ]
  ],
  [
    "Ne",
    "Extraverted Intuition",
    "Exploring alternative possibilities and associations.",
    [
      "One idea often prompts several different ideas for me.",
      "I enjoy imagining alternative uses for familiar objects.",
      "I readily consider multiple interpretations of an ambiguous situation.",
      "I like exploring where a conversation might lead without a fixed destination.",
      "I notice potential connections between ideas from different fields.",
      "I enjoy generating alternatives before selecting an approach.",
      "I rarely explore alternative possibilities once I have an initial idea.",
      "I seldom find myself imagining unexpected combinations of ideas."
    ]
  ],
  [
    "Si",
    "Introverted Sensing",
    "Referencing remembered experiences and familiar details.",
    [
      "I compare new experiences with specific experiences I remember.",
      "Familiar sensory details help me recognize changes in my surroundings.",
      "I draw on remembered examples when deciding how to approach a task.",
      "I notice when a familiar procedure differs from how I remember it.",
      "I use past experiences as reference points when evaluating new information.",
      "I often recall the particular details that made an experience distinctive.",
      "I rarely consult remembered experiences when evaluating a new situation.",
      "I seldom notice differences between a current experience and a familiar one."
    ]
  ],
  [
    "Se",
    "Extraverted Sensing",
    "Attending to present sensory information and opportunities for action.",
    [
      "I readily notice physical changes in my immediate surroundings.",
      "I enjoy responding to what is happening around me in real time.",
      "I often learn about an object by interacting with it directly.",
      "I pay attention to concrete details available to my senses right now.",
      "I readily adapt my physical actions to changes in the environment.",
      "I enjoy exploring the immediate qualities of a place or activity.",
      "I rarely attend closely to what is happening in my physical surroundings.",
      "I seldom explore a situation through direct sensory experience."
    ]
  ],
  [
    "Ti",
    "Introverted Thinking",
    "Evaluating ideas through internally consistent reasoning.",
    [
      "I examine whether the parts of an explanation are logically consistent.",
      "I enjoy clarifying the definitions underlying an argument.",
      "I test ideas against principles I have worked out for myself.",
      "I notice contradictions even when an explanation sounds convincing.",
      "I like understanding why a rule works rather than merely applying it.",
      "I refine my conceptual models when I discover logical inconsistencies.",
      "I rarely examine the internal logic of explanations I encounter.",
      "I seldom question whether the assumptions of an argument fit together."
    ]
  ],
  [
    "Te",
    "Extraverted Thinking",
    "Organizing action around explicit criteria and observable outcomes.",
    [
      "I establish concrete criteria for evaluating whether a plan works.",
      "I organize resources around the result I want to achieve.",
      "I use observable outcomes to compare alternative methods.",
      "I enjoy turning a broad objective into actionable steps.",
      "I look for ways to make a process more effective.",
      "I prefer to clarify responsibilities when coordinating a task.",
      "I rarely define measurable outcomes when organizing a project.",
      "I seldom compare methods using practical evidence of their effectiveness."
    ]
  ],
  [
    "Fi",
    "Introverted Feeling",
    "Evaluating choices through personally held values.",
    [
      "I reflect on whether a choice fits my personal values.",
      "I distinguish what matters to me from what others expect me to value.",
      "I consider whether my actions express convictions I genuinely hold.",
      "I notice when an apparently reasonable choice conflicts with my values.",
      "I take time to clarify what feels personally meaningful.",
      "I evaluate difficult choices against my own ethical commitments.",
      "I rarely consider my personal values when evaluating a choice.",
      "I seldom reflect on whether my actions express my own convictions."
    ]
  ],
  [
    "Fe",
    "Extraverted Feeling",
    "Considering shared values and interpersonal emotional context.",
    [
      "I consider how a decision may affect the emotional climate of a group.",
      "I pay attention to shared expectations when navigating a social situation.",
      "I adjust how I express a message to account for others' feelings.",
      "I notice when people in a conversation feel included or overlooked.",
      "I consider interpersonal needs when coordinating a shared decision.",
      "I look for ways to communicate disagreement while respecting relationships.",
      "I rarely consider the emotional impact of my words on a group.",
      "I seldom take shared interpersonal values into account when making a joint decision."
    ]
  ]
] as const;

export const COGNITIVE_FUNCTIONS_TEST: TestDef = {
  slug: "cognitive-functions",
  name: "Jungian Cognitive Functions",
  category: "Personality",
  tagline: "Explore eight cognitive preferences independently.",
  metaDescription:
    "Explore Ni, Ne, Si, Se, Ti, Te, Fi and Fe with 64 original reflection items and independent descriptive scores.",
  whatItMeasures:
    "Self-reported preferences for eight Jungian-inspired ways of perceiving and evaluating experience.",
  background:
    "Inspired by Carl Jung's psychological types and later eight-function interpretations. These are theoretical constructs, not established independent cognitive abilities. This original questionnaire is not an official MBTI instrument.",
  citation: "Jung, C. G. (1971). Psychological Types. Collected Works, Vol. 6. Princeton University Press. (Original work published 1921.)",
  minutes: "~10–12 minutes",
  disclaimer:
    "Educational reflection only. This questionnaire has not been psychometrically validated. Scores are descriptive, not percentiles, abilities, diagnoses or evidence of a fixed function stack.",
  scale: {
    min: 1,
    max: 5,
    labels: ["Strongly disagree", "Disagree", "Neutral", "Agree", "Strongly agree"],
  },
  items: Array.from({ length: 8 }, (_, i) =>
    functions.map(([key, , , items]) => ({
      id: `cf-${key}-${i + 1}`,
      dimension: key,
      text: items[i]!,
      reverse: i >= 6,
    })),
  ).flat(),
  dimensions: functions.map(([key, label, blurb]) => ({
    key,
    label: `${label} (${key})`,
    blurb,
    bands: [
      { min: 0, max: 35, label: "Lower endorsement", text: "You report less frequent use of this preference in these items. This does not imply a deficit or inability." },
      { min: 36, max: 65, label: "Mixed endorsement", text: "Your responses suggest context-dependent use of this preference. Consider situations where it becomes more or less relevant." },
      { min: 66, max: 100, label: "Higher endorsement", text: "You report frequent use of this preference. Consider how it complements other approaches rather than treating it as a fixed identity." },
    ],
  })),
  scoreAnswers: (answers) => {
    const test = COGNITIVE_FUNCTIONS_TEST;
    if (test.items.some(({ id }) => !Number.isInteger(answers[id]) || answers[id]! < 1 || answers[id]! > 5)) return {};
    return scoreDimensions(test.items, test.scale, answers);
  },
  resultDetails: (scores) =>
    Object.entries(scores)
      .sort((a, b) => b[1] - a[1])
      .map(([key, score]) => ({
        label: `${key} · ${score}/100`,
        text: functions.find(([id]) => id === key)?.[2] ?? "",
      })),
  resultSummary: () =>
    "Compare the eight scores as independent self-reported preferences. Similar scores are not meaningful rank differences, and no MBTI type or dominant function is inferred.",
  archetypeNote: () => ({
    slugs: [],
    text: "Compare these preferences with your MBTI reflection without assuming that either result must match a conventional function stack.",
  }),
  dossierPatch: (scores) => ({ assessmentResults: { "cognitive-functions": scores } }),
};
