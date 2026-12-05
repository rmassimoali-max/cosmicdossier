// Exploratory resilience reflection with original items, not the validated BRS.
// New v2 IDs and item count avoid silently reinterpreting old shared answer URLs.
import type { TestDef } from "./types";
import { AGREE_5, singleBand } from "./build";

export const RESILIENCE_TEST: TestDef = {
  slug: "resilience",
  name: "Resilience",
  category: "Sensitivity & Emotional Style",
  tagline: "How you adapt, recover, and find support during difficult times.",
  metaDescription:
    "Explore coping, adaptability, support, and recovery with this free self-report resilience reflection.",
  whatItMeasures:
    "This exploratory questionnaire asks about different coping resources: adapting to change, finding next steps, seeking support, managing stress, and recovering from setbacks. It is not a validated resilience scale.",
  background:
    "Research distinguishes recovery after stress from the coping resources that can support it. Smith and colleagues’ Brief Resilience Scale focuses on recovery; this broader original-item reflection is not the BRS and has not been psychometrically validated.",
  citation:
    "Background reading only (not this questionnaire’s source): Smith, B. W., et al. (2008). The Brief Resilience Scale: Assessing the ability to bounce back. International Journal of Behavioral Medicine, 15(3), 194–200.",
  minutes: "~2 minutes",
  scale: AGREE_5,
  disclaimer:
    "Exploratory self-report only, not a diagnosis, standardized score, or validated psychological test. Results may vary with your circumstances. If you are struggling, consider reaching out for support.",
  items: [
    {
      id: "rs2_1",
      text: "When plans change unexpectedly, I can adjust my approach.",
      dimension: "resilience",
    },
    {
      id: "rs2_2",
      text: "When I feel overwhelmed, I struggle to identify one manageable next step.",
      dimension: "resilience",
      reverse: true,
    },
    {
      id: "rs2_3",
      text: "After a setback, I can gradually return to my everyday responsibilities.",
      dimension: "resilience",
    },
    {
      id: "rs2_4",
      text: "I avoid asking for support even when it would help.",
      dimension: "resilience",
      reverse: true,
    },
    {
      id: "rs2_5",
      text: "I can recognize when rest would help me cope better.",
      dimension: "resilience",
    },
    {
      id: "rs2_6",
      text: "A mistake makes it hard for me to try a different approach.",
      dimension: "resilience",
      reverse: true,
    },
    {
      id: "rs2_7",
      text: "I can identify something useful I learned from a difficult experience.",
      dimension: "resilience",
    },
    {
      id: "rs2_8",
      text: "When a problem has no quick solution, I can tolerate some uncertainty.",
      dimension: "resilience",
    },
    {
      id: "rs2_9",
      text: "Under stress, I forget coping strategies that normally help me.",
      dimension: "resilience",
      reverse: true,
    },
    {
      id: "rs2_10",
      text: "I know a person or resource I could turn to during a difficult period.",
      dimension: "resilience",
    },
    {
      id: "rs2_11",
      text: "I can break a complicated problem into smaller actions.",
      dimension: "resilience",
    },
    {
      id: "rs2_12",
      text: "When I am upset, I can usually notice what I am feeling before reacting.",
      dimension: "resilience",
    },
  ],
  dimensions: [
    {
      key: "resilience",
      label: "Resilience",
      blurb: "Self-reported coping, adaptation, support, and recovery after stress.",
      bands: [
        {
          min: 0,
          max: 35,
          label: "Fewer accessible coping resources",
          text:
            "Your responses suggest that coping resources may be harder to access at present. This can reflect current demands, limited support, exhaustion, or difficulty recovering after setbacks rather than an enduring lack of resilience. When several problems accumulate, identifying a manageable next step may be more useful than trying to resolve everything at once.\n\nConsider which resources are currently available: time to rest, a trusted person, practical assistance, or a familiar strategy that has helped before. The overall score cannot identify which particular resources are difficult for you to access. Review your responses to distinguish challenges with adapting to change, seeking support, managing stress, and returning to everyday responsibilities.\n\nA useful starting point is to choose one small, repeatable action and notice whether it makes difficult situations more manageable. Recovery does not have to be quick or solitary. If distress persists or interferes with daily functioning, professional support may help you develop strategies suited to your circumstances.",
        },
        {
          min: 36,
          max: 65,
          label: "Mixed coping resources",
          text:
            "Your responses suggest a mixed range of accessible coping resources. You may find some approaches useful while others are less available, particularly when demands accumulate or circumstances change. This overall score does not distinguish whether the variation lies in adapting to uncertainty, seeking support, managing emotional reactions, or recovering after setbacks.\n\nConsider the conditions under which coping feels easier. Familiar problems, sufficient rest, practical assistance, or a predictable environment may make existing strategies more accessible. Compare those situations with times when your usual approaches become harder to use. The aim is to understand what supports recovery, rather than judging yourself by how quickly you recover.\n\nA practical growth opportunity is to identify one reliable coping strategy and one resource you could turn to when that strategy is insufficient. Breaking demands into smaller actions, allowing time for rest, and asking for help before stress becomes overwhelming are possible starting points. Resilience can vary across situations and over time.",
        },
        {
          min: 66,
          max: 100,
          label: "Many accessible coping resources",
          text:
            "Your responses suggest access to a relatively broad range of coping resources. The overall pattern is consistent with reporting several useful ways to respond to difficulty, although it cannot establish which individual strategies are strongest or how you would respond to a particular future event.\n\nConsider what makes those resources available: flexibility when plans change, manageable next steps, opportunities for rest, supportive relationships, or time to recover after setbacks. Maintaining these conditions can be as important as developing new strategies. A higher score does not imply immunity to distress, uninterrupted functioning, or an obligation to cope independently.\n\nA useful growth direction is to notice when familiar strategies stop being effective and allow yourself to change approaches or seek assistance. Rather than treating resilience as endurance alone, consider whether your coping habits support recovery, emotional awareness, and sustainable engagement with everyday life. Even people who report many coping resources can benefit from support during prolonged or unusually demanding circumstances.",
        },
      ],
    },
  ],
  resultLabel: (s) =>
    singleBand(s["resilience"] ?? 50, [
      "Fewer accessible coping resources",
      "Mixed coping resources",
      "Many accessible coping resources",
    ]),
  resultSummary: (s) =>
    `Your exploratory resilience score is ${s["resilience"] ?? 50}/100 — a snapshot of reported coping resources, not a standardized or clinical score.`,
  archetypeNote: (s) =>
    (s["resilience"] ?? 50) >= 66
      ? {
          slugs: ["the-warden", "the-firestarter"],
          text: "Reporting many coping resources may resonate with The Warden or The Firestarter in the Cosmic Dossier archetype system.",
        }
      : {
          slugs: ["the-empath", "the-observer"],
          text: "Reporting fewer accessible coping resources may resonate with The Empath or The Observer in the Cosmic Dossier archetype system.",
        },
  dossierPatch: (scores) => ({ assessmentResults: { resilience: scores } }),
};
