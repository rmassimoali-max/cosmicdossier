export const SYMBOLIC_DISCLAIMER =
  "Educational & Self-Reflection Tool Only: This original inventory explores symbolic preferences. It is not a standardized projective instrument, has not been psychometrically validated, and cannot diagnose mental health conditions.";

export const SYMBOLIC_ORIENTATIONS = [
  {
    key: "architect",
    name: "The Architect / Sovereign",
    shortName: "Architect",
    label: "Order, Mastery & Boundary",
    gravity:
      "Your symbolic choices gravitate toward structure, containment and enduring principle. Within your selected metaphors, uncertainty becomes something to organize rather than simply endure. Defined boundaries, coherent systems and deliberate construction represent the conditions under which personal agency is preserved. Your archetypal orientation locates strength in the capacity to establish order without surrendering sovereignty.",
    defense:
      "Under pressure, your selected imagery emphasizes containment and the restoration of control. The Architect's defensive logic establishes boundaries, identifies what remains dependable and reduces ambiguity through structure. Emotional intensity is approached as something requiring definition, organization and disciplined response.",
    shadow:
      "The Architect's shadow emerges when protection becomes rigidity. Within this symbolic framework, mastery risks becoming an obligation to remain composed, while uncertainty is treated as a failure of preparation. Your reflective challenge is to distinguish a boundary that protects your freedom from a structure that prevents you from experiencing it.",
  },
  {
    key: "seeker",
    name: "The Seeker / Alchemist",
    shortName: "Seeker",
    label: "Meaning, Pattern & Insight",
    gravity:
      "Your symbolic choices gravitate toward hidden relationships, layered meaning and the discovery of underlying patterns. Within your selected metaphors, the unknown represents an invitation to investigate rather than an obstacle to eliminate. Understanding becomes a form of orientation, transforming unfamiliar experience into something psychologically coherent. Your archetypal emphasis centers on insight as a source of agency.",
    defense:
      "Under pressure, your selected imagery emphasizes observation, interpretation and perspective. The Seeker's defensive logic creates distance from immediate intensity by examining its origins and underlying significance. Understanding the architecture of an experience becomes a means of regaining orientation within it.",
    shadow:
      "The Seeker's shadow emerges when understanding substitutes for participation. Within this symbolic framework, analysis risks becoming a refuge from unresolved feeling, while the search for deeper meaning delays engagement with what is already present. Your reflective challenge is to recognize when an experience requires participation rather than another interpretation.",
  },
  {
    key: "sentinel",
    name: "The Sentinel / Keeper",
    shortName: "Sentinel",
    label: "Bond, Devotion & Sanctuary",
    gravity:
      "Your symbolic choices gravitate toward sanctuary, continuity and the preservation of meaningful bonds. Within your selected metaphors, strength is represented through stewardship rather than domination. What matters acquires significance through its capacity to be protected, sustained and carried forward. Your archetypal orientation centers on connection as a source of stability and purpose.",
    defense:
      "Under pressure, your selected imagery emphasizes preservation and protection. The Sentinel's defensive logic identifies what deserves shelter and directs attention toward maintaining continuity. Emotional security is represented through dependable bonds, meaningful commitments and the protection of what holds personal significance.",
    shadow:
      "The Sentinel's shadow emerges when devotion becomes self-erasure. Within this symbolic framework, responsibility risks expanding beyond its rightful boundaries, while preserving continuity takes precedence over necessary change. Your reflective challenge is to distinguish meaningful loyalty from the obligation to sustain something at the expense of your own needs.",
  },
  {
    key: "wayfarer",
    name: "The Wayfarer / Catalyst",
    shortName: "Wayfarer",
    label: "Autonomy, Adaptation & Renewal",
    gravity:
      "Your symbolic choices gravitate toward movement, open horizons and the possibility of renewal. Within your selected metaphors, uncertainty represents available space rather than a demand for containment. Freedom acquires meaning through the capacity to respond, redirect and leave behind what no longer serves a purpose. Your archetypal orientation centers on adaptability as a source of personal agency.",
    defense:
      "Under pressure, your selected imagery emphasizes movement and the preservation of available alternatives. The Wayfarer's defensive logic restores orientation by loosening restrictive conditions and discovering another direction. Momentum represents a means of resisting stagnation and recovering a sense of choice.",
    shadow:
      "The Wayfarer's shadow emerges when freedom becomes an obligation to remain unbound. Within this symbolic framework, movement risks replacing resolution, while enduring commitments are interpreted primarily through their restrictions. Your reflective challenge is to distinguish genuine renewal from departure that leaves an important experience unfinished.",
  },
] as const;

