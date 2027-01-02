import { bandFor, scoreDimensions, type DimensionDef, type TestDef, type TestItem } from "./types";

export const DISSOCIATION_SLUG = "dissociative-absorption-experiences";
export const CODEPENDENCY_SLUG = "codependency-fawn-response";

type Prompt = { label: string; text: string };
type Pattern = { label: string; summary: string; prompts: [Prompt, Prompt] };
type Dimension = {
  key: string;
  label: string;
  blurb: string;
  items: string[];
  readings: [string, string, string];
  pattern: Pattern;
};
type Inventory = {
  test: TestDef;
  validate: (scores: Record<string, number>) => void;
  profile: (scores: Record<string, number>) => Pattern;
  faq: { question: string; answer: string }[];
  reading: [string, string][];
  references: [string, string][];
  support: string;
};
type InventoryConfig = Omit<
  TestDef,
  | "scale"
  | "items"
  | "dimensions"
  | "scoreAnswers"
  | "resultLabel"
  | "resultSummary"
  | "resultDetails"
  | "archetypeNote"
  | "dossierPatch"
> & {
  prefix: string;
  dimensions: Dimension[];
  baseline: Pattern;
  mixed: Pattern;
  faq: Inventory["faq"];
  reading: Inventory["reading"];
  references: Inventory["references"];
  support: string;
};

const SCALE = {
  min: 1,
  max: 5,
  labels: ["Strongly Disagree", "Disagree", "Neutral", "Agree", "Strongly Agree"],
};
const BANDS = [
  { min: 0, max: 33, label: "Low" },
  { min: 34, max: 66, label: "Moderate" },
  { min: 67, max: 100, label: "Elevated" },
] as const;

function inventory(config: InventoryConfig): Inventory {
  const {
    dimensions: source,
    prefix,
    baseline,
    mixed,
    faq,
    reading,
    references,
    support,
    ...metadata
  } = config;
  const n = source[0]!.items.length;
  const items: TestItem[] = Array.from({ length: n }, (_, i) =>
    source.map((d) => ({ id: `${prefix}-${d.key}-${i + 1}`, dimension: d.key, text: d.items[i]! })),
  ).flat();
  const dimensions: DimensionDef[] = source.map((d) => ({
    key: d.key,
    label: d.label,
    blurb: d.blurb,
    bands: BANDS.map((band, i) => ({ ...band, text: d.readings[i]! })),
  }));
  const attainable = new Set(
    Array.from({ length: 4 * n + 1 }, (_, i) => Math.round((i / (4 * n)) * 100)),
  );
  const validate = (scores: Record<string, number>) => {
    if (
      Object.keys(scores).length !== dimensions.length ||
      dimensions.some((d) => !attainable.has(scores[d.key]!))
    ) {
      throw new RangeError("Invalid inventory scores.");
    }
  };
  const profile = (scores: Record<string, number>): Pattern => {
    validate(scores);
    const highest = Math.max(...source.map((d) => scores[d.key]!));
    if (highest <= BANDS[0].max) return baseline;
    const leaders = source.filter((d) => scores[d.key] === highest);
    if (leaders.length > 1) {
      return {
        ...mixed,
        summary: `Your strongest endorsements are shared across ${leaders.map((d) => d.label).join("; ")}. ${mixed.summary}`,
      };
    }
    const leader = leaders[0]!;
    const tier = bandFor(
      dimensions.find((d) => d.key === leader.key)!,
      highest,
    ).label;
    return {
      ...leader.pattern,
      summary: `${leader.label} is your highest relative dimension (${tier}). ${leader.pattern.summary}`,
    };
  };
  const test: TestDef = {
    ...metadata,
    scale: SCALE,
    items,
    dimensions,
    scoreAnswers: (answers) => {
      for (const item of items) {
        const v = answers[item.id];
        if (typeof v !== "number" || !Number.isInteger(v) || v < 1 || v > 5) {
          throw new RangeError(`Invalid response for ${item.id}.`);
        }
      }
      return scoreDimensions(items, SCALE, answers);
    },
    resultLabel: (scores) => profile(scores).label,
    resultSummary: (scores) => profile(scores).summary,
    resultDetails: (scores) => profile(scores).prompts,
    archetypeNote: () => ({
      slugs: [],
      text: "This lens adds a specific experiential pattern to your Dossier without assigning a fixed archetype.",
    }),
    dossierPatch: (scores) => {
      validate(scores);
      return { assessmentResults: { [metadata.slug]: scores } };
    },
  };
  return { test, validate, profile, faq, reading, references, support };
}

