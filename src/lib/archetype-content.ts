export type ArchetypeSection = {
  id: string;
  heading: string;
  paragraphs: string[];
};

export type ArchetypeFAQ = {
  question: string;
  answer: string;
};

export type ArchetypeContent = {
  metaDescription: string;
  subtitle: string;
  centralTension: string;
  coreMotivation: string;
  coreFear: string;
  sections: ArchetypeSection[];
  reflectionQuestions: string[];
  faqs: ArchetypeFAQ[];
  relatedArchetypes: string[];
  relatedAssessments: string[];
};

export const ARCHETYPE_CONTENT: Record<string, ArchetypeContent> = {
  "the-firestarter": {
    metaDescription:
      "Explore the Firestarter archetype: enthusiasm, novelty, creative momentum, emotional avoidance, relationship patterns and psychological growth.",
    subtitle: "The psychology of possibility, momentum and emotional presence",
    centralTension:
      "Remaining open to new possibilities without using movement to escape unresolved experience.",
    coreMotivation:
      "To experience vitality, freedom and possibility through exploration and meaningful activity.",
    coreFear:
      "Feeling trapped in emotional discomfort, restriction or circumstances without apparent possibilities.",
    sections: [
      {
        id: "psychological-architecture",
        heading: "The psychological architecture of the Firestarter",
        paragraphs: [
          "The Firestarter approaches life through an orientation toward possibility. New experiences, emerging ideas and opportunities for change can generate considerable enthusiasm. Where others encounter an obstacle, the Firestarter may immediately begin imagining alternative directions.",
          "This orientation can contribute to creativity, adaptability and an ability to restore energy to situations that have become stagnant. The Firestarter may be particularly effective at helping others imagine possibilities they had previously dismissed.",
          "The central tension emerges when movement becomes necessary for maintaining emotional equilibrium. Exploration can gradually become a protective strategy through which uncomfortable experiences are interrupted before they can be understood. The distinction between moving toward something meaningful and moving away from something painful becomes especially important.",
        ],
      },
      {
        id: "cognitive-style",
        heading: "Associative thinking and the attraction of novelty",
        paragraphs: [
          "Firestarters may naturally connect ideas across apparently unrelated subjects. One observation can generate several possible interpretations, each suggesting additional opportunities for exploration. This associative style can support imaginative problem-solving and spontaneous creativity.",
          "The challenge is that generating possibilities and evaluating them require different forms of attention. An exciting new direction may become more psychologically rewarding than the slower work of developing an existing idea.",
          "Flexible exploration involves recognizing that commitment does not necessarily eliminate freedom. Developing an idea beyond its initial excitement can reveal possibilities that would otherwise remain inaccessible. Sustained attention can become another form of discovery rather than its opposite.",
        ],
      },
      {
        id: "emotional-landscape",
        heading: "Enthusiasm and the difficulty of stillness",
        paragraphs: [
          "The Firestarter may experience positive anticipation as a particularly accessible emotional resource. Imagining an enjoyable future, beginning a project or introducing novelty into daily life can restore energy during difficult periods.",
          "However, enthusiasm does not automatically resolve the experiences that preceded it. Disappointment, grief, loneliness and uncertainty may remain psychologically significant even when attention has shifted toward something more rewarding.",
          "Emotional integration involves allowing pleasant and unpleasant experiences to coexist. Someone can remain optimistic while acknowledging disappointment, or continue pursuing meaningful activities without requiring those activities to eliminate emotional discomfort.",
        ],
      },
      {
        id: "protective-patterns",
        heading: "Activity as a protective strategy",
        paragraphs: [
          "Activity can be an adaptive response to difficult circumstances. Meaningful engagement, social connection and creative work may provide perspective, practical support and opportunities for recovery.",
          "The same strategy becomes restrictive when activity is used primarily to prevent awareness of uncomfortable feelings. Repeatedly introducing new projects or distractions may provide immediate relief while leaving the original difficulty unresolved.",
          "A useful distinction is whether an activity has been chosen because it is personally meaningful or because remaining still feels intolerable. Both motivations can exist simultaneously, but recognizing their relative influence can support more deliberate choices.",
        ],
      },
      {
        id: "relationships",
        heading: "Excitement, intimacy and relational continuity",
        paragraphs: [
          "Firestarters may bring enthusiasm, humor and imaginative energy into relationships. Shared experiences and spontaneous expressions of affection can contribute to a sense of vitality and mutual discovery.",
          "The quieter phases of intimacy may require a different kind of participation. Familiar routines, unresolved disagreements and periods of emotional difficulty do not always provide the immediate rewards associated with novelty.",
          "A relational challenge involves remaining engaged when connection requires patience rather than stimulation. Attempting to improve the atmosphere through humor or activity may be helpful in some situations, but another person may primarily need their experience to be acknowledged.",
          "Healthy relational continuity does not require abandoning spontaneity. It involves developing the capacity to remain emotionally available when a relationship temporarily offers fewer opportunities for excitement.",
        ],
      },
      {
        id: "stress-response",
        heading: "The Firestarter under stress",
        paragraphs: [
          "Under pressure, the Firestarter may generate alternatives, seek stimulating experiences or redirect attention toward opportunities that appear more manageable. This flexibility can be valuable when existing circumstances genuinely require change.",
          "When a difficulty cannot be resolved through redirection, increasingly frequent changes of focus may contribute to exhaustion or unfinished responsibilities. The individual may experience considerable activity without a corresponding sense of resolution.",
          "Helpful responses include identifying the specific experience that feels difficult to tolerate, reducing unnecessary commitments and allowing manageable periods of reflection. The goal is not prolonged inactivity, but greater freedom to choose when movement is useful.",
        ],
      },
      {
        id: "work-style",
        heading: "Strengths in work and creative life",
        paragraphs: [
          "The Firestarter pattern can support brainstorming, creative development, entrepreneurship and work requiring adaptability. These individuals may contribute by generating alternatives when a team has become overly attached to an established approach.",
          "Their enthusiasm can also help initiate collaborative projects and encourage participation. An ability to imagine rewarding outcomes may make unfamiliar tasks feel more approachable to others.",
          "A professional challenge involves developing systems that support completion after initial excitement decreases. Clear milestones, realistic commitments and deliberate review periods can help transform creative momentum into durable accomplishments.",
        ],
      },
      {
        id: "shadow",
        heading: "The shadow of the Firestarter",
        paragraphs: [
          "The shadow emerges when the pursuit of possibility becomes inseparable from avoidance. Someone may become increasingly dependent on new experiences to maintain a sense of vitality, while familiar responsibilities and unresolved emotions accumulate.",
          "Optimism can become restrictive when acknowledging a difficulty feels equivalent to surrendering hope. Other people may experience this as emotional minimization, even when the Firestarter intends to offer encouragement.",
          "Integration involves recognizing that difficult experiences do not invalidate the possibility of future enjoyment. Emotional depth, commitment and continuity can enrich the very vitality that the Firestarter values.",
        ],
      },
      {
        id: "growth",
        heading: "Growth and psychological integration",
        paragraphs: [
          "The Firestarter does not need to become less imaginative, spontaneous or enthusiastic. Growth involves developing the capacity to remain engaged when an experience does not immediately provide stimulation or emotional relief.",
          "A practical exercise is to identify an uncomfortable feeling before choosing an activity intended to change it. Another is to complete a manageable existing commitment before introducing an unrelated project.",
          "The mature Firestarter retains an appreciation for possibility while becoming less dependent on constant movement. Enthusiasm becomes an expression of genuine engagement rather than a requirement for escaping discomfort. Stillness becomes another available experience, not an obstacle to living fully.",
        ],
      },
    ],
    reflectionQuestions: [
      "What experiences am I most tempted to interrupt with activity?",
      "Which unfinished commitments still matter to me?",
      "Can I acknowledge disappointment without immediately searching for a positive interpretation?",
      "How do I respond when a relationship enters a quieter period?",
      "What might I discover if I remained with one experience a little longer?",
    ],
    faqs: [
      {
        question: "Is the Firestarter archetype the same as ADHD?",
        answer:
          "No. The Firestarter is an interpretive archetype emphasizing possibility, enthusiasm and momentum. Novelty-seeking or difficulty completing projects cannot independently establish ADHD.",
      },
      {
        question: "How is the Firestarter different from the Visionary?",
        answer:
          "The Firestarter emphasizes exploration and the energy of new possibilities, while the Visionary emphasizes direction, achievement and movement toward a defined outcome.",
      },
      {
        question: "Can Firestarters be introverted?",
        answer:
          "Yes. Creative enthusiasm and novelty-seeking can be expressed privately through interests, projects and imaginative exploration.",
      },
      {
        question: "What is the main growth theme of the Firestarter?",
        answer:
          "Developing emotional presence, sustained engagement and the ability to experience discomfort without automatically redirecting attention.",
      },
    ],
    relatedArchetypes: ["the-visionary", "the-maverick", "the-empath"],
    relatedAssessments: [
      "big-five",
      "resilience",
      "psychological-flexibility",
      "defense-mechanisms",
    ],
  },
  "the-visionary": {
    metaDescription:
      "Explore the Visionary archetype: ambition, future-oriented thinking, achievement, emotional presence, relationship patterns and personal growth.",
    subtitle: "The psychology of direction, achievement and presence",
    centralTension:
      "Building a meaningful future without making present experience secondary to the next accomplishment.",
    coreMotivation:
      "To transform possibilities into meaningful outcomes through direction, initiative and sustained achievement.",
    coreFear:
      "Stagnation, ineffectiveness or losing a sense of personal value when progress becomes uncertain.",
    sections: [
      {
        id: "psychological-architecture",
        heading: "The psychological architecture of the Visionary",
        paragraphs: [
          "The Visionary approaches experience through an emphasis on direction and anticipated outcomes. Rather than evaluating circumstances exclusively according to their current condition, this archetype may naturally consider what those circumstances could become through deliberate effort.",
          "This future orientation can support initiative, leadership and the ability to organize complex activities around a meaningful objective. The Visionary may find satisfaction in transforming an abstract possibility into something tangible.",
          "The central tension emerges when progress becomes the primary measure of personal value. Activities, relationships and experiences may increasingly be evaluated according to their contribution to an anticipated future, leaving less psychological space for experiences that possess meaning without producing measurable results.",
        ],
      },
      {
        id: "cognitive-style",
        heading: "Future-oriented reasoning and strategic direction",
        paragraphs: [
          "Visionaries may naturally organize information around objectives, anticipated consequences and opportunities for improvement. They may identify a direction before every detail of a situation has been established.",
          "This capacity can support decisive action when complete information is unavailable. However, an appealing future outcome does not guarantee that the assumptions supporting it are accurate. Confidence in a direction can sometimes reduce attention to contradictory evidence or practical limitations.",
          "Flexible future-oriented reasoning involves treating objectives as revisable commitments rather than unquestionable destinations. Listening to alternative perspectives and remaining responsive to emerging information can improve the quality of progress without diminishing ambition.",
        ],
      },
      {
        id: "emotional-landscape",
        heading: "Achievement and the experience of personal worth",
        paragraphs: [
          "The Visionary may experience accomplishment as an important source of satisfaction and psychological continuity. Completing a difficult task or realizing a meaningful objective can reinforce confidence in personal effectiveness.",
          "Difficulties can arise when self-evaluation becomes excessively dependent on recent performance. Periods of rest, uncertainty or unsuccessful effort may then feel personally threatening rather than representing ordinary variations in experience.",
          "Emotional integration involves distinguishing the value of an accomplishment from the value of the person pursuing it. Achievement can remain meaningful without becoming the exclusive basis for self-respect, belonging or permission to rest.",
        ],
      },
      {
        id: "protective-patterns",
        heading: "Problem-solving as a protective strategy",
        paragraphs: [
          "Identifying solutions and taking constructive action can be highly adaptive responses to difficulty. The Visionary may naturally attempt to restore direction when circumstances become confusing or emotionally demanding.",
          "However, some experiences require acknowledgment rather than immediate resolution. Grief, relational disappointment and uncertainty cannot always be transformed into practical objectives without overlooking their emotional significance.",
          "A useful distinction is whether a situation primarily requires action, understanding or companionship. The ability to recognize these different needs allows problem-solving to remain a strength without becoming a substitute for emotional participation.",
        ],
      },
      {
        id: "relationships",
        heading: "Ambition, affection and emotional availability",
        paragraphs: [
          "Visionaries may express affection through practical support, shared plans and efforts to improve another person's circumstances. Creating opportunities or contributing to long-term stability can represent meaningful expressions of commitment.",
          "A partner may nevertheless experience a difference between being included in someone's future and being emotionally accompanied in the present. Conversations that do not lead toward a solution may be especially important to someone seeking understanding rather than assistance.",
          "A recurring relational challenge involves recognizing that another person's pace, priorities and emotional needs may differ from one's own. Shared direction does not require identical ambitions, and meaningful connection does not always depend on visible progress.",
          "Healthy intimacy allows achievement and presence to coexist. The Visionary can remain committed to future objectives while recognizing that attention, listening and unstructured time are themselves valuable contributions to a relationship.",
        ],
      },
      {
        id: "stress-response",
        heading: "The Visionary under stress",
        paragraphs: [
          "Under pressure, the Visionary may respond by clarifying objectives, increasing effort or reorganizing priorities. Restoring a sense of direction can provide psychological stability when circumstances appear uncertain.",
          "When progress remains difficult despite these efforts, the individual may become increasingly impatient with limitations, including personal fatigue or the different needs of other people. Additional effort may be pursued even when recovery or reconsideration would be more useful.",
          "Helpful responses include distinguishing controllable actions from uncontrollable outcomes, establishing realistic expectations and allowing periods of recovery that are not contingent on achievement. Revising an objective can represent sound judgment rather than personal failure.",
        ],
      },
      {
        id: "work-style",
        heading: "Strengths in work and creative life",
        paragraphs: [
          "The Visionary pattern can support leadership, strategic development, entrepreneurship and work requiring coordination around long-term objectives. These individuals may contribute by translating broad ambitions into a direction that others can understand and participate in.",
          "Their strengths can also be expressed in independent creative work. Sustained commitment to a meaningful outcome may help transform an initial idea into a substantial project.",
          "A professional challenge involves recognizing the importance of process, collaboration and realistic pacing. Sustainable achievement depends not only on the quality of an objective but also on the resources, relationships and working conditions that make its realization possible.",
        ],
      },
      {
        id: "shadow",
        heading: "The shadow of the Visionary",
        paragraphs: [
          "The shadow emerges when achievement becomes a condition for experiencing personal adequacy. Each accomplishment may provide temporary reassurance before attention shifts toward the next objective, making satisfaction increasingly difficult to sustain.",
          "Future orientation can also become restrictive when other people are primarily evaluated according to their contribution to a desired outcome. Differences in pace or priorities may be experienced as obstacles rather than legitimate expressions of individuality.",
          "Integration involves recognizing that human experience contains forms of value that cannot be reduced to productivity. Relationships, reflection, enjoyment and rest can possess significance independently of their contribution to future achievement.",
        ],
      },
      {
        id: "growth",
        heading: "Growth and psychological integration",
        paragraphs: [
          "The Visionary does not need to abandon ambition, confidence or strategic direction. Growth involves developing a broader foundation for personal worth and a greater capacity to participate in experiences that do not require immediate improvement.",
          "A practical exercise is to remain present during a conversation without attempting to identify a solution unless one is requested. Another is to reserve time for an enjoyable activity without evaluating its usefulness or productivity.",
          "The mature Visionary retains the ability to imagine and build a meaningful future while becoming more attentive to the experience of reaching it. Achievement becomes an expression of personal values rather than a continuous requirement for establishing personal worth.",
        ],
      },
    ],
    reflectionQuestions: [
      "How does my self-evaluation change when progress slows?",
      "Which experiences do I value independently of their usefulness?",
      "When does offering a solution prevent me from understanding another person's feelings?",
      "Can I respect a different pace without interpreting it as a lack of commitment?",
      "What would a meaningful life include even if my current objectives changed?",
    ],
    faqs: [
      {
        question: "Is the Visionary archetype inherently narcissistic?",
        answer:
          "No. Ambition, confidence and achievement orientation do not independently establish narcissistic traits or a personality disorder.",
      },
      {
        question: "How is the Visionary different from the Firestarter?",
        answer:
          "The Visionary emphasizes direction and meaningful outcomes, while the Firestarter emphasizes exploration, novelty and the energy generated by emerging possibilities.",
      },
      {
        question: "How is the Visionary different from the Strategist?",
        answer:
          "The Visionary emphasizes realizing a future objective, while the Strategist emphasizes understanding systems and developing a reliable model before acting.",
      },
      {
        question: "What is the main growth theme of the Visionary?",
        answer:
          "Developing emotional presence and a sense of personal worth that remains stable even when achievement or progress becomes uncertain.",
      },
    ],
    relatedArchetypes: ["the-firestarter", "the-strategist", "the-warden"],
    relatedAssessments: [
      "big-five",
      "perfectionism",
      "self-compassion",
      "psychological-flexibility",
      "narcissistic-dynamics",
    ],
  },

  "the-warden": {
    metaDescription:
      "Explore the Warden archetype: loyalty, psychological security, vigilance, responsibility, relationship patterns and personal growth.",
    subtitle: "The psychology of protection, responsibility and trust",
    centralTension:
      "Creating security without becoming imprisoned by the responsibility of maintaining it.",
    coreMotivation:
      "To establish dependable relationships and environments through consistency, preparation and commitment.",
    coreFear:
      "Instability, broken commitments or being left unsupported when circumstances become difficult.",
    sections: [
      {
        id: "psychological-architecture",
        heading: "The psychological architecture of the Warden",
        paragraphs: [
          "The Warden approaches life through an appreciation of continuity, responsibility and dependable commitments. Rather than seeking recognition through dramatic accomplishments, this archetype finds meaning in maintaining the structures that allow ordinary life to function. Its contributions may become most apparent when circumstances become difficult.",
          "Reliability can become an important component of identity. Following through on commitments, anticipating practical difficulties and remaining available to trusted people may provide a sense of personal integrity. Security is not necessarily understood as comfort alone, but as confidence that people and systems will remain dependable under pressure.",
          "The central tension emerges when maintaining security becomes an increasingly personal obligation. The Warden may assume responsibility for preventing difficulties that cannot realistically be anticipated or controlled. What begins as conscientious preparation can gradually become an exhausting requirement to remain vigilant.",
        ],
      },
      {
        id: "cognitive-style",
        heading: "Anticipation, vigilance and practical reasoning",
        paragraphs: [
          "Wardens may naturally evaluate situations according to their reliability and potential consequences. They may notice inconsistencies, missing information or practical weaknesses that more novelty-oriented individuals overlook.",
          "This anticipatory orientation can support excellent judgment when concerns are proportionate to available evidence. However, repeatedly imagining possible failures does not necessarily improve preparedness. The distinction between productive planning and repetitive worry becomes particularly important.",
          "Flexible reasoning involves recognizing when sufficient preparation has already occurred. Uncertainty cannot always be eliminated through additional checking, and confidence sometimes develops through experiencing manageable uncertainty rather than preventing it.",
        ],
      },
      {
        id: "emotional-landscape",
        heading: "Responsibility and the emotional need for security",
        paragraphs: [
          "The Warden may experience emotional reassurance through observable consistency. A fulfilled promise, a clearly communicated change of plans or a dependable routine can carry considerable interpersonal significance.",
          "Emotional needs may nevertheless remain understated. Someone accustomed to providing stability for others may find it difficult to acknowledge their own need for reassurance, encouragement or practical assistance.",
          "This can produce an imbalance in which other people experience the Warden as secure and self-sufficient while the Warden privately carries considerable uncertainty. Expressing a concern directly can allow reassurance to become a shared interpersonal process rather than an exclusively internal responsibility.",
        ],
      },
      {
        id: "protective-patterns",
        heading: "Vigilance as a protective strategy",
        paragraphs: [
          "Preparation, monitoring and adherence to commitments can protect against genuine difficulties. These strategies are particularly valuable in environments where consistency matters and mistakes carry meaningful consequences.",
          "Protective vigilance becomes restrictive when every uncertainty is treated as a potential threat requiring immediate resolution. Repeated checking or assuming responsibility for other people's obligations may temporarily reduce discomfort while increasing the overall burden of maintaining security.",
          "A useful distinction is whether a protective action addresses a specific, identifiable problem or primarily attempts to eliminate the feeling of uncertainty. Recognizing this difference allows conscientiousness to remain useful without becoming an inflexible demand.",
        ],
      },
      {
        id: "relationships",
        heading: "Trust, loyalty and intimate relationships",
        paragraphs: [
          "Wardens may express affection through consistency, practical assistance and sustained commitment. Remembering obligations, remaining available during difficult periods and honoring agreements can represent deeply meaningful forms of care.",
          "Trust may develop through accumulated evidence rather than emotional declarations alone. Unexplained changes in behavior or repeated inconsistencies can therefore carry greater significance than another person might anticipate.",
          "A relational challenge involves communicating the underlying need rather than relying exclusively on monitoring or private interpretation. Asking for clarification, acknowledging disappointment and expressing a desire for reassurance can strengthen connection without requiring constant certainty.",
          "Healthy loyalty also permits boundaries. Remaining committed to someone does not require accepting repeated mistreatment or assuming responsibility for maintaining a relationship without reciprocal participation.",
        ],
      },
      {
        id: "stress-response",
        heading: "The Warden under stress",
        paragraphs: [
          "Under pressure, the Warden may respond by increasing preparation, reviewing commitments and attempting to restore predictable conditions. Taking practical action can provide a sense of direction when circumstances feel uncertain.",
          "When difficulties persist despite these efforts, vigilance may become increasingly exhausting. The Warden may struggle to delegate responsibilities or become reluctant to acknowledge how much support is needed.",
          "Helpful responses include distinguishing immediate obligations from hypothetical concerns, sharing responsibilities where appropriate and recognizing when rest is more useful than additional preparation. Security can also be supported by developing confidence in one's ability to respond when unexpected events occur.",
        ],
      },
      {
        id: "work-style",
        heading: "Strengths in work and creative life",
        paragraphs: [
          "The Warden pattern can support careful execution, operational continuity, quality assurance and work requiring sustained attention to responsibilities. These individuals may contribute by noticing practical problems before they disrupt a larger project.",
          "Their strengths are not limited to structured occupations. Creative and entrepreneurial work can also benefit from dependable follow-through, thoughtful preparation and respect for long-term commitments.",
          "A professional challenge involves ensuring that reliability does not become an invitation for unlimited demands. Communicating workload, requesting assistance and allowing others to assume appropriate responsibilities can protect both performance and personal well-being.",
        ],
      },
      {
        id: "shadow",
        heading: "The shadow of the Warden",
        paragraphs: [
          "The shadow emerges when responsibility becomes inseparable from personal worth. Someone may feel unable to relax because being dependable has gradually come to mean remaining available, prepared and useful at all times.",
          "Protectiveness can also become restrictive when the desire to prevent difficulties overrides other people's autonomy. Assistance may become excessive, or ordinary differences in judgment may be interpreted as evidence that additional oversight is necessary.",
          "Integration involves recognizing that security is not solely produced by individual vigilance. Trust, cooperation, flexibility and the willingness to receive support are equally meaningful contributors to stability.",
        ],
      },
      {
        id: "growth",
        heading: "Growth and psychological integration",
        paragraphs: [
          "The Warden does not need to abandon caution, loyalty or conscientiousness. Growth involves developing greater flexibility in how these qualities are expressed and recognizing when protective effort has reached its useful limit.",
          "A practical exercise is to communicate a concern before attempting to resolve it privately. Another is to delegate a manageable responsibility and observe whether uncertainty can be tolerated without immediately reclaiming control.",
          "The mature Warden remains dependable while accepting that dependability can be reciprocal. Protection becomes an expression of commitment rather than a permanent state of alertness. Security becomes something experienced with others, not something maintained entirely alone.",
        ],
      },
    ],
    reflectionQuestions: [
      "Which responsibilities have I assumed without being explicitly asked?",
      "When does preparation become an attempt to eliminate uncertainty?",
      "How easily do I communicate my need for reassurance?",
      "Can I allow someone else to handle a responsibility differently from me?",
      "What would security feel like if I did not have to maintain it alone?",
    ],
    faqs: [
      {
        question: "Is the Warden archetype an anxiety disorder?",
        answer:
          "No. The Warden is an interpretive personality archetype emphasizing reliability, security and responsibility. These qualities do not establish a mental health condition.",
      },
      {
        question: "How is the Warden different from the Strategist?",
        answer:
          "The Warden emphasizes continuity, dependable commitments and security, while the Strategist emphasizes analytical understanding, structure and deliberate planning.",
      },
      {
        question: "Can a Warden enjoy novelty and spontaneity?",
        answer:
          "Yes. Archetypes describe broad interpretive themes rather than fixed behavioral limits. A preference for stability does not exclude curiosity or spontaneity.",
      },
      {
        question: "What is the main growth theme of the Warden?",
        answer:
          "Developing reciprocal trust, communicating concerns directly and allowing responsibility for security to be shared.",
      },
    ],
    relatedArchetypes: ["the-strategist", "the-harmonizer", "the-maverick"],
    relatedAssessments: [
      "attachment-style",
      "resilience",
      "big-five",
      "maladaptive-schemas",
      "psychological-flexibility",
    ],
  },
  "the-maverick": {
    metaDescription:
      "Explore the Maverick archetype: independence, assertiveness, guarded vulnerability, interpersonal trust, autonomy and psychological growth.",
    subtitle: "The psychology of autonomy, directness and vulnerability",
    centralTension:
      "Remaining independently grounded without treating emotional openness as a loss of control.",
    coreMotivation:
      "To preserve personal agency, independent judgment and freedom from unwanted influence.",
    coreFear: "Coercion, exploitation or dependence that threatens personal autonomy.",
    sections: [
      {
        id: "psychological-architecture",
        heading: "The psychological architecture of the Maverick",
        paragraphs: [
          "The Maverick approaches experience through an emphasis on independent judgment and personal agency. Agreement is not necessarily regarded as evidence of correctness, and established expectations may be evaluated according to their actual usefulness rather than their social acceptance.",
          "This orientation can support courage, originality and a willingness to challenge assumptions. The Maverick may be comfortable articulating concerns that others hesitate to express, particularly when silence would compromise personal integrity.",
          "The central tension emerges when independence becomes primarily defensive. Protecting the freedom to make one's own decisions can gradually become a reluctance to acknowledge influence, accept assistance or remain emotionally exposed in the presence of another person.",
        ],
      },
      {
        id: "cognitive-style",
        heading: "Independent judgment and critical evaluation",
        paragraphs: [
          "Mavericks may prefer to evaluate information directly rather than relying heavily on consensus. They may question established explanations, examine inconsistencies and resist pressure to adopt a position merely because it is widely accepted.",
          "Independent reasoning can be particularly valuable when group expectations discourage legitimate criticism. However, disagreement is not inherently more accurate than agreement. Rejecting an idea because it is conventional can become as restrictive as accepting it without examination.",
          "Flexible independence involves remaining open to evidence regardless of its source. Changing one's mind after encountering better information does not require surrendering autonomy. It can represent an exercise of autonomy itself.",
        ],
      },
      {
        id: "emotional-landscape",
        heading: "Emotional independence and guarded vulnerability",
        paragraphs: [
          "The Maverick may be comfortable expressing determination, frustration or disagreement while finding uncertainty, disappointment and dependency more difficult to communicate. These experiences can involve different degrees of perceived interpersonal exposure.",
          "A direct communication style does not necessarily imply emotional transparency. Someone may speak openly about what they think while remaining highly selective about what they fear, need or privately experience.",
          "Emotional integration involves expanding the range of experiences that can be acknowledged without threatening personal identity. Sadness, uncertainty and the desire for connection can coexist with strength and independent judgment.",
        ],
      },
      {
        id: "protective-patterns",
        heading: "Assertiveness, control and self-protection",
        paragraphs: [
          "Assertiveness can protect personal boundaries and prevent unwanted demands from becoming established expectations. The Maverick may respond quickly when another person's behavior appears intrusive, coercive or disrespectful.",
          "These protective responses become less flexible when ambiguous situations are interpreted as challenges to autonomy before their meaning has been clarified. A disagreement, suggestion or request for compromise may be experienced as pressure even when no coercion is intended.",
          "A useful distinction is whether a response protects a genuine boundary or attempts to prevent the discomfort of feeling influenced. Personal agency includes the freedom to listen, negotiate and voluntarily accept another person's perspective.",
        ],
      },
      {
        id: "relationships",
        heading: "Intimacy, independence and interpersonal trust",
        paragraphs: [
          "Mavericks may value relationships that preserve individuality and permit direct communication. Trust may develop through demonstrated reliability, mutual respect and the absence of pressure to disclose more than feels appropriate.",
          "A recurring difficulty involves the tension between wanting meaningful connection and remaining protected from the uncertainty that accompanies it. Emotional closeness necessarily introduces some degree of dependence, because another person's choices can become personally significant.",
          "The Maverick may communicate care through protection, practical action or loyalty while finding explicit expressions of emotional need less comfortable. A partner may therefore experience commitment without always understanding the emotional investment beneath it.",
          "Healthy intimacy does not require abandoning independence. It involves allowing mutual influence while retaining the ability to make decisions, express boundaries and participate voluntarily.",
        ],
      },
      {
        id: "stress-response",
        heading: "The Maverick under stress",
        paragraphs: [
          "Under pressure, the Maverick may respond by becoming more decisive, direct or protective of personal boundaries. Taking action can restore a sense of agency when circumstances feel restrictive or unpredictable.",
          "When the underlying difficulty cannot be resolved through action, increased directness may contribute to interpersonal escalation. Alternatively, the Maverick may withdraw rather than remain in a situation that feels emotionally exposing.",
          "Helpful responses include identifying the specific threat to autonomy, distinguishing intention from impact and allowing sufficient time to evaluate ambiguous information. Choosing not to escalate a disagreement can be an expression of self-direction rather than submission.",
        ],
      },
      {
        id: "work-style",
        heading: "Strengths in work and creative life",
        paragraphs: [
          "The Maverick pattern can support independent problem-solving, constructive criticism, entrepreneurship and work requiring difficult decisions. A willingness to challenge assumptions may help identify weaknesses in established practices.",
          "These strengths do not require working alone. Collaborative environments can benefit from individuals who introduce alternative perspectives and articulate concerns that might otherwise remain unaddressed.",
          "A professional challenge involves balancing directness with responsiveness to other people's needs. The effectiveness of a valuable observation depends partly on whether it can be communicated in a way that allows others to engage with it constructively.",
        ],
      },
      {
        id: "shadow",
        heading: "The shadow of the Maverick",
        paragraphs: [
          "The shadow emerges when independence becomes defined primarily through resistance. Rather than evaluating what is personally meaningful, someone may become increasingly concerned with demonstrating that other people cannot determine their choices.",
          "Protective directness can also become disproportionate when emotional discomfort is managed through confrontation, dismissal or withdrawal. These responses may preserve an immediate sense of control while making mutual understanding more difficult.",
          "Integration involves recognizing that vulnerability is not equivalent to helplessness. Acknowledging uncertainty, receiving care and accepting another person's influence can occur without abandoning personal boundaries or independent judgment.",
        ],
      },
      {
        id: "growth",
        heading: "Growth and psychological integration",
        paragraphs: [
          "The Maverick does not need to become passive or agreeable. Growth involves developing the flexibility to remain independently grounded without responding defensively to every experience of interpersonal influence.",
          "A practical exercise is to express an emotional reaction without immediately explaining, defending or minimizing it. Another is to listen to an opposing perspective long enough to understand its meaning before deciding whether to accept it.",
          "The mature Maverick retains the courage to challenge expectations while developing the confidence to participate in reciprocal relationships. Independence becomes a capacity for deliberate choice rather than a requirement to remain emotionally unreachable.",
        ],
      },
    ],
    reflectionQuestions: [
      "Which forms of interpersonal influence feel most threatening to my autonomy?",
      "Do I distinguish between being challenged and being controlled?",
      "Which emotions are harder for me to express than disagreement or anger?",
      "Can I accept assistance without interpreting it as a loss of independence?",
      "What would vulnerability look like if it were entirely my own choice?",
    ],
    faqs: [
      {
        question: "Is the Maverick archetype inherently aggressive?",
        answer:
          "No. Independence and assertiveness do not imply aggression. The Maverick describes an interpretive emphasis on personal agency and independent judgment.",
      },
      {
        question: "How is the Maverick different from the Warden?",
        answer:
          "The Maverick emphasizes autonomy and independent judgment, while the Warden emphasizes security, consistency and dependable commitments.",
      },
      {
        question: "Does the Maverick have an avoidant attachment style?",
        answer:
          "Not necessarily. Guarded independence may overlap conceptually with some avoidant attachment tendencies, but archetype identification cannot establish an attachment classification.",
      },
      {
        question: "Can Mavericks develop emotionally intimate relationships?",
        answer:
          "Yes. Emotional intimacy and personal autonomy are compatible. Mutual respect, clear boundaries and voluntary vulnerability can support both.",
      },
    ],
    relatedArchetypes: ["the-warden", "the-observer", "the-firestarter"],
    relatedAssessments: [
      "attachment-style",
      "big-five",
      "dimensional-personality-style",
      "psychological-flexibility",
      "defense-mechanisms",
      "relational-apperception",
    ],
  },

  "the-empath": {
    metaDescription:
      "Explore the Empath archetype: emotional sensitivity, interpersonal attunement, boundaries, relationship patterns and psychological growth.",
    subtitle: "The psychology of emotional attunement and self-preservation",
    centralTension:
      "Remaining emotionally available without becoming responsible for everyone else's feelings.",
    coreMotivation:
      "To establish meaningful connection through emotional understanding and responsiveness.",
    coreFear:
      "Emotional disconnection, rejection or becoming unavailable to someone who needs support.",
    sections: [
      {
        id: "psychological-architecture",
        heading: "The psychological architecture of the Empath",
        paragraphs: [
          "The Empath approaches interpersonal experience through emotional responsiveness. Changes in expression, tone and behavior may attract attention before their practical significance becomes clear. Relationships are experienced not only through what people communicate explicitly, but through the emotional atmosphere surrounding those communications.",
          "Within this archetype, sensitivity can become an organizing feature of identity. Being understanding, available and responsive may provide a sense of meaning and interpersonal belonging. These qualities can support genuine intimacy when they coexist with awareness of personal needs.",
          "The central tension emerges when emotional responsiveness becomes an obligation rather than a choice. Understanding another person's distress does not necessarily create responsibility for resolving it. Maintaining this distinction allows compassion to remain sustainable.",
        ],
      },
      {
        id: "cognitive-style",
        heading: "Interpersonal perception and emotional reasoning",
        paragraphs: [
          "Empaths may pay particular attention to the emotional implications of information. Rather than considering only what happened, they may wonder how an experience affected everyone involved and what remains unspoken.",
          "This orientation can support nuanced interpersonal understanding, but emotional impressions are not automatically accurate. Personal expectations, previous experiences and current emotional states can influence how another person's behavior is interpreted.",
          "Effective emotional intelligence involves combining sensitivity with curiosity. Asking someone how they feel can be more informative than assuming that a strong impression reveals their internal experience.",
        ],
      },
      {
        id: "emotional-landscape",
        heading: "Emotional sensitivity and internal boundaries",
        paragraphs: [
          "The Empath may experience emotional resonance when encountering another person's distress or excitement. Emotional resonance is an ordinary human phenomenon and does not imply an unusual ability to access another person's thoughts or feelings.",
          "Difficulty can arise when attention to other people becomes so persistent that personal emotional needs become difficult to identify. Someone may recognize another person's discomfort immediately while overlooking their own exhaustion, frustration or disappointment.",
          "Developing emotional differentiation involves noticing personal reactions without automatically attributing them to someone else. It also means allowing another person to experience discomfort without interpreting that discomfort as evidence of personal failure.",
        ],
      },
      {
        id: "protective-patterns",
        heading: "Self-sacrifice and protective accommodation",
        paragraphs: [
          "Accommodation can serve both compassionate and protective functions. Helping another person may express genuine care, while also reducing uncertainty about whether the relationship remains secure.",
          "When approval becomes closely connected to emotional availability, declining a request can feel disproportionately threatening. The Empath may offer more support than is sustainable and recognize the cost only after resentment or exhaustion develops.",
          "A useful distinction is whether assistance is freely chosen or motivated primarily by fear of the consequences of refusing. Compassion becomes more flexible when generosity does not require abandoning personal limits.",
        ],
      },
      {
        id: "relationships",
        heading: "Intimacy, reciprocity and attachment",
        paragraphs: [
          "Empaths may value relationships characterized by emotional depth, mutual understanding and responsiveness. They often appreciate opportunities to discuss experiences that would otherwise remain private or difficult to articulate.",
          "A recurring difficulty involves assuming that others will recognize and respond to needs with the same attentiveness. When this expectation remains unspoken, differences in communication style can be experienced as evidence that affection is unequal.",
          "Healthy reciprocity does not require identical emotional styles. It requires sufficient willingness from both people to communicate, respond and negotiate their needs. Expressing a need directly gives another person an opportunity to respond rather than requiring them to discover it independently.",
        ],
      },
      {
        id: "stress-response",
        heading: "The Empath under stress",
        paragraphs: [
          "Under interpersonal stress, the Empath may increase attention to other people's reactions, attempt to repair tension or become unusually concerned about whether someone is disappointed.",
          "When these efforts do not restore connection, emotional exhaustion and withdrawal may follow. Resentment can emerge after a prolonged period of offering support without acknowledging personal limitations.",
          "Helpful responses include reducing unnecessary emotional demands, identifying immediate personal needs and distinguishing situations that require assistance from those that merely involve another person's discomfort.",
        ],
      },
      {
        id: "work-style",
        heading: "Strengths in work and creative life",
        paragraphs: [
          "Emotional responsiveness can support collaboration, communication, creative expression and work involving interpersonal understanding. The Empath may contribute by recognizing concerns that have not yet been articulated.",
          "These qualities do not prescribe a particular career. Technical, artistic and independent work can also provide meaningful opportunities for emotionally attentive individuals.",
          "A professional challenge involves distinguishing appropriate responsibilities from informal emotional labor. Sustainable contribution requires recovery time, clear expectations and permission to decline demands that exceed available resources.",
        ],
      },
      {
        id: "shadow",
        heading: "The shadow of the Empath",
        paragraphs: [
          "The shadow emerges when being needed becomes closely associated with being valued. Relationships may become organized around providing support rather than experiencing mutual connection.",
          "Another possible difficulty is interpreting emotional sensitivity as proof of superior interpersonal understanding. Even compassionate people can misunderstand motives, overlook boundaries or impose assistance that was not requested.",
          "Integration involves accepting that other people retain responsibility for their emotional lives. Caring about someone does not require managing every consequence of their choices.",
        ],
      },
      {
        id: "growth",
        heading: "Growth and psychological integration",
        paragraphs: [
          "The Empath does not need to become emotionally indifferent. Growth involves preserving sensitivity while developing greater freedom over when and how to respond.",
          "A practical exercise is to identify a personal need before agreeing to an emotionally demanding request. Another is to ask whether support is wanted rather than assuming that distress requires immediate intervention.",
          "The mature Empath can remain compassionate without making self-sacrifice a condition of connection. Emotional availability becomes a deliberate expression of care rather than an exhausting requirement for belonging.",
        ],
      },
    ],
    reflectionQuestions: [
      "Which personal needs become difficult to recognize when someone else is distressed?",
      "Do I offer support because I want to or because refusing feels unsafe?",
      "How often do I expect others to recognize needs I have not communicated?",
      "Can I care about someone's discomfort without trying to remove it?",
      "What would sustainable generosity look like in my relationships?",
    ],
    faqs: [
      {
        question: "Is the Empath a scientifically validated personality type?",
        answer:
          "No. It is an illustrative Cosmic Dossier archetype drawing on themes of emotional responsiveness, interpersonal sensitivity and boundaries.",
      },
      {
        question: "Is being an Empath the same as being highly sensitive?",
        answer:
          "Not necessarily. Sensory sensitivity and interpersonal emotional responsiveness are related but distinct concepts.",
      },
      {
        question: "How is the Empath different from the Harmonizer?",
        answer:
          "The Empath emphasizes emotional understanding and responsiveness, while the Harmonizer emphasizes interpersonal equilibrium and accommodation.",
      },
      {
        question: "Can emotionally sensitive people have healthy boundaries?",
        answer:
          "Yes. Emotional sensitivity and clear interpersonal boundaries can coexist. Boundaries can help make compassion more sustainable.",
      },
    ],
    relatedArchetypes: ["the-harmonizer", "the-observer", "the-warden"],
    relatedAssessments: [
      "emotional-intelligence",
      "highly-sensitive-person",
      "attachment-style",
      "self-compassion",
      "maladaptive-schemas",
      "rejection-sensitivity",
    ],
  },
  "the-harmonizer": {
    metaDescription:
      "Explore the Harmonizer archetype: conflict avoidance, accommodation, emotional withdrawal, relationships, self-assertion and personal growth.",
    subtitle: "The psychology of interpersonal equilibrium and self-assertion",
    centralTension: "Preserving connection without disappearing into other people's priorities.",
    coreMotivation:
      "To maintain a stable, cooperative environment without unnecessary interpersonal tension.",
    coreFear: "Disruptive conflict, relational instability or becoming a source of division.",
    sections: [
      {
        id: "psychological-architecture",
        heading: "The psychological architecture of the Harmonizer",
        paragraphs: [
          "The Harmonizer approaches interpersonal experience through a preference for cooperation and stability. Rather than immediately asserting an individual position, this personality pattern may consider how competing perspectives can coexist without producing unnecessary friction.",
          "Accommodation can reflect genuine flexibility. The Harmonizer may recognize that many disagreements do not require a winner and that relationships often benefit from compromise. This quality can make shared environments more comfortable and collaborative.",
          "The central tension emerges when maintaining external peace requires suppressing internal disagreement. A relationship may appear harmonious while important differences remain unresolved beneath its surface.",
        ],
      },
      {
        id: "cognitive-style",
        heading: "Perspective-taking and decision-making",
        paragraphs: [
          "Harmonizers may naturally consider multiple perspectives before committing to a position. Understanding why different people disagree can make rigid conclusions feel unnecessary or premature.",
          "Unlike the Empath, whose attention centers more strongly on emotional experience, the Harmonizer may focus on the overall stability of an interaction. The immediate concern is often whether competing needs can coexist without escalating tension.",
          "This flexibility becomes less helpful when considering every perspective makes personal preferences difficult to identify. Recognizing the legitimacy of another person's position does not require treating one's own position as less important.",
        ],
      },
      {
        id: "emotional-landscape",
        heading: "The emotional landscape of accommodation",
        paragraphs: [
          "The Harmonizer may experience irritation, disappointment or anger without immediately expressing these reactions. Maintaining a comfortable atmosphere can feel more urgent than identifying the personal meaning of an uncomfortable emotion.",
          "Over time, unacknowledged reactions may become difficult to distinguish from general fatigue or disengagement. Someone may recognize that they no longer want to participate without having clearly identified the earlier experiences that contributed to that withdrawal.",
          "Emotional awareness involves treating discomfort as useful information. Anger can indicate that a preference, expectation or boundary deserves attention without requiring aggression or confrontation.",
        ],
      },
      {
        id: "protective-patterns",
        heading: "Conflict avoidance and self-silencing",
        paragraphs: [
          "Self-silencing and accommodation may protect the Harmonizer from immediate interpersonal tension. Agreeing, postponing an objection or redirecting a difficult conversation can reduce discomfort in the short term.",
          "These strategies become restrictive when disagreement is repeatedly deferred rather than resolved. Other people may interpret apparent agreement as genuine consent, while the Harmonizer privately experiences increasing dissatisfaction.",
          "A useful distinction is between compromise and surrender. Compromise acknowledges the preferences of everyone involved. Surrender removes one person's preferences from consideration, often without making that absence visible.",
        ],
      },
      {
        id: "relationships",
        heading: "Intimacy, autonomy and relationships",
        paragraphs: [
          "Harmonizers may contribute patience, flexibility and steadiness to close relationships. They can be comfortable sharing ordinary experiences without requiring constant intensity or agreement about every detail.",
          "However, a preference for peaceful interaction can make direct negotiation difficult. A partner may believe that a decision was mutually acceptable while the Harmonizer experiences it as another instance of personal accommodation.",
          "Healthy intimacy includes room for difference. Communicating a preference before frustration accumulates allows disagreement to become part of an ongoing relationship rather than a threat to its existence.",
        ],
      },
      {
        id: "stress-response",
        heading: "The Harmonizer under stress",
        paragraphs: [
          "Under pressure, the Harmonizer may attempt to reduce tension by becoming more agreeable, minimizing personal concerns or postponing decisions that could create disagreement.",
          "When accommodation no longer feels sustainable, withdrawal may become more prominent. Reduced participation, emotional distance or quiet resistance can communicate dissatisfaction indirectly, although others may struggle to understand what changed.",
          "Helpful responses include identifying the specific concern, communicating it before reaching exhaustion and separating the discomfort of disagreement from the assumption that disagreement will damage the relationship.",
        ],
      },
      {
        id: "work-style",
        heading: "Strengths in work and creative life",
        paragraphs: [
          "The Harmonizer pattern can support teamwork, mediation, coordination and environments that benefit from patient consideration of competing needs. Its strengths may include reducing unnecessary friction and helping groups maintain cooperation.",
          "These tendencies do not limit occupational suitability. Independent, technical and leadership roles can also benefit from a willingness to consider alternatives without becoming personally invested in every disagreement.",
          "A recurring challenge involves making individual contributions and preferences visible. Clear communication about workload, recognition and professional goals can prevent cooperation from becoming a pattern of unnoticed self-sacrifice.",
        ],
      },
      {
        id: "shadow",
        heading: "The shadow of the Harmonizer",
        paragraphs: [
          "The shadow emerges when peace becomes dependent on the absence of visible disagreement. Important problems may remain unaddressed because discussing them would disturb an apparently stable environment.",
          "Quiet resistance can develop when direct assertion feels unavailable. The Harmonizer may agree verbally while gradually withdrawing enthusiasm, participation or emotional investment.",
          "Integration involves recognizing that genuine harmony requires honest participation. A peaceful arrangement that depends on one person remaining silent may be stable in appearance without being mutually satisfying.",
        ],
      },
      {
        id: "growth",
        heading: "Growth and psychological integration",
        paragraphs: [
          "The Harmonizer does not need to become confrontational or abandon flexibility. Growth involves developing the ability to remain connected while expressing a distinct position.",
          "A practical exercise is to state a small preference before asking what everyone else wants. Another is to communicate disagreement using specific, non-accusatory language while allowing the other person to respond.",
          "The mature Harmonizer understands that cooperation does not require self-erasure. Peace becomes something created through honest negotiation rather than maintained through the absence of personal expression.",
        ],
      },
    ],
    reflectionQuestions: [
      "How often do I agree before identifying what I actually want?",
      "Which disagreements have I postponed until they became resentment?",
      "Do other people know when my apparent agreement is reluctant?",
      "Can I tolerate interpersonal tension without immediately trying to remove it?",
      "What would cooperation look like if my preferences received equal consideration?",
    ],
    faqs: [
      {
        question: "Is the Harmonizer the same as a people-pleaser?",
        answer:
          "Not necessarily. Accommodation can reflect genuine flexibility. It becomes problematic when personal needs are repeatedly suppressed to avoid disapproval or conflict.",
      },
      {
        question: "Can a Harmonizer experience strong anger?",
        answer:
          "Yes. A preference for peaceful interaction does not indicate an absence of anger. Anger may be experienced privately or communicated indirectly.",
      },
      {
        question: "How is the Harmonizer different from the Empath?",
        answer:
          "The Harmonizer emphasizes cooperation and interpersonal stability, while the Empath emphasizes emotional responsiveness and understanding.",
      },
      {
        question: "Is the Harmonizer a clinical personality classification?",
        answer:
          "No. It is an interpretive Cosmic Dossier archetype intended for reflection rather than psychological diagnosis.",
      },
    ],
    relatedArchetypes: ["the-empath", "the-warden", "the-maverick"],
    relatedAssessments: [
      "attachment-style",
      "maladaptive-schemas",
      "psychological-flexibility",
      "self-compassion",
      "big-five",
      "relational-apperception",
    ],
  },

  "the-observer": {
    metaDescription:
      "Explore the Observer archetype: private reflection, pattern recognition, emotional distance, relationship dynamics, strengths and personal growth.",
    subtitle: "The psychology of understanding from a distance",
    centralTension: "Understanding others while remaining difficult to know.",
    coreMotivation: "To understand experience without losing psychological independence.",
    coreFear: "Being exposed, overwhelmed or intruded upon before feeling ready.",
    sections: [
      {
        id: "psychological-architecture",
        heading: "The psychological architecture of the Observer",
        paragraphs: [
          "The Observer approaches experience through attention before participation. Rather than immediately expressing a reaction, this personality pattern tends to register details, examine context and privately construct an understanding of what is happening. Its defining characteristic is not simply introversion, but the importance placed on having enough internal space to interpret experience independently.",
          "An Observer may appear quiet while maintaining a remarkably active internal dialogue. Changes in tone, inconsistencies in behavior and recurring interpersonal patterns can become material for extended reflection. This attention can produce meaningful insight, although noticing a pattern does not necessarily establish that its interpretation is accurate.",
          "At the center of this archetype lies a tension between curiosity and self-protection. Understanding the world can make participation feel safer, but the pursuit of understanding can also become a reason to postpone participation indefinitely.",
        ],
      },
      {
        id: "cognitive-style",
        heading: "Cognitive style and internal processing",
        paragraphs: [
          "Observers often prefer to develop an interpretation privately before presenting it publicly. They may revisit conversations, compare competing explanations and notice connections that were not immediately apparent. Their thinking is frequently exploratory rather than directed toward an immediate decision.",
          "Unlike the Strategist, who tends to organize information into a usable framework, the Observer may find understanding intrinsically rewarding. A question can remain interesting even when its answer has no obvious practical application.",
          "This reflective capacity becomes less useful when analysis turns into repetitive speculation. A convincing explanation of another person's motives is still a hypothesis, and direct communication may reveal information that private reasoning cannot.",
        ],
      },
      {
        id: "emotional-landscape",
        heading: "The emotional landscape",
        paragraphs: [
          "Emotional reserve should not be confused with emotional absence. An Observer may experience considerable emotional intensity while expressing relatively little of it. The interval between feeling something and communicating it can be substantial, particularly when the experience involves vulnerability.",
          "Private processing may provide genuine emotional regulation. However, it can also create a disconnect between internal experience and outward behavior. Someone who feels deeply invested may appear indifferent simply because their investment remains largely unexpressed.",
          "Growth involves recognizing that an emotion does not need to be completely understood before it can be acknowledged. Naming uncertainty, hurt or affection while it is still developing can create opportunities for connection that disappear when expression is delayed.",
        ],
      },
      {
        id: "protective-patterns",
        heading: "Psychological defenses and protective distance",
        paragraphs: [
          "Withdrawal and intellectualization are possible protective responses within the Observer pattern. Withdrawal creates distance from overwhelming demands, while intellectualization shifts attention toward explanation rather than immediate emotional experience. Neither response is inherently unhealthy.",
          "Difficulty emerges when these responses become automatic substitutes for engagement. An Observer might understand the origins of a conflict, identify everyone's likely motivations and still avoid the conversation necessary to resolve it.",
          "The distinction between restorative solitude and defensive isolation is especially important. Restorative solitude increases the capacity to return to life. Defensive isolation progressively reduces the willingness to return.",
        ],
      },
      {
        id: "relationships",
        heading: "Intimacy, attachment and relationships",
        paragraphs: [
          "Observers may value relationships in which privacy and closeness can coexist. They often appreciate partners who respect independent thought and allow trust to develop without demanding immediate disclosure.",
          "Their attention can make them thoughtful companions. They may remember subtle preferences, recognize changes in mood and understand experiences that others overlook. Nevertheless, being attentive to someone is not the same as allowing that person to become attentive to you.",
          "Relational difficulties can arise when one person experiences silence as comfortable reflection while the other experiences it as rejection. Explaining the need for processing time, and establishing when a conversation will resume, can prevent unnecessary ambiguity.",
        ],
      },
      {
        id: "stress-response",
        heading: "The Observer under stress",
        paragraphs: [
          "Under pressure, the Observer may reduce social contact, increase information gathering or become increasingly reluctant to reveal unfinished thoughts. These responses can be useful when a situation genuinely requires reflection.",
          "When stress persists, the search for clarity may become circular. The Observer may accumulate explanations without testing them, postpone decisions and interpret ordinary uncertainty as evidence that more analysis is necessary.",
          "Helpful responses include identifying what is actually known, distinguishing observation from inference and choosing one manageable action that does not require complete certainty.",
        ],
      },
      {
        id: "work-style",
        heading: "Strengths in work and creative life",
        paragraphs: [
          "The Observer pattern can be valuable in environments that reward careful attention, independent investigation and thoughtful interpretation. Research, writing, design, technical problem-solving and creative exploration may offer opportunities to use these qualities.",
          "These preferences do not determine occupational ability or suitability. An Observer can thrive in collaborative or highly interpersonal work when the environment supports meaningful participation and adequate recovery time.",
          "A recurring professional challenge is making internal contributions visible. Sharing preliminary findings, asking questions openly and communicating progress can help others recognize work that would otherwise remain unnoticed.",
        ],
      },
      {
        id: "shadow",
        heading: "The shadow of the Observer",
        paragraphs: [
          "The shadow of this archetype emerges when observation becomes a substitute for living. Distance may begin to feel like objectivity, even when it prevents the Observer from encountering evidence that challenges an existing interpretation.",
          "Another possible difficulty is developing an identity around being the person who understands everyone else. This position can make ordinary dependence, confusion and emotional need feel inconsistent with the self-image.",
          "Integration means allowing oneself to be a participant whose perspective is incomplete, whose needs matter and whose experiences cannot always be understood in advance.",
        ],
      },
      {
        id: "growth",
        heading: "Growth and psychological integration",
        paragraphs: [
          "The Observer does not need to abandon solitude, analytical thinking or emotional privacy. Growth involves making these qualities flexible enough to support participation rather than prevent it.",
          "A practical exercise is to communicate one genuine reaction before refining it into a complete explanation. Another is to test an interpersonal assumption by asking a respectful question instead of relying exclusively on inference.",
          "The mature Observer retains the ability to notice what others overlook while becoming increasingly willing to be noticed. Understanding becomes a bridge into experience rather than a protective distance from it.",
        ],
      },
    ],
    reflectionQuestions: [
      "When does my need to understand something prevent me from experiencing it?",
      "Which emotions do I explain more readily than I express?",
      "Do I distinguish what I observe from what I infer?",
      "What would someone close to me know if I shared more of my internal experience?",
      "Does my solitude restore my capacity for connection or protect me from it?",
    ],
    faqs: [
      {
        question: "Is the Observer archetype the same as an introvert?",
        answer:
          "No. Introversion describes broad personality tendencies, while the Observer is an interpretive pattern emphasizing private processing, attention and psychological distance.",
      },
      {
        question: "Can an Observer be emotionally sensitive?",
        answer:
          "Yes. Emotional sensitivity and emotional expression are different qualities. Someone may experience strong feelings while communicating them selectively.",
      },
      {
        question: "How is the Observer different from the Strategist?",
        answer:
          "The Observer primarily emphasizes understanding and interpretation. The Strategist emphasizes structure, preparation and applying knowledge toward decisions.",
      },
      {
        question: "Does identifying with the Observer indicate a personality disorder?",
        answer:
          "No. Cosmic Dossier archetypes are illustrative personality patterns, not diagnostic instruments or indicators of a mental health condition.",
      },
    ],
    relatedArchetypes: ["the-strategist", "the-empath", "the-maverick"],
    relatedAssessments: [
      "big-five",
      "attachment-style",
      "defense-mechanisms",
      "alexithymia",
      "psychological-flexibility",
      "relational-apperception",
    ],
  },
  "the-strategist": {
    metaDescription:
      "Explore the Strategist archetype: systemic thinking, competence, control, emotional processing, relationships and psychological growth.",
    subtitle: "The psychology of structure, competence and uncertainty",
    centralTension: "Creating enough structure to act without becoming dependent on certainty.",
    coreMotivation:
      "To develop competence, independence and a reliable understanding of how things work.",
    coreFear: "Being unprepared, powerless or dependent on unpredictable circumstances.",
    sections: [
      {
        id: "psychological-architecture",
        heading: "The psychological architecture of the Strategist",
        paragraphs: [
          "The Strategist approaches complexity by looking for structure. Where others may experience a situation as a collection of unrelated demands, this personality pattern searches for underlying principles, dependencies and possible solutions. Understanding becomes valuable because it makes deliberate action possible.",
          "Competence can occupy an important place in the Strategist's identity. Developing expertise, anticipating complications and reducing unnecessary dependence may provide both practical satisfaction and psychological security.",
          "The central tension is that structure can support freedom while also restricting it. A framework designed to make life manageable may gradually become a requirement that life must satisfy before the Strategist feels comfortable participating.",
        ],
      },
      {
        id: "cognitive-style",
        heading: "Systems thinking and decision-making",
        paragraphs: [
          "Strategists often break complex problems into smaller components, evaluate trade-offs and anticipate downstream consequences. They may prefer coherent explanations over isolated facts and appreciate decisions that can be justified through consistent reasoning.",
          "Unlike the Observer, whose curiosity may remain exploratory, the Strategist tends to direct understanding toward organization or implementation. Knowledge becomes a resource for designing a response, improving a process or reducing uncertainty.",
          "This approach has limitations when information is incomplete or human behavior resists prediction. Effective strategic thinking includes knowing when a model is useful, when it needs revision and when further planning offers diminishing returns.",
        ],
      },
      {
        id: "emotional-landscape",
        heading: "Emotional processing and competence",
        paragraphs: [
          "The Strategist may approach emotional difficulties by identifying their causes, considering available responses and attempting to restore stability. This can be an effective way of managing distress, especially when the problem has practical components.",
          "However, not every emotion represents a problem requiring correction. Grief, disappointment and uncertainty may need acknowledgment rather than resolution. Treating emotional experience exclusively as something to manage can create distance from its personal meaning.",
          "Competence and vulnerability are not opposites. A Strategist can remain capable while admitting confusion, asking for reassurance or acknowledging that a situation has no immediately satisfactory solution.",
        ],
      },
      {
        id: "protective-patterns",
        heading: "Psychological defenses and the need for control",
        paragraphs: [
          "Intellectualization, extensive preparation and emotional compartmentalization may serve protective functions within this pattern. They can help maintain concentration and reduce distress when circumstances are demanding.",
          "These tendencies become restrictive when maintaining control takes priority over adapting to reality. The Strategist may refine a plan repeatedly, reject workable alternatives or become frustrated when another person's needs cannot be incorporated into an existing framework.",
          "Psychological flexibility involves treating plans as provisional tools. Changing direction in response to new information is not necessarily evidence that the original plan failed. It may demonstrate that the person using it remains responsive.",
        ],
      },
      {
        id: "relationships",
        heading: "Intimacy, independence and relationships",
        paragraphs: [
          "Strategists may express commitment through reliability, practical assistance and thoughtful preparation. They can demonstrate affection by anticipating needs, resolving difficulties and creating conditions in which shared life becomes more manageable.",
          "They may also value relationships that preserve individual autonomy. Trust can develop through consistency and demonstrated respect rather than emotional declarations alone.",
          "Difficulties arise when practical assistance replaces emotional presence. A partner describing a painful experience may want companionship rather than a solution. Asking whether someone wants help, reflection or simply to be heard can make the Strategist's considerable problem-solving ability more responsive.",
        ],
      },
      {
        id: "stress-response",
        heading: "The Strategist under stress",
        paragraphs: [
          "Under stress, the Strategist may increase planning, narrow attention toward controllable variables and become less tolerant of ambiguity. When the situation is manageable, this response can support effective action.",
          "Persistent uncertainty may instead produce excessive preparation, indecision or rigidity. The Strategist can become increasingly invested in making the correct decision while overlooking the costs of postponing any decision at all.",
          "A useful response is to distinguish reversible decisions from consequential ones. Small experiments can generate information that planning alone cannot provide, while reducing the pressure to construct a perfect solution before beginning.",
        ],
      },
      {
        id: "work-style",
        heading: "Strengths in work and creative life",
        paragraphs: [
          "The Strategist pattern may be particularly useful in activities involving systems design, technical problem-solving, planning, research or the coordination of complex tasks. Its strengths can include identifying inefficiencies and developing coherent approaches to recurring problems.",
          "These qualities are not exclusive to particular professions. Creative, interpersonal and practical work can all benefit from someone who understands how individual components contribute to a larger outcome.",
          "A recurring challenge is balancing quality with completion. Clear stopping criteria, incremental delivery and feedback from other people can prevent refinement from becoming an obstacle to progress.",
        ],
      },
      {
        id: "shadow",
        heading: "The shadow of the Strategist",
        paragraphs: [
          "The shadow emerges when competence becomes a condition of self-worth. Mistakes may feel disproportionately threatening, dependence may become uncomfortable and ordinary uncertainty may be interpreted as personal inadequacy.",
          "A Strategist may also become attached to the elegance of a framework rather than its usefulness. Human preferences, emotional realities and unexpected developments can then be treated as disruptions instead of information.",
          "Integration requires recognizing that a well-designed system remains accountable to the people and circumstances it serves. Structure is most useful when it can accommodate reality rather than demand conformity from it.",
        ],
      },
      {
        id: "growth",
        heading: "Growth and psychological integration",
        paragraphs: [
          "The Strategist does not need to become less analytical or abandon preparation. Growth involves developing the ability to act responsibly when knowledge remains incomplete and to remain emotionally present when practical solutions are unavailable.",
          "One exercise is to establish a reasonable preparation threshold before beginning a task. Another is to deliberately share an unfinished idea with someone trustworthy and observe whether the experience produces useful collaboration rather than the anticipated loss of competence.",
          "The mature Strategist understands that flexibility is itself a form of competence. A plan can provide direction without becoming a psychological prerequisite for living.",
        ],
      },
    ],
    reflectionQuestions: [
      "When does preparation stop supporting action and begin replacing it?",
      "How much of my self-worth depends on feeling competent?",
      "Can I listen to someone's distress without immediately trying to resolve it?",
      "Which uncertainties could I tolerate rather than eliminate?",
      "What might I learn by sharing an unfinished idea?",
    ],
    faqs: [
      {
        question: "Is the Strategist archetype the same as INTJ?",
        answer:
          "No. The Strategist may overlap conceptually with several analytical personality descriptions, but it is not equivalent to any MBTI type.",
      },
      {
        question: "Are Strategists emotionally detached?",
        answer:
          "Not necessarily. A preference for structured emotional processing does not establish emotional indifference or a lack of empathy.",
      },
      {
        question: "What distinguishes a Strategist from an Observer?",
        answer:
          "The Strategist emphasizes organization, preparation and implementation, while the Observer emphasizes attention, interpretation and understanding.",
      },
      {
        question: "Is the Strategist a scientifically validated personality type?",
        answer:
          "No. It is an illustrative Cosmic Dossier archetype intended for personal reflection, not a standardized psychological classification.",
      },
    ],
    relatedArchetypes: ["the-observer", "the-warden", "the-visionary"],
    relatedAssessments: [
      "big-five",
      "perfectionism",
      "intolerance-of-uncertainty",
      "defense-mechanisms",
      "psychological-flexibility",
      "attachment-style",
    ],
  },
};

export function archetypeContentBySlug(slug: string): ArchetypeContent | undefined {
  return ARCHETYPE_CONTENT[slug];
}
