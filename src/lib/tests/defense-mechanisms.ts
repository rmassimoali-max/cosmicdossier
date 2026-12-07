import { scoreDimensions, type TestDef } from "./types";

export const DEFENSE_MECHANISMS_TEST: TestDef = {
  slug: "defense-mechanisms",
  name: "Defense Mechanisms",
  category: "Schemas & Defense Patterns",
  tagline: "Explore the protective patterns you may use when facing emotional difficulty.",
  metaDescription:
    "Explore 20 psychodynamic defense-related patterns with a free, original 60-item educational reflection.",
  whatItMeasures:
    "Self-reported experiences associated with 20 defense mechanisms across three traditional defense-style groupings. These are not direct measurements of unconscious processes.",
  background:
    "Informed by the Defense Style Questionnaire (DSQ-40) framework. The historical labels mature, neurotic and immature describe theoretical groupings, not personal worth or developmental status. Original items are not the DSQ-40 and have not been psychometrically validated. Absorptive fantasy is used here instead of the historical term autistic fantasy, which does not refer to autism.",
  citation:
    "Andrews, G., Singh, M., & Bond, M. (1993). The Defense Style Questionnaire. Journal of Nervous and Mental Disease, 181(4), 246–256. doi:10.1097/00005053-199304000-00006.",
  minutes: "~10 minutes",
  scale: {
    min: 1,
    max: 5,
    labels: [
      "Not at all characteristic of me",
      "Slightly characteristic of me",
      "Somewhat characteristic of me",
      "Very characteristic of me",
      "Entirely characteristic of me",
    ],
  },
  disclaimer:
    "Educational self-reflection only. Not a validated psychological test, diagnostic screen, or substitute for professional assessment or treatment. Scores are descriptive, not norms. Three items per mechanism provide limited coverage. Detachment and physical symptoms can have many causes; do not assume they are psychological defenses or delay medical evaluation.",
  items: [
    {
      id: "dm1",
      dimension: "sublimation",
      text: "When frustrated, I put that energy into a constructive project.",
    },
    {
      id: "dm2",
      dimension: "humor",
      text: "I can find something amusing in a difficult situation without denying its seriousness.",
    },
    {
      id: "dm3",
      dimension: "anticipation",
      text: "Before a difficult event, I consider how I might feel and cope.",
    },
    {
      id: "dm4",
      dimension: "suppression",
      text: "I can set aside a troubling issue temporarily and return to it later.",
    },
    {
      id: "dm5",
      dimension: "undoing",
      text: "After an unkind thought, I feel driven to do something especially kind to cancel it out.",
    },
    {
      id: "dm6",
      dimension: "pseudo_altruism",
      text: "I focus on solving other people's problems when my own feelings are difficult to face.",
    },
    {
      id: "dm7",
      dimension: "idealization",
      text: "When I admire someone, I find it difficult to acknowledge their shortcomings.",
    },
    {
      id: "dm8",
      dimension: "reaction_formation",
      text: "When I notice resentment toward someone, I sometimes become excessively agreeable with them.",
    },
    {
      id: "dm9",
      dimension: "projection",
      text: "I sometimes suspect others of motives that I later recognize in myself.",
    },
    {
      id: "dm10",
      dimension: "passive_aggression",
      text: "When resentful, I sometimes delay a task rather than discuss my objection.",
    },
    {
      id: "dm11",
      dimension: "acting_out",
      text: "When emotions build up, I sometimes act before considering what I am feeling.",
    },
    {
      id: "dm12",
      dimension: "isolation_affect",
      text: "I can recount upsetting events in detail while feeling disconnected from their emotional meaning.",
    },
    {
      id: "dm13",
      dimension: "devaluation",
      text: "After someone disappoints me, I sometimes dismiss qualities I previously appreciated.",
    },
    {
      id: "dm14",
      dimension: "autistic_fantasy",
      text: "When a problem feels overwhelming, I become absorbed in imagined alternatives instead of addressing it.",
    },
    {
      id: "dm15",
      dimension: "denial",
      text: "I sometimes dismiss evidence of a problem because acknowledging it feels upsetting.",
    },
    {
      id: "dm16",
      dimension: "displacement",
      text: "After a frustrating encounter, I sometimes become irritable with someone unrelated to it.",
    },
    {
      id: "dm17",
      dimension: "dissociation",
      text: "During emotionally overwhelming moments, I sometimes feel detached from my immediate experience.",
    },
    {
      id: "dm18",
      dimension: "splitting",
      text: "When hurt by someone, I struggle to remember their positive qualities at the same time.",
    },
    {
      id: "dm19",
      dimension: "rationalization",
      text: "I sometimes give a reasonable explanation for a choice before acknowledging the feelings behind it.",
    },
    {
      id: "dm20",
      dimension: "somatization",
      text: "During emotional strain, I sometimes notice bodily discomfort before recognizing my feelings.",
    },
    {
      id: "dm21",
      dimension: "sublimation",
      text: "I turn difficult feelings into creative or productive activity.",
    },
    {
      id: "dm22",
      dimension: "humor",
      text: "Humor helps me acknowledge my own mistakes.",
    },
    {
      id: "dm23",
      dimension: "anticipation",
      text: "I prepare for foreseeable disappointments without assuming they are inevitable.",
    },
    {
      id: "dm24",
      dimension: "suppression",
      text: "When a task requires attention, I consciously postpone thinking about a personal concern.",
    },
    {
      id: "dm25",
      dimension: "undoing",
      text: "I try to offset a troubling impulse with an unrelated good deed.",
    },
    {
      id: "dm26",
      dimension: "pseudo_altruism",
      text: "Helping someone else can become a way to avoid acknowledging what I need.",
    },
    {
      id: "dm27",
      dimension: "idealization",
      text: "I sometimes view a person I rely on as unusually incapable of disappointing me.",
    },
    {
      id: "dm28",
      dimension: "reaction_formation",
      text: "I may display enthusiasm that seems disproportionate when I privately feel reluctant.",
    },
    {
      id: "dm29",
      dimension: "projection",
      text: "When I feel hostile, I may interpret neutral behavior as hostility toward me.",
    },
    {
      id: "dm30",
      dimension: "passive_aggression",
      text: "I may communicate irritation through subtle resistance instead of stating it directly.",
    },
    {
      id: "dm31",
      dimension: "acting_out",
      text: "I may make an impulsive decision rather than talk about what has upset me.",
    },
    {
      id: "dm32",
      dimension: "isolation_affect",
      text: "When discussing a painful experience, I sometimes focus exclusively on its facts.",
    },
    {
      id: "dm33",
      dimension: "devaluation",
      text: "When I feel rejected, I may decide that the person was never worth my attention.",
    },
    {
      id: "dm34",
      dimension: "autistic_fantasy",
      text: "I sometimes spend time imagining satisfying relationships rather than engaging with relationships I want to develop.",
    },
    {
      id: "dm35",
      dimension: "denial",
      text: "I may insist that a situation is fine even when I notice signs that it is not.",
    },
    {
      id: "dm36",
      dimension: "displacement",
      text: "I may direct anger toward a minor inconvenience when a larger issue is troubling me.",
    },
    {
      id: "dm37",
      dimension: "dissociation",
      text: "When distressed, I may feel as though I am observing events from a distance.",
    },
    {
      id: "dm38",
      dimension: "splitting",
      text: "My view of a person can shift sharply between very favorable and very unfavorable.",
    },
    {
      id: "dm39",
      dimension: "rationalization",
      text: "After making a disappointing decision, I may focus on justifications rather than my actual motives.",
    },
    {
      id: "dm40",
      dimension: "somatization",
      text: "Physical tension can become more noticeable when I am dealing with interpersonal stress.",
    },
    {
      id: "dm41",
      dimension: "sublimation",
      text: "I find useful outlets for impulses I would rather not act on directly.",
    },
    {
      id: "dm42",
      dimension: "humor",
      text: "I use gentle humor to make uncomfortable experiences easier to discuss.",
    },
    {
      id: "dm43",
      dimension: "anticipation",
      text: "I think through how to handle emotional challenges before they arrive.",
    },
    {
      id: "dm44",
      dimension: "suppression",
      text: "I choose a more suitable time to process upsetting feelings.",
    },
    {
      id: "dm45",
      dimension: "undoing",
      text: "I sometimes feel that a compensatory action can erase the meaning of an uncomfortable thought.",
    },
    {
      id: "dm46",
      dimension: "pseudo_altruism",
      text: "I sometimes become absorbed in caring for others rather than addressing my own distress.",
    },
    {
      id: "dm47",
      dimension: "idealization",
      text: "When someone makes me feel secure, I tend to overlook evidence that complicates my favorable impression.",
    },
    {
      id: "dm48",
      dimension: "reaction_formation",
      text: "I sometimes emphasize an attitude most strongly when I notice conflicting feelings underneath it.",
    },
    {
      id: "dm49",
      dimension: "projection",
      text: "I have noticed that qualities I dislike in myself can seem especially prominent in others.",
    },
    {
      id: "dm50",
      dimension: "passive_aggression",
      text: "I sometimes withhold cooperation to express displeasure without openly confronting someone.",
    },
    {
      id: "dm51",
      dimension: "acting_out",
      text: "After reacting strongly, I sometimes realize that my behavior expressed feelings I had not put into words.",
    },
    {
      id: "dm52",
      dimension: "isolation_affect",
      text: "I may describe something personally distressing without noticing the feelings associated with it.",
    },
    {
      id: "dm53",
      dimension: "devaluation",
      text: "I sometimes reduce someone to their faults when acknowledging their importance feels uncomfortable.",
    },
    {
      id: "dm54",
      dimension: "autistic_fantasy",
      text: "Imagined successes can occupy my attention when taking a feasible real-world step feels difficult.",
    },
    {
      id: "dm55",
      dimension: "denial",
      text: "I sometimes avoid recognizing the seriousness of an issue until its consequences become difficult to ignore.",
    },
    {
      id: "dm56",
      dimension: "displacement",
      text: "I sometimes realize that the person receiving my irritation was not its original source.",
    },
    {
      id: "dm57",
      dimension: "dissociation",
      text: "I sometimes notice a sense of disconnection from my surroundings during intense emotional strain.",
    },
    {
      id: "dm58",
      dimension: "splitting",
      text: "During conflict, I find it difficult to hold both appreciation and disappointment toward the same person.",
    },
    {
      id: "dm59",
      dimension: "rationalization",
      text: "I sometimes discover that an explanation I offered concealed a more uncomfortable reason.",
    },
    {
      id: "dm60",
      dimension: "somatization",
      text: "I sometimes recognize emotional strain only after noticing changes in how my body feels.",
    },
  ],
  dimensions: [
    {
      key: "sublimation",
      label: "Sublimation",
      blurb:
        "Self-reported tendencies related to channeling difficult impulses into constructive activity.",
      bands: [
        {
          min: 0,
          max: 35,
          label: "Less endorsed",
          text: "You report relatively few experiences related to channeling difficult impulses into constructive activity. This does not establish that the defense is absent or that other coping responses are preferable.",
        },
        {
          min: 36,
          max: 65,
          label: "Mixed endorsement",
          text: "You report some experiences related to channeling difficult impulses into constructive activity. Consider the situations in which these responses arise and whether they help you respond to the underlying difficulty.",
        },
        {
          min: 66,
          max: 100,
          label: "More endorsed",
          text: "You report frequent or strong endorsement of experiences related to channeling difficult impulses into constructive activity. Consider their protective function, context and possible costs; self-report cannot establish an unconscious defense.",
        },
      ],
    },
    {
      key: "humor",
      label: "Humor",
      blurb: "Self-reported tendencies related to finding perspective through humor.",
      bands: [
        {
          min: 0,
          max: 35,
          label: "Less endorsed",
          text: "You report relatively few experiences related to finding perspective through humor. This does not establish that the defense is absent or that other coping responses are preferable.",
        },
        {
          min: 36,
          max: 65,
          label: "Mixed endorsement",
          text: "You report some experiences related to finding perspective through humor. Consider the situations in which these responses arise and whether they help you respond to the underlying difficulty.",
        },
        {
          min: 66,
          max: 100,
          label: "More endorsed",
          text: "You report frequent or strong endorsement of experiences related to finding perspective through humor. Consider their protective function, context and possible costs; self-report cannot establish an unconscious defense.",
        },
      ],
    },
    {
      key: "anticipation",
      label: "Anticipation",
      blurb:
        "Self-reported tendencies related to preparing emotionally for foreseeable difficulties.",
      bands: [
        {
          min: 0,
          max: 35,
          label: "Less endorsed",
          text: "You report relatively few experiences related to preparing emotionally for foreseeable difficulties. This does not establish that the defense is absent or that other coping responses are preferable.",
        },
        {
          min: 36,
          max: 65,
          label: "Mixed endorsement",
          text: "You report some experiences related to preparing emotionally for foreseeable difficulties. Consider the situations in which these responses arise and whether they help you respond to the underlying difficulty.",
        },
        {
          min: 66,
          max: 100,
          label: "More endorsed",
          text: "You report frequent or strong endorsement of experiences related to preparing emotionally for foreseeable difficulties. Consider their protective function, context and possible costs; self-report cannot establish an unconscious defense.",
        },
      ],
    },
    {
      key: "suppression",
      label: "Suppression",
      blurb: "Self-reported tendencies related to deliberately postponing attention to distress.",
      bands: [
        {
          min: 0,
          max: 35,
          label: "Less endorsed",
          text: "You report relatively few experiences related to deliberately postponing attention to distress. This does not establish that the defense is absent or that other coping responses are preferable.",
        },
        {
          min: 36,
          max: 65,
          label: "Mixed endorsement",
          text: "You report some experiences related to deliberately postponing attention to distress. Consider the situations in which these responses arise and whether they help you respond to the underlying difficulty.",
        },
        {
          min: 66,
          max: 100,
          label: "More endorsed",
          text: "You report frequent or strong endorsement of experiences related to deliberately postponing attention to distress. Consider their protective function, context and possible costs; self-report cannot establish an unconscious defense.",
        },
      ],
    },
    {
      key: "undoing",
      label: "Undoing",
      blurb:
        "Self-reported tendencies related to attempting to neutralize uncomfortable feelings through compensatory acts.",
      bands: [
        {
          min: 0,
          max: 35,
          label: "Less endorsed",
          text: "You report relatively few experiences related to attempting to neutralize uncomfortable feelings through compensatory acts. This does not establish that the defense is absent or that other coping responses are preferable.",
        },
        {
          min: 36,
          max: 65,
          label: "Mixed endorsement",
          text: "You report some experiences related to attempting to neutralize uncomfortable feelings through compensatory acts. Consider the situations in which these responses arise and whether they help you respond to the underlying difficulty.",
        },
        {
          min: 66,
          max: 100,
          label: "More endorsed",
          text: "You report frequent or strong endorsement of experiences related to attempting to neutralize uncomfortable feelings through compensatory acts. Consider their protective function, context and possible costs; self-report cannot establish an unconscious defense.",
        },
      ],
    },
    {
      key: "pseudo_altruism",
      label: "Pseudo-Altruism",
      blurb:
        "Self-reported tendencies related to focusing on helping others while sidelining personal needs.",
      bands: [
        {
          min: 0,
          max: 35,
          label: "Less endorsed",
          text: "You report relatively few experiences related to focusing on helping others while sidelining personal needs. This does not establish that the defense is absent or that other coping responses are preferable.",
        },
        {
          min: 36,
          max: 65,
          label: "Mixed endorsement",
          text: "You report some experiences related to focusing on helping others while sidelining personal needs. Consider the situations in which these responses arise and whether they help you respond to the underlying difficulty.",
        },
        {
          min: 66,
          max: 100,
          label: "More endorsed",
          text: "You report frequent or strong endorsement of experiences related to focusing on helping others while sidelining personal needs. Consider their protective function, context and possible costs; self-report cannot establish an unconscious defense.",
        },
      ],
    },
    {
      key: "idealization",
      label: "Idealization",
      blurb:
        "Self-reported tendencies related to emphasizing admired qualities while overlooking limitations.",
      bands: [
        {
          min: 0,
          max: 35,
          label: "Less endorsed",
          text: "You report relatively few experiences related to emphasizing admired qualities while overlooking limitations. This does not establish that the defense is absent or that other coping responses are preferable.",
        },
        {
          min: 36,
          max: 65,
          label: "Mixed endorsement",
          text: "You report some experiences related to emphasizing admired qualities while overlooking limitations. Consider the situations in which these responses arise and whether they help you respond to the underlying difficulty.",
        },
        {
          min: 66,
          max: 100,
          label: "More endorsed",
          text: "You report frequent or strong endorsement of experiences related to emphasizing admired qualities while overlooking limitations. Consider their protective function, context and possible costs; self-report cannot establish an unconscious defense.",
        },
      ],
    },
    {
      key: "reaction_formation",
      label: "Reaction Formation",
      blurb:
        "Self-reported tendencies related to expressing attitudes opposite to uncomfortable feelings.",
      bands: [
        {
          min: 0,
          max: 35,
          label: "Less endorsed",
          text: "You report relatively few experiences related to expressing attitudes opposite to uncomfortable feelings. This does not establish that the defense is absent or that other coping responses are preferable.",
        },
        {
          min: 36,
          max: 65,
          label: "Mixed endorsement",
          text: "You report some experiences related to expressing attitudes opposite to uncomfortable feelings. Consider the situations in which these responses arise and whether they help you respond to the underlying difficulty.",
        },
        {
          min: 66,
          max: 100,
          label: "More endorsed",
          text: "You report frequent or strong endorsement of experiences related to expressing attitudes opposite to uncomfortable feelings. Consider their protective function, context and possible costs; self-report cannot establish an unconscious defense.",
        },
      ],
    },
    {
      key: "projection",
      label: "Projection",
      blurb:
        "Self-reported tendencies related to attributing uncomfortable personal feelings to others.",
      bands: [
        {
          min: 0,
          max: 35,
          label: "Less endorsed",
          text: "You report relatively few experiences related to attributing uncomfortable personal feelings to others. This does not establish that the defense is absent or that other coping responses are preferable.",
        },
        {
          min: 36,
          max: 65,
          label: "Mixed endorsement",
          text: "You report some experiences related to attributing uncomfortable personal feelings to others. Consider the situations in which these responses arise and whether they help you respond to the underlying difficulty.",
        },
        {
          min: 66,
          max: 100,
          label: "More endorsed",
          text: "You report frequent or strong endorsement of experiences related to attributing uncomfortable personal feelings to others. Consider their protective function, context and possible costs; self-report cannot establish an unconscious defense.",
        },
      ],
    },
    {
      key: "passive_aggression",
      label: "Passive Aggression",
      blurb: "Self-reported tendencies related to expressing resentment indirectly.",
      bands: [
        {
          min: 0,
          max: 35,
          label: "Less endorsed",
          text: "You report relatively few experiences related to expressing resentment indirectly. This does not establish that the defense is absent or that other coping responses are preferable.",
        },
        {
          min: 36,
          max: 65,
          label: "Mixed endorsement",
          text: "You report some experiences related to expressing resentment indirectly. Consider the situations in which these responses arise and whether they help you respond to the underlying difficulty.",
        },
        {
          min: 66,
          max: 100,
          label: "More endorsed",
          text: "You report frequent or strong endorsement of experiences related to expressing resentment indirectly. Consider their protective function, context and possible costs; self-report cannot establish an unconscious defense.",
        },
      ],
    },
    {
      key: "acting_out",
      label: "Acting Out",
      blurb: "Self-reported tendencies related to expressing distress through impulsive behavior.",
      bands: [
        {
          min: 0,
          max: 35,
          label: "Less endorsed",
          text: "You report relatively few experiences related to expressing distress through impulsive behavior. This does not establish that the defense is absent or that other coping responses are preferable.",
        },
        {
          min: 36,
          max: 65,
          label: "Mixed endorsement",
          text: "You report some experiences related to expressing distress through impulsive behavior. Consider the situations in which these responses arise and whether they help you respond to the underlying difficulty.",
        },
        {
          min: 66,
          max: 100,
          label: "More endorsed",
          text: "You report frequent or strong endorsement of experiences related to expressing distress through impulsive behavior. Consider their protective function, context and possible costs; self-report cannot establish an unconscious defense.",
        },
      ],
    },
    {
      key: "isolation_affect",
      label: "Isolation of Affect",
      blurb:
        "Self-reported tendencies related to separating emotional experience from factual recollection.",
      bands: [
        {
          min: 0,
          max: 35,
          label: "Less endorsed",
          text: "You report relatively few experiences related to separating emotional experience from factual recollection. This does not establish that the defense is absent or that other coping responses are preferable.",
        },
        {
          min: 36,
          max: 65,
          label: "Mixed endorsement",
          text: "You report some experiences related to separating emotional experience from factual recollection. Consider the situations in which these responses arise and whether they help you respond to the underlying difficulty.",
        },
        {
          min: 66,
          max: 100,
          label: "More endorsed",
          text: "You report frequent or strong endorsement of experiences related to separating emotional experience from factual recollection. Consider their protective function, context and possible costs; self-report cannot establish an unconscious defense.",
        },
      ],
    },
    {
      key: "devaluation",
      label: "Devaluation",
      blurb:
        "Self-reported tendencies related to minimizing another person's worth in response to distress.",
      bands: [
        {
          min: 0,
          max: 35,
          label: "Less endorsed",
          text: "You report relatively few experiences related to minimizing another person's worth in response to distress. This does not establish that the defense is absent or that other coping responses are preferable.",
        },
        {
          min: 36,
          max: 65,
          label: "Mixed endorsement",
          text: "You report some experiences related to minimizing another person's worth in response to distress. Consider the situations in which these responses arise and whether they help you respond to the underlying difficulty.",
        },
        {
          min: 66,
          max: 100,
          label: "More endorsed",
          text: "You report frequent or strong endorsement of experiences related to minimizing another person's worth in response to distress. Consider their protective function, context and possible costs; self-report cannot establish an unconscious defense.",
        },
      ],
    },
    {
      key: "autistic_fantasy",
      label: "Absorptive Fantasy",
      blurb:
        "Self-reported tendencies related to retreating into imagined experiences instead of engaging with difficulties.",
      bands: [
        {
          min: 0,
          max: 35,
          label: "Less endorsed",
          text: "You report relatively few experiences related to retreating into imagined experiences instead of engaging with difficulties. This does not establish that the defense is absent or that other coping responses are preferable.",
        },
        {
          min: 36,
          max: 65,
          label: "Mixed endorsement",
          text: "You report some experiences related to retreating into imagined experiences instead of engaging with difficulties. Consider the situations in which these responses arise and whether they help you respond to the underlying difficulty.",
        },
        {
          min: 66,
          max: 100,
          label: "More endorsed",
          text: "You report frequent or strong endorsement of experiences related to retreating into imagined experiences instead of engaging with difficulties. Consider their protective function, context and possible costs; self-report cannot establish an unconscious defense.",
        },
      ],
    },
    {
      key: "denial",
      label: "Denial",
      blurb: "Self-reported tendencies related to minimizing or rejecting distressing realities.",
      bands: [
        {
          min: 0,
          max: 35,
          label: "Less endorsed",
          text: "You report relatively few experiences related to minimizing or rejecting distressing realities. This does not establish that the defense is absent or that other coping responses are preferable.",
        },
        {
          min: 36,
          max: 65,
          label: "Mixed endorsement",
          text: "You report some experiences related to minimizing or rejecting distressing realities. Consider the situations in which these responses arise and whether they help you respond to the underlying difficulty.",
        },
        {
          min: 66,
          max: 100,
          label: "More endorsed",
          text: "You report frequent or strong endorsement of experiences related to minimizing or rejecting distressing realities. Consider their protective function, context and possible costs; self-report cannot establish an unconscious defense.",
        },
      ],
    },
    {
      key: "displacement",
      label: "Displacement",
      blurb: "Self-reported tendencies related to redirecting feelings toward a different target.",
      bands: [
        {
          min: 0,
          max: 35,
          label: "Less endorsed",
          text: "You report relatively few experiences related to redirecting feelings toward a different target. This does not establish that the defense is absent or that other coping responses are preferable.",
        },
        {
          min: 36,
          max: 65,
          label: "Mixed endorsement",
          text: "You report some experiences related to redirecting feelings toward a different target. Consider the situations in which these responses arise and whether they help you respond to the underlying difficulty.",
        },
        {
          min: 66,
          max: 100,
          label: "More endorsed",
          text: "You report frequent or strong endorsement of experiences related to redirecting feelings toward a different target. Consider their protective function, context and possible costs; self-report cannot establish an unconscious defense.",
        },
      ],
    },
    {
      key: "dissociation",
      label: "Dissociation-like Detachment",
      blurb: "Self-reported tendencies related to experiencing disconnection during distress.",
      bands: [
        {
          min: 0,
          max: 35,
          label: "Less endorsed",
          text: "You report relatively few experiences related to experiencing disconnection during distress. This does not establish that the defense is absent or that other coping responses are preferable.",
        },
        {
          min: 36,
          max: 65,
          label: "Mixed endorsement",
          text: "You report some experiences related to experiencing disconnection during distress. Consider the situations in which these responses arise and whether they help you respond to the underlying difficulty.",
        },
        {
          min: 66,
          max: 100,
          label: "More endorsed",
          text: "You report frequent or strong endorsement of experiences related to experiencing disconnection during distress. Consider their protective function, context and possible costs; self-report cannot establish an unconscious defense.",
        },
      ],
    },
    {
      key: "splitting",
      label: "Splitting",
      blurb:
        "Self-reported tendencies related to difficulty holding conflicting qualities in an integrated view.",
      bands: [
        {
          min: 0,
          max: 35,
          label: "Less endorsed",
          text: "You report relatively few experiences related to difficulty holding conflicting qualities in an integrated view. This does not establish that the defense is absent or that other coping responses are preferable.",
        },
        {
          min: 36,
          max: 65,
          label: "Mixed endorsement",
          text: "You report some experiences related to difficulty holding conflicting qualities in an integrated view. Consider the situations in which these responses arise and whether they help you respond to the underlying difficulty.",
        },
        {
          min: 66,
          max: 100,
          label: "More endorsed",
          text: "You report frequent or strong endorsement of experiences related to difficulty holding conflicting qualities in an integrated view. Consider their protective function, context and possible costs; self-report cannot establish an unconscious defense.",
        },
      ],
    },
    {
      key: "rationalization",
      label: "Rationalization",
      blurb:
        "Self-reported tendencies related to using plausible explanations to avoid uncomfortable motives.",
      bands: [
        {
          min: 0,
          max: 35,
          label: "Less endorsed",
          text: "You report relatively few experiences related to using plausible explanations to avoid uncomfortable motives. This does not establish that the defense is absent or that other coping responses are preferable.",
        },
        {
          min: 36,
          max: 65,
          label: "Mixed endorsement",
          text: "You report some experiences related to using plausible explanations to avoid uncomfortable motives. Consider the situations in which these responses arise and whether they help you respond to the underlying difficulty.",
        },
        {
          min: 66,
          max: 100,
          label: "More endorsed",
          text: "You report frequent or strong endorsement of experiences related to using plausible explanations to avoid uncomfortable motives. Consider their protective function, context and possible costs; self-report cannot establish an unconscious defense.",
        },
      ],
    },
    {
      key: "somatization",
      label: "Somatic Expression",
      blurb:
        "Self-reported tendencies related to noticing bodily discomfort alongside emotional strain.",
      bands: [
        {
          min: 0,
          max: 35,
          label: "Less endorsed",
          text: "You report relatively few experiences related to noticing bodily discomfort alongside emotional strain. This does not establish that the defense is absent or that other coping responses are preferable.",
        },
        {
          min: 36,
          max: 65,
          label: "Mixed endorsement",
          text: "You report some experiences related to noticing bodily discomfort alongside emotional strain. Consider the situations in which these responses arise and whether they help you respond to the underlying difficulty.",
        },
        {
          min: 66,
          max: 100,
          label: "More endorsed",
          text: "You report frequent or strong endorsement of experiences related to noticing bodily discomfort alongside emotional strain. Consider their protective function, context and possible costs; self-report cannot establish an unconscious defense.",
        },
      ],
    },
  ],
  scoreAnswers: (answers) => {
    const test = DEFENSE_MECHANISMS_TEST;
    const scores = scoreDimensions(test.items, test.scale, answers);
    const groups = {
      mature: ["sublimation", "humor", "anticipation", "suppression"],
      neurotic: ["undoing", "pseudo_altruism", "idealization", "reaction_formation"],
      immature: [
        "projection",
        "passive_aggression",
        "acting_out",
        "isolation_affect",
        "devaluation",
        "autistic_fantasy",
        "denial",
        "displacement",
        "dissociation",
        "splitting",
        "rationalization",
        "somatization",
      ],
    } as const;
    for (const [group, keys] of Object.entries(groups)) {
      const values = keys
        .map((key) => scores[key])
        .filter((value): value is number => value !== undefined);
      if (values.length === keys.length)
        scores[group] = Math.round(values.reduce((a, b) => a + b, 0) / values.length);
    }
    return scores;
  },
  resultLabel: () => "Your Defense Pattern Profile",
  resultSummary: () =>
    "Explore individual patterns and their context rather than a single overall score. Endorsement does not prove unconscious motives, personality pathology or a fixed defense style. Different protective responses may coexist.",
  resultDetails: (scores) => [
    {
      label: "Mature style (traditional grouping)",
      text: `${typeof scores["mature"] === "number" ? `${scores["mature"]}/100` : "Not available"} descriptive mean across four patterns.`,
    },
    {
      label: "Neurotic style (traditional grouping)",
      text: `${typeof scores["neurotic"] === "number" ? `${scores["neurotic"]}/100` : "Not available"} descriptive mean across four patterns.`,
    },
    {
      label: "Immature style (traditional grouping)",
      text: `${typeof scores["immature"] === "number" ? `${scores["immature"]}/100` : "Not available"} descriptive mean across twelve patterns. These historical terms are not judgments of personal worth.`,
    },
  ],
  archetypeNote: () => ({
    slugs: [],
    text: "Consider protective responses alongside other self-reported experiences without inferring unconscious motives or diagnoses.",
  }),
  dossierPatch: (scores) => ({ assessmentResults: { "defense-mechanisms": scores } }),
};
