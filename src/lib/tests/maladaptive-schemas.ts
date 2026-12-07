import { scoreDimensions, type TestDef } from "./types";

export const MALADAPTIVE_SCHEMAS_TEST: TestDef = {
  slug: "maladaptive-schemas",
  name: "Maladaptive Schemas",
  category: "Schemas & Defense Patterns",
  tagline: "Explore recurring expectations about yourself, others and relationships.",
  metaDescription:
    "Explore 18 schema-related patterns across five traditional domains with a free, original 90-item educational reflection.",
  whatItMeasures:
    "Self-reported expectations related to the 18 early maladaptive schemas in Young's traditional five-domain model. Scores describe endorsement, not clinical schema identification.",
  background:
    "Informed by Jeffrey Young and colleagues' schema therapy framework. This questionnaire uses original items, is not the Young Schema Questionnaire, and has not been psychometrically validated. The five-domain grouping is a traditional theoretical organization, not a confirmed factor structure for this questionnaire.",
  citation:
    "Young, J. E., Klosko, J. S., & Weishaar, M. E. (2003). Schema Therapy: A Practitioner's Guide. Guilford Press.",
  minutes: "~15 minutes",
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
    "Educational self-reflection only. Not a validated psychological test, diagnostic screen, or substitute for professional assessment or treatment. Bands are descriptive, not norms or clinical cutoffs. Current adversity, discrimination, disability, culture and relationship safety may affect responses. Scores cannot establish childhood experiences or trauma.",
  items: [
    {
      id: "ms1",
      dimension: "abandonment",
      text: "When someone close becomes less responsive, I expect our relationship to deteriorate.",
    },
    {
      id: "ms2",
      dimension: "mistrust",
      text: "I anticipate hidden motives when someone offers me help.",
    },
    {
      id: "ms3",
      dimension: "deprivation",
      text: "I expect people to overlook my emotional needs even when I communicate them.",
    },
    {
      id: "ms4",
      dimension: "defectiveness",
      text: "I worry that being fully known would make me less worthy of affection.",
    },
    {
      id: "ms5",
      dimension: "isolation",
      text: "Even among welcoming people, I feel fundamentally separate from the group.",
    },
    {
      id: "ms6",
      dimension: "dependence",
      text: "I doubt my ability to handle familiar responsibilities without reassurance.",
    },
    {
      id: "ms7",
      dimension: "vulnerability",
      text: "Even in relatively safe circumstances, I expect a serious disaster to occur.",
    },
    {
      id: "ms8",
      dimension: "enmeshment",
      text: "I struggle to identify my own preferences when they differ from those of someone close.",
    },
    {
      id: "ms9",
      dimension: "failure",
      text: "I expect to perform poorly even in areas where I have relevant experience.",
    },
    {
      id: "ms10",
      dimension: "entitlement",
      text: "I expect others to make exceptions for me that I would not extend to them.",
    },
    {
      id: "ms11",
      dimension: "self_control",
      text: "I abandon manageable commitments when they become mildly frustrating.",
    },
    {
      id: "ms12",
      dimension: "subjugation",
      text: "I suppress my preferences because I expect disagreement to damage relationships.",
    },
    {
      id: "ms13",
      dimension: "self_sacrifice",
      text: "I neglect my own need for rest to meet requests that could reasonably wait.",
    },
    {
      id: "ms14",
      dimension: "approval",
      text: "My satisfaction with an achievement depends heavily on whether others notice it.",
    },
    {
      id: "ms15",
      dimension: "negativity",
      text: "When several outcomes are plausible, my attention settles on the unfavorable ones.",
    },
    {
      id: "ms16",
      dimension: "inhibition",
      text: "I hold back spontaneous affection because expressing it feels inappropriate.",
    },
    {
      id: "ms17",
      dimension: "standards",
      text: "I raise my expectations immediately after meeting a demanding goal.",
    },
    {
      id: "ms18",
      dimension: "punitiveness",
      text: "I believe ordinary mistakes deserve harsh consequences even when no harm was intended.",
    },
    {
      id: "ms19",
      dimension: "abandonment",
      text: "Even during stable relationships, I anticipate losing the connection.",
    },
    {
      id: "ms20",
      dimension: "mistrust",
      text: "I expect people to use personal information against me even when they have respected my privacy.",
    },
    {
      id: "ms21",
      dimension: "deprivation",
      text: "I anticipate having to manage painful feelings without meaningful support.",
    },
    {
      id: "ms22",
      dimension: "defectiveness",
      text: "I interpret personal shortcomings as evidence that something is fundamentally wrong with me.",
    },
    {
      id: "ms23",
      dimension: "isolation",
      text: "I expect my differences to prevent me from belonging.",
    },
    {
      id: "ms24",
      dimension: "dependence",
      text: "I assume others would make better everyday decisions for me.",
    },
    {
      id: "ms25",
      dimension: "vulnerability",
      text: "Minor signs of trouble make me anticipate consequences I could not manage.",
    },
    {
      id: "ms26",
      dimension: "enmeshment",
      text: "I feel uncertain about who I am outside an important relationship.",
    },
    {
      id: "ms27",
      dimension: "failure",
      text: "I interpret ordinary learning difficulties as evidence that I cannot succeed.",
    },
    {
      id: "ms28",
      dimension: "entitlement",
      text: "I feel that my preferences should take priority even when others have equally important needs.",
    },
    {
      id: "ms29",
      dimension: "self_control",
      text: "I find it difficult to postpone an immediate reward for a goal I value.",
    },
    {
      id: "ms30",
      dimension: "subjugation",
      text: "I agree to requests I would rather decline because I fear the other person's reaction.",
    },
    {
      id: "ms31",
      dimension: "self_sacrifice",
      text: "I feel guilty attending to my needs when someone else wants my help.",
    },
    {
      id: "ms32",
      dimension: "approval",
      text: "I choose activities partly because they might improve how others regard me.",
    },
    {
      id: "ms33",
      dimension: "negativity",
      text: "Positive developments make me search for what might go wrong next.",
    },
    {
      id: "ms34",
      dimension: "inhibition",
      text: "I suppress visible excitement even in settings where it would be welcome.",
    },
    {
      id: "ms35",
      dimension: "standards",
      text: "I struggle to rest when there is any room for improvement.",
    },
    {
      id: "ms36",
      dimension: "punitiveness",
      text: "I struggle to respond with understanding when someone makes a correctable error.",
    },
    {
      id: "ms37",
      dimension: "abandonment",
      text: "Changes in someone's availability make me question whether they will remain in my life.",
    },
    {
      id: "ms38",
      dimension: "mistrust",
      text: "I find it difficult to believe that kindness is offered without an ulterior motive.",
    },
    {
      id: "ms39",
      dimension: "deprivation",
      text: "I doubt that others will take the time to understand my inner experience.",
    },
    {
      id: "ms40",
      dimension: "defectiveness",
      text: "I conceal ordinary imperfections because I fear they reveal an unacceptable self.",
    },
    {
      id: "ms41",
      dimension: "isolation",
      text: "I struggle to imagine finding a community where I feel genuinely included.",
    },
    {
      id: "ms42",
      dimension: "dependence",
      text: "I hesitate to manage ordinary tasks alone even when I have the necessary skills.",
    },
    {
      id: "ms43",
      dimension: "vulnerability",
      text: "I struggle to feel secure after taking reasonable precautions.",
    },
    {
      id: "ms44",
      dimension: "enmeshment",
      text: "I find it difficult to make personal choices without considering them a shared decision.",
    },
    {
      id: "ms45",
      dimension: "failure",
      text: "I assume comparable peers are inherently more capable than I am.",
    },
    {
      id: "ms46",
      dimension: "entitlement",
      text: "I resent ordinary limits when they interfere with what I want.",
    },
    {
      id: "ms47",
      dimension: "self_control",
      text: "I repeatedly choose short-term relief despite foreseeable costs I want to avoid.",
    },
    {
      id: "ms48",
      dimension: "subjugation",
      text: "I let others decide matters important to me to avoid anticipated conflict.",
    },
    {
      id: "ms49",
      dimension: "self_sacrifice",
      text: "I take responsibility for others' comfort even when it repeatedly exhausts me.",
    },
    {
      id: "ms50",
      dimension: "approval",
      text: "I struggle to value a personal accomplishment that receives no recognition.",
    },
    {
      id: "ms51",
      dimension: "negativity",
      text: "I find it difficult to give favorable evidence the same weight as unfavorable evidence.",
    },
    {
      id: "ms52",
      dimension: "inhibition",
      text: "I feel uncomfortable showing ordinary sadness to people I trust.",
    },
    {
      id: "ms53",
      dimension: "standards",
      text: "I treat minor imperfections as unacceptable even when the outcome is adequate.",
    },
    {
      id: "ms54",
      dimension: "punitiveness",
      text: "I feel that I should suffer for personal mistakes even after making amends.",
    },
    {
      id: "ms55",
      dimension: "abandonment",
      text: "I find it difficult to trust that important relationships will endure ordinary setbacks.",
    },
    {
      id: "ms56",
      dimension: "mistrust",
      text: "I remain guarded around people who have consistently treated me fairly.",
    },
    {
      id: "ms57",
      dimension: "deprivation",
      text: "I expect comfort to be unavailable when I need it most.",
    },
    {
      id: "ms58",
      dimension: "defectiveness",
      text: "I struggle to believe that someone could value me while knowing my weaknesses.",
    },
    {
      id: "ms59",
      dimension: "isolation",
      text: "I feel like an outsider even when others invite me to participate.",
    },
    {
      id: "ms60",
      dimension: "dependence",
      text: "I feel unable to trust my judgment on manageable practical problems.",
    },
    {
      id: "ms61",
      dimension: "vulnerability",
      text: "I expect ordinary uncertainties to develop into major emergencies.",
    },
    {
      id: "ms62",
      dimension: "enmeshment",
      text: "Developing interests independently of someone close feels like a threat to our connection.",
    },
    {
      id: "ms63",
      dimension: "failure",
      text: "Past successes do little to change my expectation of future failure.",
    },
    {
      id: "ms64",
      dimension: "entitlement",
      text: "I expect special consideration without necessarily offering comparable consideration in return.",
    },
    {
      id: "ms65",
      dimension: "self_control",
      text: "I struggle to tolerate ordinary inconvenience when following through on my own plans.",
    },
    {
      id: "ms66",
      dimension: "subjugation",
      text: "I conceal reasonable objections even when expressing them would be safe.",
    },
    {
      id: "ms67",
      dimension: "self_sacrifice",
      text: "I find it difficult to accept care without immediately trying to repay it.",
    },
    {
      id: "ms68",
      dimension: "approval",
      text: "I change how I present myself to gain approval even when it conflicts with my preferences.",
    },
    {
      id: "ms69",
      dimension: "negativity",
      text: "I expect promising situations to deteriorate even without clear warning signs.",
    },
    {
      id: "ms70",
      dimension: "inhibition",
      text: "I monitor my emotional expression to avoid appearing insufficiently controlled.",
    },
    {
      id: "ms71",
      dimension: "standards",
      text: "I maintain demanding standards despite recognizing their cost to my well-being.",
    },
    {
      id: "ms72",
      dimension: "punitiveness",
      text: "I find it difficult to consider circumstances that might explain someone's failure.",
    },
    {
      id: "ms73",
      dimension: "abandonment",
      text: "I prepare emotionally for people to leave even when they have made no indication of doing so.",
    },
    {
      id: "ms74",
      dimension: "mistrust",
      text: "I anticipate being taken advantage of when I allow myself to rely on someone.",
    },
    {
      id: "ms75",
      dimension: "deprivation",
      text: "I rarely anticipate receiving the kind of emotional care I would find meaningful.",
    },
    {
      id: "ms76",
      dimension: "defectiveness",
      text: "Even when I receive acceptance, I suspect I do not truly deserve it.",
    },
    {
      id: "ms77",
      dimension: "isolation",
      text: "I assume that other people share a sense of belonging that is unavailable to me.",
    },
    {
      id: "ms78",
      dimension: "dependence",
      text: "I expect to need someone else to guide me through routine decisions.",
    },
    {
      id: "ms79",
      dimension: "vulnerability",
      text: "Reassuring evidence rarely reduces my expectation that something catastrophic will happen.",
    },
    {
      id: "ms80",
      dimension: "enmeshment",
      text: "I have trouble distinguishing my own priorities from those of people I am attached to.",
    },
    {
      id: "ms81",
      dimension: "failure",
      text: "I approach achievable goals expecting to fall short.",
    },
    {
      id: "ms82",
      dimension: "entitlement",
      text: "I find it difficult to accept a fair restriction when it prevents me from getting my preferred outcome.",
    },
    {
      id: "ms83",
      dimension: "self_control",
      text: "I give up on tasks I am capable of completing when they stop being enjoyable.",
    },
    {
      id: "ms84",
      dimension: "subjugation",
      text: "I feel that asserting my needs risks losing someone's acceptance.",
    },
    {
      id: "ms85",
      dimension: "self_sacrifice",
      text: "I routinely set aside important personal needs to prevent others from experiencing manageable discomfort.",
    },
    {
      id: "ms86",
      dimension: "approval",
      text: "My sense of worth rises and falls with the recognition I receive.",
    },
    {
      id: "ms87",
      dimension: "negativity",
      text: "I spend more time anticipating setbacks than considering realistic opportunities.",
    },
    {
      id: "ms88",
      dimension: "inhibition",
      text: "I restrain feelings I would like to communicate because emotional expression seems unacceptable.",
    },
    {
      id: "ms89",
      dimension: "standards",
      text: "I find it difficult to consider a task finished unless it meets an unusually exacting standard.",
    },
    {
      id: "ms90",
      dimension: "punitiveness",
      text: "I regard forgiveness as inappropriate when a person has fallen short of expectations.",
    },
  ],
  dimensions: [
    {
      key: "abandonment",
      label: "Abandonment / Instability",
      blurb:
        "Self-reported expectations related to expecting important relationships to become unavailable or unstable.",
      bands: [
        {
          min: 0,
          max: 35,
          label: "Less endorsed",
          text: "You report relatively little endorsement of expecting important relationships to become unavailable or unstable. This does not establish that the pattern is absent; expectations can vary across contexts.",
        },
        {
          min: 36,
          max: 65,
          label: "Mixed endorsement",
          text: "You report some experiences involving expecting important relationships to become unavailable or unstable. Notice when this expectation arises, what evidence supports it, and whether alternative interpretations fit the situation.",
        },
        {
          min: 66,
          max: 100,
          label: "More endorsed",
          text: "You report stronger endorsement of expecting important relationships to become unavailable or unstable. Consider how this expectation affects your choices and relationships, while distinguishing realistic responses to current circumstances from generalized expectations. This score does not establish a clinical schema or its origin.",
        },
      ],
    },
    {
      key: "mistrust",
      label: "Mistrust / Abuse",
      blurb:
        "Self-reported expectations related to expecting exploitation, deception or mistreatment.",
      bands: [
        {
          min: 0,
          max: 35,
          label: "Less endorsed",
          text: "You report relatively little endorsement of expecting exploitation, deception or mistreatment. This does not establish that the pattern is absent; expectations can vary across contexts.",
        },
        {
          min: 36,
          max: 65,
          label: "Mixed endorsement",
          text: "You report some experiences involving expecting exploitation, deception or mistreatment. Notice when this expectation arises, what evidence supports it, and whether alternative interpretations fit the situation.",
        },
        {
          min: 66,
          max: 100,
          label: "More endorsed",
          text: "You report stronger endorsement of expecting exploitation, deception or mistreatment. Consider how this expectation affects your choices and relationships, while distinguishing realistic responses to current circumstances from generalized expectations. This score does not establish a clinical schema or its origin.",
        },
      ],
    },
    {
      key: "deprivation",
      label: "Emotional Deprivation",
      blurb: "Self-reported expectations related to expecting emotional needs to remain unmet.",
      bands: [
        {
          min: 0,
          max: 35,
          label: "Less endorsed",
          text: "You report relatively little endorsement of expecting emotional needs to remain unmet. This does not establish that the pattern is absent; expectations can vary across contexts.",
        },
        {
          min: 36,
          max: 65,
          label: "Mixed endorsement",
          text: "You report some experiences involving expecting emotional needs to remain unmet. Notice when this expectation arises, what evidence supports it, and whether alternative interpretations fit the situation.",
        },
        {
          min: 66,
          max: 100,
          label: "More endorsed",
          text: "You report stronger endorsement of expecting emotional needs to remain unmet. Consider how this expectation affects your choices and relationships, while distinguishing realistic responses to current circumstances from generalized expectations. This score does not establish a clinical schema or its origin.",
        },
      ],
    },
    {
      key: "defectiveness",
      label: "Defectiveness / Shame",
      blurb: "Self-reported expectations related to viewing oneself as fundamentally unacceptable.",
      bands: [
        {
          min: 0,
          max: 35,
          label: "Less endorsed",
          text: "You report relatively little endorsement of viewing oneself as fundamentally unacceptable. This does not establish that the pattern is absent; expectations can vary across contexts.",
        },
        {
          min: 36,
          max: 65,
          label: "Mixed endorsement",
          text: "You report some experiences involving viewing oneself as fundamentally unacceptable. Notice when this expectation arises, what evidence supports it, and whether alternative interpretations fit the situation.",
        },
        {
          min: 66,
          max: 100,
          label: "More endorsed",
          text: "You report stronger endorsement of viewing oneself as fundamentally unacceptable. Consider how this expectation affects your choices and relationships, while distinguishing realistic responses to current circumstances from generalized expectations. This score does not establish a clinical schema or its origin.",
        },
      ],
    },
    {
      key: "isolation",
      label: "Social Isolation / Alienation",
      blurb: "Self-reported expectations related to expecting not to belong.",
      bands: [
        {
          min: 0,
          max: 35,
          label: "Less endorsed",
          text: "You report relatively little endorsement of expecting not to belong. This does not establish that the pattern is absent; expectations can vary across contexts.",
        },
        {
          min: 36,
          max: 65,
          label: "Mixed endorsement",
          text: "You report some experiences involving expecting not to belong. Notice when this expectation arises, what evidence supports it, and whether alternative interpretations fit the situation.",
        },
        {
          min: 66,
          max: 100,
          label: "More endorsed",
          text: "You report stronger endorsement of expecting not to belong. Consider how this expectation affects your choices and relationships, while distinguishing realistic responses to current circumstances from generalized expectations. This score does not establish a clinical schema or its origin.",
        },
      ],
    },
    {
      key: "dependence",
      label: "Dependence / Incompetence",
      blurb:
        "Self-reported expectations related to doubting one's ability to manage everyday responsibilities independently.",
      bands: [
        {
          min: 0,
          max: 35,
          label: "Less endorsed",
          text: "You report relatively little endorsement of doubting one's ability to manage everyday responsibilities independently. This does not establish that the pattern is absent; expectations can vary across contexts.",
        },
        {
          min: 36,
          max: 65,
          label: "Mixed endorsement",
          text: "You report some experiences involving doubting one's ability to manage everyday responsibilities independently. Notice when this expectation arises, what evidence supports it, and whether alternative interpretations fit the situation.",
        },
        {
          min: 66,
          max: 100,
          label: "More endorsed",
          text: "You report stronger endorsement of doubting one's ability to manage everyday responsibilities independently. Consider how this expectation affects your choices and relationships, while distinguishing realistic responses to current circumstances from generalized expectations. This score does not establish a clinical schema or its origin.",
        },
      ],
    },
    {
      key: "vulnerability",
      label: "Vulnerability to Harm or Illness",
      blurb:
        "Self-reported expectations related to anticipating catastrophe beyond the available evidence.",
      bands: [
        {
          min: 0,
          max: 35,
          label: "Less endorsed",
          text: "You report relatively little endorsement of anticipating catastrophe beyond the available evidence. This does not establish that the pattern is absent; expectations can vary across contexts.",
        },
        {
          min: 36,
          max: 65,
          label: "Mixed endorsement",
          text: "You report some experiences involving anticipating catastrophe beyond the available evidence. Notice when this expectation arises, what evidence supports it, and whether alternative interpretations fit the situation.",
        },
        {
          min: 66,
          max: 100,
          label: "More endorsed",
          text: "You report stronger endorsement of anticipating catastrophe beyond the available evidence. Consider how this expectation affects your choices and relationships, while distinguishing realistic responses to current circumstances from generalized expectations. This score does not establish a clinical schema or its origin.",
        },
      ],
    },
    {
      key: "enmeshment",
      label: "Enmeshment / Undeveloped Self",
      blurb:
        "Self-reported expectations related to difficulty maintaining a distinct identity within close relationships.",
      bands: [
        {
          min: 0,
          max: 35,
          label: "Less endorsed",
          text: "You report relatively little endorsement of difficulty maintaining a distinct identity within close relationships. This does not establish that the pattern is absent; expectations can vary across contexts.",
        },
        {
          min: 36,
          max: 65,
          label: "Mixed endorsement",
          text: "You report some experiences involving difficulty maintaining a distinct identity within close relationships. Notice when this expectation arises, what evidence supports it, and whether alternative interpretations fit the situation.",
        },
        {
          min: 66,
          max: 100,
          label: "More endorsed",
          text: "You report stronger endorsement of difficulty maintaining a distinct identity within close relationships. Consider how this expectation affects your choices and relationships, while distinguishing realistic responses to current circumstances from generalized expectations. This score does not establish a clinical schema or its origin.",
        },
      ],
    },
    {
      key: "failure",
      label: "Failure",
      blurb: "Self-reported expectations related to expecting inadequacy in achievement.",
      bands: [
        {
          min: 0,
          max: 35,
          label: "Less endorsed",
          text: "You report relatively little endorsement of expecting inadequacy in achievement. This does not establish that the pattern is absent; expectations can vary across contexts.",
        },
        {
          min: 36,
          max: 65,
          label: "Mixed endorsement",
          text: "You report some experiences involving expecting inadequacy in achievement. Notice when this expectation arises, what evidence supports it, and whether alternative interpretations fit the situation.",
        },
        {
          min: 66,
          max: 100,
          label: "More endorsed",
          text: "You report stronger endorsement of expecting inadequacy in achievement. Consider how this expectation affects your choices and relationships, while distinguishing realistic responses to current circumstances from generalized expectations. This score does not establish a clinical schema or its origin.",
        },
      ],
    },
    {
      key: "entitlement",
      label: "Entitlement / Grandiosity",
      blurb: "Self-reported expectations related to expecting exceptions to reciprocal limits.",
      bands: [
        {
          min: 0,
          max: 35,
          label: "Less endorsed",
          text: "You report relatively little endorsement of expecting exceptions to reciprocal limits. This does not establish that the pattern is absent; expectations can vary across contexts.",
        },
        {
          min: 36,
          max: 65,
          label: "Mixed endorsement",
          text: "You report some experiences involving expecting exceptions to reciprocal limits. Notice when this expectation arises, what evidence supports it, and whether alternative interpretations fit the situation.",
        },
        {
          min: 66,
          max: 100,
          label: "More endorsed",
          text: "You report stronger endorsement of expecting exceptions to reciprocal limits. Consider how this expectation affects your choices and relationships, while distinguishing realistic responses to current circumstances from generalized expectations. This score does not establish a clinical schema or its origin.",
        },
      ],
    },
    {
      key: "self_control",
      label: "Insufficient Self-Control / Self-Discipline",
      blurb:
        "Self-reported expectations related to difficulty tolerating manageable frustration in pursuit of chosen goals.",
      bands: [
        {
          min: 0,
          max: 35,
          label: "Less endorsed",
          text: "You report relatively little endorsement of difficulty tolerating manageable frustration in pursuit of chosen goals. This does not establish that the pattern is absent; expectations can vary across contexts.",
        },
        {
          min: 36,
          max: 65,
          label: "Mixed endorsement",
          text: "You report some experiences involving difficulty tolerating manageable frustration in pursuit of chosen goals. Notice when this expectation arises, what evidence supports it, and whether alternative interpretations fit the situation.",
        },
        {
          min: 66,
          max: 100,
          label: "More endorsed",
          text: "You report stronger endorsement of difficulty tolerating manageable frustration in pursuit of chosen goals. Consider how this expectation affects your choices and relationships, while distinguishing realistic responses to current circumstances from generalized expectations. This score does not establish a clinical schema or its origin.",
        },
      ],
    },
    {
      key: "subjugation",
      label: "Subjugation",
      blurb:
        "Self-reported expectations related to surrendering preferences to avoid feared interpersonal consequences.",
      bands: [
        {
          min: 0,
          max: 35,
          label: "Less endorsed",
          text: "You report relatively little endorsement of surrendering preferences to avoid feared interpersonal consequences. This does not establish that the pattern is absent; expectations can vary across contexts.",
        },
        {
          min: 36,
          max: 65,
          label: "Mixed endorsement",
          text: "You report some experiences involving surrendering preferences to avoid feared interpersonal consequences. Notice when this expectation arises, what evidence supports it, and whether alternative interpretations fit the situation.",
        },
        {
          min: 66,
          max: 100,
          label: "More endorsed",
          text: "You report stronger endorsement of surrendering preferences to avoid feared interpersonal consequences. Consider how this expectation affects your choices and relationships, while distinguishing realistic responses to current circumstances from generalized expectations. This score does not establish a clinical schema or its origin.",
        },
      ],
    },
    {
      key: "self_sacrifice",
      label: "Self-Sacrifice",
      blurb:
        "Self-reported expectations related to prioritizing others at persistent personal cost.",
      bands: [
        {
          min: 0,
          max: 35,
          label: "Less endorsed",
          text: "You report relatively little endorsement of prioritizing others at persistent personal cost. This does not establish that the pattern is absent; expectations can vary across contexts.",
        },
        {
          min: 36,
          max: 65,
          label: "Mixed endorsement",
          text: "You report some experiences involving prioritizing others at persistent personal cost. Notice when this expectation arises, what evidence supports it, and whether alternative interpretations fit the situation.",
        },
        {
          min: 66,
          max: 100,
          label: "More endorsed",
          text: "You report stronger endorsement of prioritizing others at persistent personal cost. Consider how this expectation affects your choices and relationships, while distinguishing realistic responses to current circumstances from generalized expectations. This score does not establish a clinical schema or its origin.",
        },
      ],
    },
    {
      key: "approval",
      label: "Approval-Seeking / Recognition-Seeking",
      blurb:
        "Self-reported expectations related to depending on external recognition for self-worth.",
      bands: [
        {
          min: 0,
          max: 35,
          label: "Less endorsed",
          text: "You report relatively little endorsement of depending on external recognition for self-worth. This does not establish that the pattern is absent; expectations can vary across contexts.",
        },
        {
          min: 36,
          max: 65,
          label: "Mixed endorsement",
          text: "You report some experiences involving depending on external recognition for self-worth. Notice when this expectation arises, what evidence supports it, and whether alternative interpretations fit the situation.",
        },
        {
          min: 66,
          max: 100,
          label: "More endorsed",
          text: "You report stronger endorsement of depending on external recognition for self-worth. Consider how this expectation affects your choices and relationships, while distinguishing realistic responses to current circumstances from generalized expectations. This score does not establish a clinical schema or its origin.",
        },
      ],
    },
    {
      key: "negativity",
      label: "Negativity / Pessimism",
      blurb:
        "Self-reported expectations related to habitually emphasizing possible negative outcomes.",
      bands: [
        {
          min: 0,
          max: 35,
          label: "Less endorsed",
          text: "You report relatively little endorsement of habitually emphasizing possible negative outcomes. This does not establish that the pattern is absent; expectations can vary across contexts.",
        },
        {
          min: 36,
          max: 65,
          label: "Mixed endorsement",
          text: "You report some experiences involving habitually emphasizing possible negative outcomes. Notice when this expectation arises, what evidence supports it, and whether alternative interpretations fit the situation.",
        },
        {
          min: 66,
          max: 100,
          label: "More endorsed",
          text: "You report stronger endorsement of habitually emphasizing possible negative outcomes. Consider how this expectation affects your choices and relationships, while distinguishing realistic responses to current circumstances from generalized expectations. This score does not establish a clinical schema or its origin.",
        },
      ],
    },
    {
      key: "inhibition",
      label: "Emotional Inhibition",
      blurb:
        "Self-reported expectations related to restricting emotional expression because it feels unacceptable.",
      bands: [
        {
          min: 0,
          max: 35,
          label: "Less endorsed",
          text: "You report relatively little endorsement of restricting emotional expression because it feels unacceptable. This does not establish that the pattern is absent; expectations can vary across contexts.",
        },
        {
          min: 36,
          max: 65,
          label: "Mixed endorsement",
          text: "You report some experiences involving restricting emotional expression because it feels unacceptable. Notice when this expectation arises, what evidence supports it, and whether alternative interpretations fit the situation.",
        },
        {
          min: 66,
          max: 100,
          label: "More endorsed",
          text: "You report stronger endorsement of restricting emotional expression because it feels unacceptable. Consider how this expectation affects your choices and relationships, while distinguishing realistic responses to current circumstances from generalized expectations. This score does not establish a clinical schema or its origin.",
        },
      ],
    },
    {
      key: "standards",
      label: "Unrelenting Standards / Hypercriticalness",
      blurb:
        "Self-reported expectations related to maintaining rigid expectations at personal cost.",
      bands: [
        {
          min: 0,
          max: 35,
          label: "Less endorsed",
          text: "You report relatively little endorsement of maintaining rigid expectations at personal cost. This does not establish that the pattern is absent; expectations can vary across contexts.",
        },
        {
          min: 36,
          max: 65,
          label: "Mixed endorsement",
          text: "You report some experiences involving maintaining rigid expectations at personal cost. Notice when this expectation arises, what evidence supports it, and whether alternative interpretations fit the situation.",
        },
        {
          min: 66,
          max: 100,
          label: "More endorsed",
          text: "You report stronger endorsement of maintaining rigid expectations at personal cost. Consider how this expectation affects your choices and relationships, while distinguishing realistic responses to current circumstances from generalized expectations. This score does not establish a clinical schema or its origin.",
        },
      ],
    },
    {
      key: "punitiveness",
      label: "Punitiveness",
      blurb: "Self-reported expectations related to expecting harsh consequences for mistakes.",
      bands: [
        {
          min: 0,
          max: 35,
          label: "Less endorsed",
          text: "You report relatively little endorsement of expecting harsh consequences for mistakes. This does not establish that the pattern is absent; expectations can vary across contexts.",
        },
        {
          min: 36,
          max: 65,
          label: "Mixed endorsement",
          text: "You report some experiences involving expecting harsh consequences for mistakes. Notice when this expectation arises, what evidence supports it, and whether alternative interpretations fit the situation.",
        },
        {
          min: 66,
          max: 100,
          label: "More endorsed",
          text: "You report stronger endorsement of expecting harsh consequences for mistakes. Consider how this expectation affects your choices and relationships, while distinguishing realistic responses to current circumstances from generalized expectations. This score does not establish a clinical schema or its origin.",
        },
      ],
    },
  ],
  scoreAnswers: (answers) => {
    const test = MALADAPTIVE_SCHEMAS_TEST;
    const scores = scoreDimensions(test.items, test.scale, answers);
    const groups = {
      disconnection: ["abandonment", "mistrust", "deprivation", "defectiveness", "isolation"],
      autonomy: ["dependence", "vulnerability", "enmeshment", "failure"],
      limits: ["entitlement", "self_control"],
      other: ["subjugation", "self_sacrifice", "approval"],
      vigilance: ["negativity", "inhibition", "standards", "punitiveness"],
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
  resultLabel: () => "Your Schema Pattern Profile",
  resultSummary: () =>
    "Explore the individual expectations and five descriptive domain means rather than a single overall score. Strong endorsement does not establish a diagnosis, childhood origin or fixed personality structure.",
  resultDetails: (scores) => [
    {
      label: "Disconnection & Rejection",
      text: `${typeof scores["disconnection"] === "number" ? `${scores["disconnection"]}/100` : "Not available"} descriptive mean across five patterns.`,
    },
    {
      label: "Impaired Autonomy & Performance",
      text: `${typeof scores["autonomy"] === "number" ? `${scores["autonomy"]}/100` : "Not available"} descriptive mean across four patterns.`,
    },
    {
      label: "Impaired Limits",
      text: `${typeof scores["limits"] === "number" ? `${scores["limits"]}/100` : "Not available"} descriptive mean across two patterns.`,
    },
    {
      label: "Other-Directedness",
      text: `${typeof scores["other"] === "number" ? `${scores["other"]}/100` : "Not available"} descriptive mean across three patterns.`,
    },
    {
      label: "Overvigilance & Inhibition",
      text: `${typeof scores["vigilance"] === "number" ? `${scores["vigilance"]}/100` : "Not available"} descriptive mean across four patterns.`,
    },
  ],
  archetypeNote: () => ({
    slugs: [],
    text: "Consider recurring expectations alongside other self-reported patterns without inferring their causes or treating them as fixed identities.",
  }),
  articleSlug: "schema-therapy",
  dossierPatch: (scores) => ({ assessmentResults: { "maladaptive-schemas": scores } }),
};