export const DISSOCIATION_INVENTORY = inventory({
  slug: DISSOCIATION_SLUG,
  prefix: "dae",
  name: "Dissociative & Absorption Experiences Inventory",
  category: "Projective, State & Perceptual Assessments",
  tagline:
    "Map the difference between immersive attention, automatic behavior, emotional distance, and observer-like detachment.",
  metaDescription:
    "Free 20-item dissociation and absorption reflection inventory: explore imaginative immersion, attentional drift, stress-related blunting, and observer detachment.",
  whatItMeasures:
    "Four distinct dimensions of subjective experience: imaginative immersion, drift during familiar tasks, muted feelings or bodily awareness under stress, and a sense of distance from yourself or your surroundings. Answer for your typical recent experience.",
  background:
    "Informed by Tellegen and Atkinson’s work on absorption and research on mind wandering, this original inventory distinguishes engagement with inner experience from disengagement from immediate experience. Creative immersion and distressing detachment are not interchangeable.",
  minutes: "~3–4 minutes",
  disclaimer:
    "Original educational self-reflection inventory; no established clinical validation, population norms, or validated clinical thresholds. It does not diagnose DID, DPDR, PTSD, or any disorder. If detachment is distressing, persistent, disruptive, or new, seek qualified medical or mental health support regardless of your score.",
  dimensions: [
    {
      key: "absorption",
      label: "Imaginative Absorption & Immersion",
      blurb: "Depth of engagement with music, imagery, stories, and creative activity.",
      items: [
        "While listening to music, I become so immersed that other sounds fade from my attention.",
        "A compelling story can occupy my attention long after I stop reading or watching it.",
        "When imagining a scene, I become absorbed in the details of its internal world.",
        "Creative activities sometimes hold my attention so fully that I lose track of time.",
        "I can become deeply engaged in an imagined conversation or scenario even in a quiet room.",
      ],
      readings: [
        "Deep imaginative immersion is not a prominent feature of your responses. You report little loss of surrounding awareness during creative or reflective activities.",
        "You report periods of concentrated inner engagement. Music, stories, or imagined scenes sometimes become more salient than the immediate environment.",
        "Your responses emphasize sustained imaginative immersion. Inner imagery, music, and creative flow can command a large share of attention; that depth is distinct from distressing disconnection.",
      ],
      pattern: {
        label: "Imaginative Absorber",
        summary:
          "Your responses center on depth of engagement with an inner world. The key distinction is whether immersion is enjoyable and flexible or displaces something you intended to attend to.",
        prompts: [
          {
            label: "Track the transition",
            text: "Notice how easily you return to an ordinary task after music, reading, or creative work.",
          },
          {
            label: "Protect the useful depth",
            text: "Set a gentle time cue before an immersive activity when you have another commitment.",
          },
        ],
      },
    },
    {
      key: "drift",
      label: "Autopilot & Attentional Drift",
      blurb: "Attention moving away from routine activity while behavior continues.",
      items: [
        "On familiar journeys, I sometimes realize that my attention wandered through part of the trip.",
        "While performing a repetitive household task, my thoughts shift away from what my hands are doing.",
        "I reach the end of a routine activity with little recollection of attending to each step.",
        "During familiar conversations or instructions, I catch my attention moving to unrelated thoughts.",
        "I sometimes reread a passage because my eyes moved across it while my attention was elsewhere.",
      ],
      readings: [
        "You report little attentional drift during familiar activities; automatic action is not a leading theme in your responses.",
        "Your responses show intermittent separation between routine action and conscious attention, particularly during repetitive situations.",
        "Your responses emphasize automatic routines and attention moving elsewhere. Familiar actions continue while your conscious focus is occupied by other thoughts.",
      ],
      pattern: {
        label: "Autopilot & Attentional Drift",
        summary:
          "Your strongest theme is action continuing while attention shifts elsewhere. Repetition, fatigue, and task context are useful distinctions to observe rather than treating all drift as the same experience.",
        prompts: [
          {
            label: "Mark routine transitions",
            text: "At the next safe pause, name the task you just completed and the next step.",
          },
          {
            label: "Notice safety and context",
            text: "Observe when drift occurs; if attention falters while driving or using machinery, stop safely and rest before continuing.",
          },
        ],
      },
    },
    {
      key: "blunting",
      label: "Emotional & Somatic Blunting",
      blurb: "Reduced awareness of feelings and body sensations under strain.",
      items: [
        "When I am under pressure, my feelings sometimes become hard to access.",
        "During stressful situations, I notice bodily sensations less clearly than usual.",
        "After a tense interaction, I sometimes feel emotionally flat rather than clearly upset.",
        "When several demands arrive at once, I become less aware of what I am feeling.",
        "During an overwhelming moment, I can recognize that something matters without feeling its emotional significance.",
      ],
      readings: [
        "Your responses contain little endorsement of stress-linked muting of emotion or bodily awareness.",
        "You report shifts toward reduced emotional or bodily awareness in some stressful circumstances. Notice how that changes once pressure passes.",
        "Your responses show pronounced endorsement of muted feeling and bodily awareness under stress. The experience of recognizing an event intellectually and feeling it emotionally becomes less synchronized.",
      ],
      pattern: {
        label: "Stress-Induced Numbing",
        summary:
          "Your responses place stress-linked muting at the center of the profile. Feeling and physical awareness recede under demand; the timing and recovery of that change are worth noticing.",
        prompts: [
          {
            label: "Map the before and after",
            text: "Record the context in which feelings became muted and whether they returned after the pressure eased.",
          },
          {
            label: "Orient gently",
            text: "At a safe pause, notice a neutral object or the contact of your feet with the floor. Stop if the exercise increases distress.",
          },
        ],
      },
    },
    {
      key: "observer",
      label: "Observer Detachment & Unreality",
      blurb: "Subjective distance from one's own actions or the surrounding environment.",
      items: [
        "At times my actions feel as though I am observing them from a distance.",
        "Familiar surroundings sometimes feel dreamlike despite looking unchanged.",
        "In some moments I feel separated from the experience of speaking or moving.",
        "A room I know well occasionally feels unusually distant or unreal.",
        "I sometimes feel more like a spectator of my own experience than an active participant.",
      ],
      readings: [
        "You report little spectator-like distance from your actions or dreamlike distance from familiar surroundings.",
        "You report intermittent experiences of observer-like distance or changes in how immediate familiar surroundings feel.",
        "Your responses emphasize a subjective distance from your own experience or environment. Notice the context, duration, and impact of these experiences rather than interpreting them as literal changes in reality.",
      ],
      pattern: {
        label: "Observer Detachment",
        summary:
          "Your highest relative theme is the feeling of standing apart from your own experience or surroundings. This differs from imaginative absorption: the emphasis is on distance, not interest in an inner narrative.",
        prompts: [
          {
            label: "Orient outward",
            text: "If comfortable, describe a neutral nearby object and identify where you are. Stop if grounding increases distress.",
          },
          {
            label: "Track impact without checking",
            text: "Note when the feeling occurs, what you were doing, and any disruption; avoid repeatedly testing whether you feel real.",
          },
        ],
      },
    },
  ],
  baseline: {
    label: "Grounded Attentional Baseline",
    summary:
      "All four dimensions fall in the Low band. Immersion, autopilot, blunting, and observer-like distance receive limited endorsement in this snapshot. Low scores describe these answers, not a guarantee of uninterrupted attention.",
    prompts: [
      {
        label: "Identify your anchors",
        text: "Notice which routines or surroundings help you remain engaged in the present.",
      },
      {
        label: "Keep context visible",
        text: "Compare your attention during enjoyable absorption with your attention when tired or stressed.",
      },
    ],
  },
  mixed: {
    label: "Shared Attentional & Detachment Profile",
    summary:
      "No single dimension leads. Read each dimension separately to distinguish immersive engagement, routine drift, and experiences of distance.",
    prompts: [
      {
        label: "Separate the contexts",
        text: "Compare a chosen immersive activity with an unwanted moment of detachment or drift.",
      },
      {
        label: "Observe the return",
        text: "At a safe pause, notice what restores attention without forcing yourself to feel a particular way.",
      },
    ],
  },
  faq: [
    {
      question: "What does this inventory explore?",
      answer:
        "Twenty original statements cover four equally weighted dimensions: imaginative absorption, attentional drift, emotional and somatic blunting, and observer detachment.",
    },
    {
      question: "Is creative absorption the same as dissociation?",
      answer:
        "Immersion in music, imagery, or a story can be rewarding and voluntary. Observer-like distance and stress-linked muting describe different experiences; their context and impact matter.",
    },
    {
      question: "How are the scores calculated?",
      answer:
        "Each dimension averages five responses rated from 1 to 5 and maps the available range onto 0–100. Low (0–33), Moderate (34–66), and Elevated (67–100) are descriptive ranges, not norms or clinical cutoffs. Equal leading scores produce a shared profile.",
    },
    {
      question: "Is the inventory free?",
      answer:
        "Yes. It takes approximately three to four minutes. Results are scored in your browser and automatically saved to your Dossier. Person 1 results sync to your account when signed in.",
    },
  ],
  reading: [
    [
      "/articles/why-some-people-have-extremely-strong-inner-worlds",
      "Why Some People Have Extremely Strong Inner Worlds",
    ],
    [
      "/articles/secure-attachment-vs-emotional-detachment",
      "Secure Attachment vs. Emotional Detachment",
    ],
    [
      "/trauma/depersonalization-derealization-disorder",
      "Depersonalization and Derealization: Educational Guide",
    ],
  ],
  references: [
    [
      "Tellegen, A., & Atkinson, G. (1974). Openness to absorbing and self-altering experiences (absorption). Journal of Abnormal Psychology, 83, 268–277.",
      "https://doi.org/10.1037/h0036681",
    ],
    [
      "Smallwood, J., & Schooler, J. W. (2015). The science of mind wandering. Annual Review of Psychology, 66, 487–518.",
      "https://doi.org/10.1146/annurev-psych-010814-015331",
    ],
  ],
  support:
    "If feelings of distance interfere with daily activities, a qualified clinician can help identify their context and possible causes. Seek urgent care for sudden detachment accompanied by confusion, fainting, or other acute neurological symptoms.",
});

