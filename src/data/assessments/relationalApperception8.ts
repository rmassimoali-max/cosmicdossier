export const RELATIONAL_DISCLAIMER =
  "Educational & Self-Reflection Tool Only: This original inventory explores selected interpersonal narratives. It is not a standardized projective instrument, has not been psychometrically validated, and cannot diagnose mental health conditions.";

export const RELATIONAL_LENSES = [
  {
    key: "hypervigilant",
    label: "Hypervigilant / Abandonment",
    name: "The Vigilant Narrator",
    interpretation:
      "Your narrative choices emphasize the possibility of relational loss. Ambiguous changes in attention, availability and emotional proximity acquire significance through the expectation of rejection or withdrawal. Within these stories, uncertainty becomes a signal to monitor the relationship closely. Your interpretations prioritize continuity of connection, while imagined resolutions frequently revolve around whether that connection survives.",
  },
  {
    key: "autonomous",
    label: "Autonomous / Self-Protective",
    name: "The Self-Protective Narrator",
    interpretation:
      "Your narrative choices emphasize the preservation of autonomy under interpersonal pressure. Ambiguous closeness is interpreted through questions of independence, obligation and personal boundaries. Within these stories, emotional distance restores control and reduces exposure to unwanted demands. Your interpretations distinguish personal safety from relational availability, frequently locating resolution in self-reliance or disengagement.",
  },
  {
    key: "caretaking",
    label: "Enmeshed / Caretaking",
    name: "The Reparative Narrator",
    interpretation:
      "Your narrative choices organize interpersonal ambiguity around another person's emotional needs. Tension becomes a problem of distress, responsibility and restoration. Within these stories, maintaining connection depends heavily on anticipating discomfort and adjusting one's own behavior. Your interpretations emphasize emotional responsiveness, while resolutions frequently assign one person disproportionate responsibility for restoring relational stability.",
  },
  {
    key: "grounded",
    label: "Grounded / Mutual Agency",
    name: "The Collaborative Narrator",
    interpretation:
      "Your narrative choices preserve uncertainty without immediately assigning hostile intent or unilateral responsibility. Interpersonal tension is understood as a situation involving separate perspectives, needs and boundaries. Within these stories, resolution emerges through clarification, negotiation and reciprocal participation. Your interpretations emphasize connection without requiring either person to surrender autonomy.",
  },
] as const;

export type RelationalLens = (typeof RELATIONAL_LENSES)[number]["key"];

export type RelationalChoice = {
  value: RelationalLens;
  text: string;
};

export type RelationalPlate = {
  id: number;
  title: string;
  image: string;
  alt: string;
  tension: RelationalChoice[];
  resolution: RelationalChoice[];
};

type FourChoices = [string, string, string, string];

function choices(texts: FourChoices, offset: number): RelationalChoice[] {
  const mapped = RELATIONAL_LENSES.map((lens, index) => ({
    value: lens.key,
    text: texts[index]!,
  }));

  const shift = offset % mapped.length;
  return [...mapped.slice(shift), ...mapped.slice(0, shift)];
}

function plate(
  id: number,
  title: string,
  file: string,
  alt: string,
  tension: FourChoices,
  resolution: FourChoices,
): RelationalPlate {
  return {
    id,
    title,
    image: `/assessments/relational-apperception/${file}.svg`,
    alt,
    tension: choices(tension, id - 1),
    resolution: choices(resolution, id + 1),
  };
}