export type SymbolicOrientation = (typeof SYMBOLIC_ORIENTATIONS)[number]["key"];

export type SymbolicChoice = {
  value: SymbolicOrientation;
  text: string;
};

export type SymbolicPrompt = {
  id: string;
  title: string;
  text: string;
  choices: SymbolicChoice[];
};

type FourChoices = [string, string, string, string];
type ChoiceOrder = [number, number, number, number];

function prompt(
  id: number,
  title: string,
  text: string,
  options: FourChoices,
  order: ChoiceOrder,
): SymbolicPrompt {
  const mapped = SYMBOLIC_ORIENTATIONS.map((orientation, index) => ({
    value: orientation.key,
    text: options[index]!,
  }));

  return {
    id: `sym-${String(id).padStart(2, "0")}`,
    title,
    text,
    choices: order.map((index) => mapped[index]!),
  };
}

export const SYMBOLIC_PROMPTS: SymbolicPrompt[] = [
  prompt(
    1,
    "The Sanctuary",
    "When the outside world grows too loud, which place calls you into retreat?",
    ["Stone Fortress", "Lantern-Lit Observatory", "Coastal Lighthouse", "Deep Forest Clearing"],
    [0, 1, 3, 2],
  ),
  prompt(
    2,
    "The Vessel",
    "Which object best mirrors the way you hold emotional pressure?",
    ["Sealed Iron Casket", "Glass Hourglass", "Underground Spring", "Tempered Blade"],
    [2, 0, 1, 3],
  ),
  prompt(
    3,
    "The Crossing",
    "You encounter an unmapped river at night. Which response feels most natural?",
    [
      "Build a Sturdy Bridge",
      "Read the Stars & Current",
      "Wait on the Bank for Dawn",
      "Wade Straight Through",
    ],
    [3, 2, 0, 1],
  ),
  prompt(
    4,
    "The Shadow Companion",
    "You walk through an unfamiliar city. Which creature accompanies you?",
    ["Burrowing Fox", "Watchful Owl", "Lone Wolf", "Migrating Crane"],
    [1, 3, 2, 0],
  ),
  prompt(
    5,
    "The Unopened Room",
    "A locked door stands inside an ancestral house. What do you expect to find behind it?",
    [
      "An Archive of Ledgers & Maps",
      "A Mirror Reflecting Another Era",
      "A Hearth Still Embers-Warm",
      "An Empty Tower Window",
    ],
    [2, 1, 0, 3],
  ),
  prompt(
    6,
    "The Storm",
    "A sudden squall breaks over open ground. Which posture feels instinctive?",
    [
      "Anchor Down & Endure",
      "Climb Higher to See the Front",
      "Shelter Others Beneath Cover",
      "Move With the Wind's Direction",
    ],
    [3, 0, 1, 2],
  ),
  prompt(
    7,
    "The Instrument",
    "During a crisis, which symbolic instrument feels most natural in your hands?",
    ["Shield & Mortar", "Compass & Sextant", "Tuning Fork", "Torch & Key"],
    [1, 2, 3, 0],
  ),
  prompt(
    8,
    "The Garden",
    "Imagine an inner courtyard left untended. What grows or remains within it?",
    [
      "Architectural Hedge Maze",
      "Sunlit Stone Sundial",
      "Wild Medicinal Herbs",
      "Deep Moss & Still Pond",
    ],
    [0, 3, 1, 2],
  ),
  prompt(
    9,
    "The Mask / Mantle",
    "When the order of a group fractures, which role do you instinctively step into?",
    ["The Arbiter", "The Scout", "The Keeper", "The Catalyst"],
    [1, 0, 2, 3],
  ),
  prompt(
    10,
    "The Relic",
    "Inside a quiet vault, which ancient artifact draws your attention?",
    ["Unbroken Signet Ring", "Cracked Astrolabe", "Woven Tapestry", "Weathered Lantern"],
    [2, 3, 0, 1],
  ),
  prompt(
    11,
    "The Horizon",
    "Which landscape feels most like your natural inner climate?",
    ["High Alpine Ridge", "Ancient Library Hall", "Tidal Estuary", "Vast Desert Night"],
    [3, 1, 2, 0],
  ),
  prompt(
    12,
    "The Reckoning",
    "When everything non-essential is stripped away, what remains?",
    ["Structure & Principle", "Vision & Meaning", "Loyalty & Bond", "Freedom & Movement"],
    [0, 2, 3, 1],
  ),
];