export const CODEPENDENCY_INVENTORY = inventory({
  slug: CODEPENDENCY_SLUG,
  prefix: "cfr",
  name: "Codependency & Fawn Response Inventory",
  category: "Relationships & Attachment",
  tagline:
    "Explore the architecture of caretaking, self-silencing, approval, and relational boundaries.",
  metaDescription:
    "Free 24-item codependency and fawn response reflection inventory: map caretaking, conflict appeasement, approval-dependent worth, and boundary permeability.",
  whatItMeasures:
    "Four dimensions of reported interpersonal behavior: over-responsibility, self-silencing during tension, approval-contingent worth, and difficulty separating concern from responsibility. Answer for your typical recent relationships.",
  background:
    "This original inventory draws on attachment research and Dana Crowley Jack’s self-silencing framework. Fawn is used here descriptively for protective appeasement under interpersonal tension, not as a formal diagnosis or proof of trauma. Healthy care is distinguished from pressure to sacrifice autonomy.",
  minutes: "~4–5 minutes",
  disclaimer:
    "Original educational self-reflection inventory; no established clinical validation, population norms, or validated clinical thresholds. It does not diagnose any mental health condition, identify trauma history, or determine whether a relationship is safe. Seek qualified support for distress or relationship strain regardless of your score.",
  dimensions: [
    {
      key: "caretaking",
      label: "Compulsive Caretaking & Over-Responsibility",
      blurb: "Taking on others’ problems or comfort at personal cost.",
      items: [
        "I put aside my own plans to solve problems that others could manage themselves.",
        "I feel responsible for restoring another person’s good mood.",
        "I volunteer to help before finding out whether help is wanted.",
        "I continue providing support even when my own responsibilities are falling behind.",
        "I feel uneasy leaving someone else to deal with the consequences of their own choices.",
        "When someone close to me is struggling, I automatically look for something I should fix.",
      ],
      readings: [
        "You report little pressure to take responsibility for other people’s problems at your own expense. These responses leave room for support without automatic rescue.",
        "You report some pressure to take charge of others’ discomfort or difficulties. Helping sometimes competes with your own plans and obligations.",
        "Your responses show elevated over-responsibility: another person’s difficulty quickly becomes a task for you to resolve, even when the cost falls on your own needs.",
      ],
      pattern: {
        label: "Over-Responsible Caretaking",
        summary:
          "Your responses center on taking over responsibility. Healthy empathy offers support while leaving the other person ownership of their choices; this pattern places more pressure on you to manage the outcome.",
        prompts: [
          {
            label: "Ask before solving",
            text: "In a safe interaction, ask whether someone wants help, listening, or space before acting.",
          },
          {
            label: "Check ownership",
            text: "Name whose decision, task, or consequence it is before committing your time.",
          },
        ],
      },
    },
    {
      key: "appeasement",
      label: "Self-Silencing & Conflict Appeasement (Fawn)",
      blurb: "Withholding preferences or disagreement to reduce interpersonal tension.",
      items: [
        "I agree to requests I dislike because saying no feels likely to create tension.",
        "I edit my opinions around people whose disapproval I want to avoid.",
        "When another person sounds irritated, I quickly shift toward making them comfortable.",
        "I apologize to reduce tension even when I do not believe I did anything wrong.",
        "I keep anger to myself when expressing it could disrupt a relationship.",
        "I dismiss my own preference in a disagreement so the other person will not be upset.",
      ],
      readings: [
        "You report limited self-silencing to avoid tension. Disagreement does not emerge as a strong cue to suppress your own position.",
        "You report changing or withholding some preferences when tension appears. Your choices sometimes prioritize immediate harmony over expressing a position.",
        "Your responses show elevated self-silencing under tension: monitoring another person’s reaction and editing your own needs to preserve immediate peace.",
      ],
      pattern: {
        label: "Protective Appeasement",
        summary:
          "Your responses center on reducing interpersonal tension through accommodation. Empathy recognizes another person's experience; appeasement organizes your expression around preventing their negative reaction.",
        prompts: [
          {
            label: "Recover one preference",
            text: "Privately name what you wanted in a recent disagreement, even if saying it was not safe.",
          },
          {
            label: "Practice a pause",
            text: "In a safe, low-stakes interaction, use ‘Let me think about that’ rather than agreeing automatically.",
          },
        ],
      },
    },
    {
      key: "approval",
      label: "Approval-Contingent Self-Worth",
      blurb: "Personal worth being evaluated through usefulness, approval, or being needed.",
      items: [
        "I feel more valuable when someone depends on me.",
        "When my help goes unnoticed, I question my personal worth.",
        "Being seen as easy to deal with matters to how I evaluate myself.",
        "I feel guilty taking time for myself when someone might want my attention.",
        "I struggle to feel good about myself when I cannot meet someone else’s expectations.",
        "I judge my contribution to a relationship mainly by how useful I am to the other person.",
      ],
      readings: [
        "Your responses contain limited endorsement of usefulness or approval as the main basis of personal value.",
        "Your responses show some connection between feeling valuable and being helpful or well received. Recognition carries weight in your self-evaluation.",
        "Your responses show elevated approval-contingent worth: being needed, useful, or easy to accommodate occupies a prominent place in how you assess your value.",
      ],
      pattern: {
        label: "Approval-Contingent Worth",
        summary:
          "Your leading theme is the link between worth and usefulness. Generosity can express care; this pattern adds the pressure of needing that care to establish personal significance.",
        prompts: [
          {
            label: "Name value beyond service",
            text: "Write down a quality or interest you value in yourself that does not depend on being needed.",
          },
          {
            label: "Notice unrecognized effort",
            text: "Observe how you evaluate yourself when your contribution goes unacknowledged, before offering more.",
          },
        ],
      },
    },
    {
      key: "boundaries",
      label: "Boundary Permeability",
      blurb: "Difficulty distinguishing another person's distress from one's own responsibility.",
      items: [
        "Another person’s distress stays with me after an interaction and feels like my responsibility.",
        "I find it difficult to tell whether a problem belongs to me or someone close to me.",
        "I change a personal commitment when someone else's disappointment feels intolerable.",
        "I feel responsible for other people’s reactions to reasonable limits I set.",
        "I have difficulty ending a conversation when someone else still wants my attention.",
        "I struggle to preserve my own priorities when a close person is emotionally unsettled.",
      ],
      readings: [
        "You report little difficulty separating another person’s distress from your own responsibilities. Concern and ownership remain relatively distinct in your answers.",
        "You report some overlap between another person’s distress and your sense of personal obligation. Limits become harder to preserve in certain circumstances.",
        "Your responses show elevated boundary permeability: another person's emotional state often crosses into your sense of obligation, making it harder to maintain separate priorities.",
      ],
      pattern: {
        label: "Permeable Relational Boundaries",
        summary:
          "Your strongest theme is difficulty holding a distinction between concern and responsibility. Healthy empathy can include another person's distress without requiring you to absorb or resolve it.",
        prompts: [
          {
            label: "Distinguish concern from ownership",
            text: "List what belongs to you, what belongs to the other person, and what requires a mutual decision.",
          },
          {
            label: "Set a safe limit",
            text: "Choose a low-stakes time or availability limit in a relationship where refusal is safe; observe how it feels.",
          },
        ],
      },
    },
  ],
  baseline: {
    label: "Relatively Anchored Relational Boundaries",
    summary:
      "All four dimensions fall in the Low band. You report limited pressure to overfunction, self-silence, secure approval through service, or take ownership of another person's distress. This separates the reported pattern from empathy itself; it does not determine relationship quality.",
    prompts: [
      {
        label: "Identify reciprocal care",
        text: "Notice which exchanges allow both people to express needs and decline requests.",
      },
      {
        label: "Keep flexibility visible",
        text: "Observe the difference between choosing to help and feeling unable to refuse.",
      },
    ],
  },
  mixed: {
    label: "Shared Accommodation Patterns",
    summary:
      "No single dimension leads. Read your strongest patterns together while distinguishing chosen generosity from accommodation driven by anticipated interpersonal tension.",
    prompts: [
      {
        label: "Identify the pressure",
        text: "Recall a recent accommodation and name what you wanted, what you feared, and what you chose.",
      },
      {
        label: "Start with a safe distinction",
        text: "Privately separate another person's feelings from your responsibilities before deciding whether to help.",
      },
    ],
  },
  faq: [
    {
      question: "What is measured here?",
      answer:
        "Twenty-four statements cover over-responsibility, self-silencing and appeasement, approval-contingent self-worth, and boundary permeability.",
    },
    {
      question: "Is empathy the same as codependency?",
      answer:
        "Empathy involves understanding another person's experience. This inventory looks at the pressure to assume responsibility, suppress preferences, or establish worth through accommodation, not kindness itself.",
    },
    {
      question: "What does fawn response mean here?",
      answer:
        "Fawn is a descriptive term for appeasing or accommodating under perceived interpersonal tension. The experience does not establish a particular developmental cause.",
    },
    {
      question: "How are the scores calculated?",
      answer:
        "Each dimension averages six responses rated 1–5, normalized to 0–100. Low (0–33), Moderate (34–66), and Elevated (67–100) describe endorsement, not population norms or clinical cutoffs. Equal leading scores produce a shared profile.",
    },
    {
      question: "Is the inventory free?",
      answer:
        "Yes. It takes approximately four to five minutes. Results are scored in your browser and automatically saved to your Dossier. Person 1 results sync to your account when signed in.",
    },
  ],
  reading: [
    ["/articles/the-psychology-of-people-pleasing", "The Psychology of People-Pleasing"],
    ["/articles/codependency-vs-anxious-attachment", "Codependency vs. Anxious Attachment"],
    ["/articles/karpman-drama-triangle", "The Karpman Drama Triangle"],
  ],
  references: [
    [
      "Jack, D. C. (1991). Silencing the Self: Women and Depression. Harvard University Press.",
      "https://www.ncbi.nlm.nih.gov/nlmcatalog/9209989",
    ],
    [
      "Hazan, C., & Shaver, P. (1987). Romantic love conceptualized as an attachment process. Journal of Personality and Social Psychology, 52, 511–524.",
      "https://doi.org/10.1037/0022-3514.52.3.511",
    ],
  ],
  support:
    "Boundary practice is for situations where saying no is safe. If a relationship involves coercion, threats, or fear of retaliation, prioritize safety and confidential support; you do not owe anyone a confrontation.",
});

export function experientialInventory(slug: string): Inventory | undefined {
  if (slug === DISSOCIATION_SLUG) return DISSOCIATION_INVENTORY;
  if (slug === CODEPENDENCY_SLUG) return CODEPENDENCY_INVENTORY;
  return undefined;
}