export const RELATIONAL_PLATES = [
  plate(
    1,
    "The Threshold",
    "01-threshold",
    "Two figures stand on opposite sides of an open doorway.",
    [
      "One person fears being turned away.",
      "One person feels pressured to allow the other inside.",
      "One person needs comfort that the other feels responsible for providing.",
      "The two people have different expectations about the visit.",
    ],
    [
      "The person outside leaves believing they are unwanted.",
      "The person inside closes the door to preserve their space.",
      "One person sets aside their own plans to reassure the other.",
      "They discuss the visit and agree on what works for both.",
    ],
  ),
  plate(
    2,
    "The Turned Back",
    "02-turned-back",
    "Two figures sit apart on a bench overlooking a horizon.",
    [
      "The distance signals that their connection is fading.",
      "One person wants solitude but feels expected to engage.",
      "One person senses distress and feels responsible for improving the mood.",
      "They are experiencing the same moment differently.",
    ],
    [
      "The silence continues and one assumes the relationship is ending.",
      "They separate rather than discuss the silence.",
      "One person keeps trying to improve the other's mood.",
      "They clarify whether conversation or quiet company is wanted.",
    ],
  ),
  plate(
    3,
    "The Unspoken Table",
    "03-unspoken-table",
    "Two seated figures face each other across a table holding a letter.",
    [
      "The letter contains news that threatens their relationship.",
      "One person feels cornered into a conversation they do not want.",
      "One person worries about how the other will handle the news.",
      "They have not yet agreed on what the letter means for them.",
    ],
    [
      "The conversation confirms one person's fear of rejection.",
      "One person ends the conversation and handles the matter alone.",
      "One person accepts responsibility for making the situation easier.",
      "They discuss the news and decide their next steps together.",
    ],
  ),
  plate(
    4,
    "The Departure",
    "04-departure",
    "One figure stands on a landing while another is on a staircase.",
    [
      "The departing person is leaving the other behind emotionally.",
      "The departing person needs freedom from relational demands.",
      "The person watching feels responsible for preventing distress.",
      "The departure has different meanings for the two people.",
    ],
    [
      "The person watching concludes they have been abandoned.",
      "The departing person maintains distance without further discussion.",
      "The person watching follows to make sure everything is all right.",
      "They clarify the reason for leaving and their expectations afterward.",
    ],
  ),
  plate(
    5,
    "The Crowd and the Solitary",
    "05-crowd-and-solitary",
    "One figure stands apart from a closely grouped set of silhouettes.",
    [
      "The solitary person is being excluded.",
      "The solitary person feels uncomfortable with group expectations.",
      "Someone in the group feels responsible for including the solitary person.",
      "The group and the solitary person have different preferences for interaction.",
    ],
    [
      "The solitary person leaves convinced they do not belong.",
      "The solitary person chooses to remain separate and avoids interaction.",
      "Someone leaves the group to keep the solitary person company despite their own wishes.",
      "Someone offers an invitation and respects the person's response.",
    ],
  ),
  plate(
    6,
    "The Reaching Hand",
    "06-reaching-hand",
    "One figure extends a hand toward another figure with folded arms.",
    [
      "One person fears their attempt at connection will be rejected.",
      "The offered hand feels like pressure to become closer.",
      "One person believes they must help the other overcome discomfort.",
      "The two people have different levels of readiness for contact.",
    ],
    [
      "The unanswered gesture is understood as personal rejection.",
      "The hesitant person withdraws to avoid further pressure.",
      "The reaching person continues trying to soothe the other's discomfort.",
      "They acknowledge the gesture and negotiate a comfortable boundary.",
    ],
  ),
  plate(
    7,
    "The Mirror",
    "07-mirror",
    "A figure faces a mirror containing a slightly different silhouette.",
    [
      "The person fears that their real self will not be accepted.",
      "The person feels that others' expectations threaten their identity.",
      "The person measures their identity through what others need from them.",
      "The person is considering differences between self-image and others' perspectives.",
    ],
    [
      "The person hides aspects of themselves to avoid rejection.",
      "The person distances themselves from anyone who challenges their self-image.",
      "The person reshapes their behavior to meet others' expectations.",
      "The person clarifies their own values while remaining open to feedback.",
    ],
  ),
  plate(
    8,
    "The Shared Burden",
    "08-shared-burden",
    "Two figures stand beneath a heavy architectural structure.",
    [
      "One person fears the other will leave them carrying the weight.",
      "One person feels trapped by an obligation they did not choose.",
      "One person feels responsible for carrying more than their share.",
      "The two people need to coordinate how they handle a difficult responsibility.",
    ],
    [
      "One person is left carrying the burden alone.",
      "One person disengages to escape the shared obligation.",
      "One person takes on additional weight to protect the other.",
      "They redistribute the responsibility according to their respective capacities.",
    ],
  ),
];
