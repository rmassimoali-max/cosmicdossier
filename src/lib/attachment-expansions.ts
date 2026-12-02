import type { AttachmentSlug } from "./attachment-styles";

export type AttachmentExpansion = {
  triggers: string[];
  scripts: [string, string, string][];
  differential: string[];
  clinicalLinks: [string, string][];
  growth: string[];
  therapies: [string, string, string][];
  faq: [string, string][];
  references: string[];
};

export const ATTACHMENT_EXPANSIONS: Record<AttachmentSlug, AttachmentExpansion> = {
  "secure": {
    "triggers": [
      "Secure attachment does not prevent distress. A disagreement, unexplained absence, or loss can activate the attachment system. Mikulincer and Shaver describe security as supporting flexible proximity seeking and a return to exploration once distress subsides. A secure person can ask for help without interpreting the need itself as failure.",
      "An abrupt message may produce physical tension and concern. Rather than treating that sensation as proof of rejection, a person can consider other explanations and ask for clarification. Accurate threat appraisal means remaining open to concerning evidence as well as reassuring information. Trust is not an obligation to overlook repeated dishonesty.",
      "Co-regulation involves drawing on another person's responsive presence to manage distress. A conversation, shared quiet, or agreement about when to reconnect may help. Independent regulation remains available when support is temporarily absent. Neither capacity cancels the other.",
      "After a rupture, flexible repair involves acknowledging harm, listening to another perspective, and negotiating change. A person may need time to recover before discussing a painful subject. When boundaries are repeatedly violated, security may involve leaving rather than pursuing reconciliation. The goal is not permanent calm but enough flexibility to choose a response that fits the situation.",
      "Even a secure response may involve asking for reassurance more than once during an unusually stressful period; frequency alone does not define insecurity."
    ],
    "scripts": [
      [
        "Abrupt message",
        "I'll pretend nothing is wrong.",
        "Your message sounded shorter than usual. Is everything okay between us?"
      ],
      [
        "Overwhelming conflict",
        "We must finish this now.",
        "I want to resolve this. Can we return to it after dinner?"
      ],
      [
        "Repeated reassurance requests",
        "I'll cancel my plans.",
        "I care about you, and I'll check in tonight. I'm still keeping my plans."
      ]
    ],
    "differential": [
      "Security can resemble emotional detachment because both may involve little outward drama. The distinction becomes clearer when intimacy requires emotional participation. A secure adult can choose solitude and still respond to another person's vulnerability; defensive detachment may involve minimizing the importance of the need itself. A reserved temperament is not evidence of avoidance.",
      "Conflict avoidance is another lookalike. A relationship without arguments may be peaceful, or it may depend on one person never raising difficult subjects. Security allows disagreement without treating it as a referendum on the relationship. Postponing a discussion can be constructive when the issue is subsequently revisited.",
      "People-pleasing compliance can look generous. The question is whether kindness remains freely chosen when saying no is possible. A securely functioning adult can disappoint someone without automatically assuming affection must be earned back through accommodation. Boundaries may still feel uncomfortable.",
      "Security is not a clinical designation and cannot rule out depression, anxiety, trauma-related difficulties, or personality disorders. Someone can experience psychological symptoms while maintaining responsive relationships. Conversely, someone reporting little distress may struggle with mutual dependence. Context, flexibility, and consequences matter more than outward composure.",
      "A useful practical test is whether a person can remain emotionally engaged while expressing a limit, rather than sacrificing either connection or autonomy."
    ],
    "clinicalLinks": [],
    "growth": [
      "Maintaining security requires practicing relational capacities during periods when they become harder to access. Illness, bereavement, financial pressure, or unpredictable behavior can temporarily increase anxiety or withdrawal. Notice physical overload before attempting difficult conversations. Walking or comfortable, slower breathing may help you respond deliberately.",
      "Earned security describes the possibility of secure functioning despite adverse early experiences. In Adult Attachment Interview research, it refers specifically to secure states of mind in people reporting difficult childhood relationships. It is not identical to a secure score on a romantic attachment questionnaire. Reflective work, supportive relationships, and therapy may contribute to changing expectations.",
      "With an insecure partner, warmth works best alongside limits. Offer predictable contact and follow through on agreements without taking responsibility for eliminating every uncomfortable feeling. Anxiety does not require surrendering privacy; avoidance does not require accepting indefinite silence.",
      "Practice repair by naming your contribution without accepting responsibility for everything that happened. Ask what would make future interactions more workable and observe whether both people participate. Security is sustained through reciprocal responsiveness rather than one person's ability to absorb unlimited relational strain.",
      "Keep independent sources of meaning and support available, too. A secure partnership can be deeply important without becoming the sole place where either person processes every difficulty."
    ],
    "therapies": [
      [
        "emotionally-focused-therapy-eft",
        "Emotionally Focused Therapy",
        "Helps couples recognize interaction cycles and communicate underlying attachment needs."
      ],
      [
        "interpersonal-therapy-ipt",
        "Interpersonal Therapy",
        "Can address relationship transitions, grief, and interpersonal disputes associated with depression."
      ]
    ],
    "faq": [
      [
        "Can a securely attached person become insecure in an unhealthy relationship?",
        "Yes. Repeated betrayal, unpredictable availability, or coercion can undermine trust even when someone previously felt secure. Increased vigilance may reflect accurate learning about an unsafe environment rather than a permanent personality change. Pay attention to whether the partner responds constructively when concerns are raised, rather than measuring your security by how much uncertainty you can endure."
      ],
      [
        "What is earned secure attachment?",
        "Earned security describes secure functioning despite difficult early relationships, although its original research meaning concerns Adult Attachment Interview classifications. It may involve developing coherent understanding of one's history and more flexible expectations through later experiences. The concept does not require forgiving caregivers, recovering particular memories, or maintaining contact with people who continue to cause harm."
      ],
      [
        "How do securely attached people handle conflict?",
        "They generally have greater flexibility to express concerns, hear another perspective, and return after taking space. They may still become defensive or angry, but repair involves acknowledging impact and making changes. A temporary break is useful when both people understand its purpose and have a realistic opportunity to revisit the issue."
      ],
      [
        "Can someone be secure in friendships but insecure in romance?",
        "Yes. Expectations vary across relationships because each has its own history and emotional demands. Someone who trusts longstanding friends may become vigilant with romantic partners after experiences of inconsistency or betrayal. These differences are a reason to examine specific relationships rather than assuming a single questionnaire result describes every interpersonal experience."
      ],
      [
        "What percentage of adults have a secure attachment style?",
        "Hazan and Shaver's 1987 study reported approximately 56 percent classified themselves as secure using a three-category measure. This historical sample estimate is not a universal population rate; percentages vary by sample, culture, and measurement method. Adult attachment is also frequently measured along continuous anxiety and avoidance dimensions instead of dividing everyone into four fixed categories."
      ]
    ],
    "references": [
      "Ainsworth, Mary D. S., Blehar, Mary C., Waters, Everett, & Wall, Sally. (1978). Patterns of Attachment: A Psychological Study of the Strange Situation. Lawrence Erlbaum Associates.",
      "Hazan, Cindy, & Shaver, Phillip R. (1987). Romantic love conceptualized as an attachment process. Journal of Personality and Social Psychology, 52(3), 511–524. doi:10.1037/0022-3514.52.3.511",
      "Mikulincer, Mario, & Shaver, Phillip R. (2016). Attachment in Adulthood: Structure, Dynamics, and Change (2nd ed.). Guilford Press.",
      "Roisman, Glenn I., Padron, Elena, Sroufe, L. Alan, & Egeland, Byron. (2002). Earned-secure attachment status in retrospect and prospect. Child Development, 73(4), 1204–1219. doi:10.1111/1467-8624.00467"
    ]
  },
  "anxious": {
    "triggers": [
      "Anxious attachment often involves hyperactivating strategies: when availability feels uncertain, attention narrows toward signs of separation and efforts to restore contact intensify. Mikulincer and Shaver describe these strategies as attempts to maintain proximity when ordinary bids for support do not feel sufficient. A delayed reply may therefore occupy attention long after the practical significance of the delay has passed.",
      "Small changes in punctuation, facial expression, or routine can become emotionally salient. Hypervigilance is not necessarily accurate perception: noticing a change and knowing what it means are different things. Physical agitation, stomach tension, or difficulty concentrating may accompany the urge to obtain an answer immediately.",
      "Protest behaviors can include repeated texting, keeping score of who initiated contact, threatening to leave in hopes of being pursued, or escalating a disagreement to force reassurance. These responses may bring temporary relief while making future conversations more difficult. Their function does not excuse their impact, and not everyone with anxious attachment uses them.",
      "A useful distinction is between an unmet need and an unverified prediction. A partner who repeatedly breaks agreements presents a different problem from a partner who is unavailable during a scheduled meeting. Regulation makes it easier to recognize the difference and decide whether to request connection, negotiate expectations, or reconsider the relationship."
    ],
    "scripts": [
      [
        "Delayed text",
        "Why are you ignoring me?",
        "I'm feeling unsettled. Could you let me know when you're free to talk?"
      ],
      [
        "Partner needs space",
        "If you cared, you wouldn't leave.",
        "I can give you space. Can we agree on when we'll reconnect?"
      ],
      [
        "Feeling neglected",
        "I always make more effort than you.",
        "I've been missing our time together. Could we plan an evening this week?"
      ]
    ],
    "differential": [
      "Anxious attachment concerns expectations about availability and rejection in close relationships. Dependent personality disorder involves a broader, enduring pattern of excessive need for care, submissiveness, and difficulty acting independently. Someone may be anxious about a romantic bond while remaining confident and autonomous in practical decisions.",
      "Borderline personality disorder can include intense abandonment fears, but its diagnostic features extend beyond attachment anxiety to patterns involving identity, affect, relationships, and other symptoms. Neither repeated reassurance seeking nor emotional intensity establishes the diagnosis. Clinical assessment considers duration, impairment, developmental history, and alternative explanations.",
      "Relationship OCD is a presentation of obsessive-compulsive disorder in which intrusive doubts about a relationship or partner may prompt compulsive checking, mental reviewing, comparison, or reassurance seeking. The repeated search for certainty can resemble attachment anxiety, but the obsession-compulsion cycle is particularly important for understanding appropriate treatment. Both patterns can coexist.",
      "Codependency is a loosely defined term rather than a formal psychiatric diagnosis. It may describe self-neglect or excessive responsibility for another person's functioning, which is not inevitable in anxious attachment. Equally, distress about a genuinely unreliable partner should not be dismissed as insecurity. The relevant question is whether the response reflects current evidence, learned expectations, compulsive processes, or some combination."
    ],
    "clinicalLinks": [
      [
        "dependent",
        "Dependent Personality Disorder"
      ],
      [
        "borderline",
        "Borderline Personality Disorder"
      ]
    ],
    "growth": [
      "Begin by identifying the earliest sign of urgency rather than waiting until you have sent several messages. Put your feet on the floor, release unnecessary muscle tension, and breathe at a comfortable pace. If focusing on breathing increases distress, try walking or orienting to familiar objects instead. The aim is to create enough room to choose your next action.",
      "Write down what happened, what you fear it means, and what information you actually have. Delay a repetitive reassurance request briefly when doing so is safe, then decide whether a direct question would provide useful information. This is not a rule against asking for support; it is practice distinguishing connection from the pursuit of absolute certainty.",
      "Negotiate realistic contact expectations during calm moments. A boundary might involve declining relationships where agreed plans are repeatedly ignored, rather than monitoring someone to prevent disappointment. Maintain friendships, interests, and commitments that do not depend on a partner's immediate availability.",
      "When protest behavior has hurt someone, acknowledge the specific action and its impact without apologizing for having emotional needs. Replace accusations with a concrete request and allow the other person to respond. Over time, notice whether reassurance becomes easier to absorb and whether you can tolerate ordinary separations without abandoning your own priorities."
    ],
    "therapies": [
      [
        "cognitive-behavioral-therapy-cbt",
        "Cognitive Behavioral Therapy",
        "Can help examine catastrophic interpretations and develop more flexible responses to uncertainty."
      ],
      [
        "emotionally-focused-therapy-eft",
        "Emotionally Focused Therapy",
        "Helps couples identify pursuit and withdrawal cycles and express underlying needs."
      ],
      [
        "dialectical-behavior-therapy-dbt",
        "Dialectical Behavior Therapy",
        "Offers distress tolerance and interpersonal effectiveness skills when emotional urgency disrupts communication."
      ]
    ],
    "faq": [
      [
        "Why do anxious and avoidant partners attract each other?",
        "They do not inevitably attract each other, but pursuit and withdrawal can reinforce one another once a relationship forms. Intermittent responsiveness may intensify pursuit, while increasing pressure may encourage withdrawal, creating a cycle that feels compelling without necessarily being compatible or healthy. The cycle can change when both partners communicate needs and establish dependable expectations instead of reacting primarily to each other's defenses."
      ],
      [
        "How can I self-soothe during an anxious attachment trigger?",
        "Notice the physical urge to act, orient to your surroundings, and separate observable facts from feared interpretations. Try a brief period of ordinary activity before deciding whether to make one clear request; self-soothing should not mean ignoring genuine mistreatment or refusing all support. If reassurance seeking becomes compulsive, a clinician can help determine whether an OCD-specific approach is appropriate."
      ],
      [
        "Is anxious attachment the same as codependency or dependent personality disorder?",
        "No. Anxious attachment describes insecurity about relational availability, whereas codependency is a loosely defined interpersonal concept and dependent personality disorder has specific clinical criteria. An individual can seek reassurance frequently while functioning independently in other areas of life. The distinction matters because similar behaviors may call for different forms of professional support."
      ],
      [
        "Can anxious attachment become secure?",
        "Attachment expectations can change through repeated responsive experiences, reflection, and sometimes psychotherapy. Progress may look like recovering more quickly from uncertainty, asking directly for support, and choosing partners based on consistent behavior rather than the intensity of initial connection. There is no fixed timeline, and occasional setbacks under stress do not erase earlier progress."
      ],
      [
        "What do anxiously attached people need most from a partner?",
        "Predictability, honest communication, and responsiveness can support security, particularly when agreements are realistic and reciprocal. A partner cannot provide permanent certainty, however, and healthy support leaves room for both people's boundaries, independent activities, and emotional responsibilities. Consistent actions generally provide more useful information about availability than increasingly elaborate promises."
      ]
    ],
    "references": [
      "Ainsworth, Mary D. S., Blehar, Mary C., Waters, Everett, & Wall, Sally. (1978). Patterns of Attachment: A Psychological Study of the Strange Situation. Lawrence Erlbaum Associates.",
      "Hazan, Cindy, & Shaver, Phillip R. (1987). Romantic love conceptualized as an attachment process. Journal of Personality and Social Psychology, 52(3), 511–524. doi:10.1037/0022-3514.52.3.511",
      "Mikulincer, Mario, & Shaver, Phillip R. (2016). Attachment in Adulthood: Structure, Dynamics, and Change (2nd ed.). Guilford Press.",
      "Bartholomew, Kim, & Horowitz, Leonard M. (1991). Attachment styles among young adults: A test of a four-category model. Journal of Personality and Social Psychology, 61(2), 226–244. doi:10.1037/0022-3514.61.2.226"
    ]
  },
  "dismissive-avoidant": {
    "triggers": [
      "Mikulincer and Shaver describe deactivating strategies as attempts to limit attachment-related distress by inhibiting proximity seeking and directing attention away from vulnerability. A request for greater intimacy may register as pressure rather than an invitation. The person may focus on practical tasks, intellectual explanations, or reasons the relationship is unnecessary. These responses can occur without deliberate intent to reject a partner.",
      "Emotional suppression can reduce outward expression without eliminating underlying distress. Some people notice tension, fatigue, or irritation before recognizing sadness or fear. Others genuinely experience little conscious urgency. Neither response permits an observer to infer exactly what someone secretly feels.",
      "Fault-finding may become especially prominent when a relationship requires greater dependence. Previously minor incompatibilities suddenly seem decisive. The popular expression phantom ex describes idealizing a former partner who is no longer available; idealizing unrestricted independence can serve a similar distancing function. Neither is a formal clinical construct or a universal feature of avoidance. Real incompatibilities deserve consideration rather than automatic reinterpretation as defenses.",
      "Deactivation can preserve autonomy in the short term while limiting opportunities to receive support. A useful question is whether taking distance restores enough capacity to reconnect or becomes a substitute for addressing the issue. A planned break with a reliable return differs from withdrawing indefinitely whenever another person expresses a need."
    ],
    "scripts": [
      [
        "Partner expresses hurt",
        "You're making this into a big deal.",
        "I can see this matters to you. I want to understand what hurt."
      ],
      [
        "Conflict feels intrusive",
        "I'm done talking about this.",
        "I need thirty minutes alone to think. I'll come back at seven."
      ],
      [
        "Needing emotional support",
        "It's fine. I'll handle it myself.",
        "I'm having a difficult day. Could you sit with me for a while?"
      ]
    ],
    "differential": [
      "Dismissive-avoidant attachment is not synonymous with schizoid personality disorder. The latter involves a pervasive pattern of detachment from social relationships and restricted emotional expression, assessed in the context of clinical impairment. Attachment avoidance instead describes expectations and strategies around dependence and closeness. A person may enjoy friendships, desire romance, and nevertheless resist relying on others when distressed.",
      "Avoidant personality disorder involves pervasive social inhibition, feelings of inadequacy, and sensitivity to negative evaluation. Someone with dismissive attachment may be socially confident and comfortable initiating contact while becoming uncomfortable with emotional dependence. These distinctions describe tendencies, not mutually exclusive categories; an individual can experience more than one pattern.",
      "Healthy introversion concerns preferences for stimulation, social interaction, and solitude. An introverted person may communicate needs clearly, enjoy intimate bonds, and accept help without feeling that autonomy is compromised. The amount of time someone spends alone cannot establish their attachment orientation.",
      "Boundaries also deserve careful interpretation. Declining unwanted contact, leaving an unsafe relationship, or needing quiet after work can be appropriate regardless of attachment style. The more informative issue is whether emotional distance remains a flexible choice or repeatedly prevents a person from participating in relationships they actually want. A clinical evaluation may be useful when interpersonal difficulties cause persistent distress or impairment."
    ],
    "clinicalLinks": [
      [
        "schizoid",
        "Schizoid Personality Disorder"
      ],
      [
        "avoidant",
        "Avoidant Personality Disorder"
      ]
    ],
    "growth": [
      "Start with low-intensity moments of connection rather than forcing immediate disclosure of painful experiences. When a conversation begins to feel intrusive, notice whether your shoulders tighten, your attention drifts, or you start searching for reasons to leave. Naming the sensation privately can help distinguish overload from a considered decision about the relationship.",
      "Practice communicating a boundary before withdrawing. Specify how much time you need and when you expect to return. If you need longer, communicate that change rather than leaving the other person to guess. A boundary protects your capacity to participate; it does not require another person to stop having feelings.",
      "Build tolerance for receiving support in manageable increments. Ask a trusted person for a small favor, share an ordinary disappointment, or accept comfort without immediately repaying it. Observe whether dependence in that particular interaction actually reduces your autonomy. Choose people who respect a refusal and do not use vulnerability against you.",
      "Repair after withdrawal by acknowledging the absence and its impact. You do not need to manufacture emotional intensity to demonstrate care. A specific statement about what happened, what you needed, and how you intend to communicate next time may be more useful than a dramatic apology. Progress means having more options than distance, not giving up solitude or becoming constantly available."
    ],
    "therapies": [
      [
        "psychodynamic-therapy",
        "Psychodynamic Therapy",
        "Can explore learned expectations about dependence and the emotional functions of distancing."
      ],
      [
        "emotionally-focused-therapy-eft",
        "Emotionally Focused Therapy",
        "Helps partners identify withdrawal cycles and express needs without escalating pressure."
      ],
      [
        "internal-family-systems-ifs-therapy",
        "Internal Family Systems",
        "Offers a framework for exploring protective responses with curiosity, although attachment-specific outcome evidence remains limited."
      ]
    ],
    "faq": [
      [
        "Do dismissive-avoidant people miss their partners or feel lonely?",
        "They can, although the timing and expression of longing vary considerably. Deactivating strategies may reduce conscious attention to attachment needs, and solitude may also be genuinely enjoyable. Neither silence nor apparent composure reliably establishes whether someone misses a particular partner. Some individuals recognize longing more readily after immediate interpersonal pressure has subsided."
      ],
      [
        "Why does a dismissive-avoidant person pull away when things go well?",
        "Increasing intimacy can bring expectations of dependence, disclosure, or commitment that feel uncomfortable even in an otherwise satisfying relationship. Distancing may restore a sense of autonomy, but withdrawal can also reflect genuine incompatibility or changing preferences rather than attachment insecurity alone. Ask about the specific concern rather than assuming every request for distance conceals affection."
      ],
      [
        "What is the difference between dismissive-avoidant attachment and schizoid or avoidant personality disorder?",
        "Dismissive attachment concerns strategies for managing closeness and dependence. Schizoid personality disorder involves broader interpersonal detachment and restricted expression, whereas avoidant personality disorder involves pervasive inhibition and fear of negative evaluation. Diagnosis requires a comprehensive assessment rather than interpretation of relationship behavior alone. Neither diagnosis can be inferred from a preference for solitude or a single breakup."
      ],
      [
        "How do you communicate with a dismissive-avoidant partner without triggering shutdown?",
        "Use specific requests, avoid demanding immediate disclosure, and agree on a time to resume difficult discussions when either person needs space. You cannot guarantee another person's response, and accommodating their need for autonomy should not require abandoning your own reasonable expectations for communication. A mutually agreed return time helps distinguish a restorative pause from an unresolved withdrawal."
      ],
      [
        "Can a dismissive-avoidant person develop earned security?",
        "Yes, attachment-related expectations and behavior can become more flexible over time. Supportive relationships and reflective or therapeutic work may help someone practice receiving care, expressing needs, and returning after conflict while retaining the independence they value. Change requires their participation rather than a partner's persistence alone. Small, repeated experiences of safe dependence may be more manageable than sudden demands for disclosure."
      ]
    ],
    "references": [
      "Bowlby, John. (1988). A Secure Base: Parent-Child Attachment and Healthy Human Development. Basic Books.",
      "Bartholomew, Kim, & Horowitz, Leonard M. (1991). Attachment styles among young adults: A test of a four-category model. Journal of Personality and Social Psychology, 61(2), 226–244. doi:10.1037/0022-3514.61.2.226",
      "Mikulincer, Mario, & Shaver, Phillip R. (2016). Attachment in Adulthood: Structure, Dynamics, and Change (2nd ed.). Guilford Press.",
      "Fraley, R. Chris, & Shaver, Phillip R. (1997). Adult attachment and the suppression of unwanted thoughts. Journal of Personality and Social Psychology, 73(5), 1080–1091. doi:10.1037/0022-3514.73.5.1080"
    ]
  },
  "fearful-avoidant": {
    "triggers": [
      "Fearful-avoidant attachment describes elevated anxiety about rejection alongside elevated avoidance of dependence. In the framework developed by Mikulincer and Shaver, hyperactivating strategies intensify efforts to obtain proximity, while deactivating strategies inhibit attachment needs and encourage distance. Both tendencies can be present in one person, although their expression may alternate rather than occur simultaneously in every interaction.",
      "A partner's warmth may initially relieve uncertainty, then introduce a different concern: what happens if this person becomes important enough to hurt me? A request for commitment can therefore evoke longing and apprehension together. After withdrawing, the resulting distance may reactivate fear of abandonment. This approach-avoidance oscillation can be confusing for both people.",
      "Under perceived threat, some individuals experience freezing, difficulty speaking, or an urge to appease another person despite their own discomfort. The informal term fawn describes this latter response. These reactions are not defining criteria for fearful attachment, and their presence does not establish a trauma history. Bodily sensations can provide useful information without revealing their cause with certainty.",
      "Pulling away as intimacy deepens may temporarily reduce exposure to vulnerability, but it can also interrupt opportunities to discover that closeness is manageable. Conversely, approaching someone who repeatedly violates boundaries is not a necessary part of healing. Distinguishing present danger from anticipated danger requires attention to actual behavior, personal limits, and the specific circumstances of the relationship."
    ],
    "scripts": [
      [
        "Intimacy starts feeling overwhelming",
        "I don't think I want this anymore.",
        "I care about this relationship, and I'm feeling overwhelmed by how close we're becoming. Can we slow down?"
      ],
      [
        "A partner seems distant",
        "Forget it. I don't need you anyway.",
        "I'm worried we've become disconnected. Could we talk about what's happening?"
      ],
      [
        "Freezing during conflict",
        "Whatever you want. It doesn't matter.",
        "I'm having trouble finding my words. I need some time before I can answer honestly."
      ]
    ],
    "differential": [
      "Fearful-avoidant attachment is an adult relational construct, commonly described through high attachment anxiety and avoidance. Infant disorganized attachment is an observational classification involving contradictory or disrupted behavior in a particular caregiver context. The concepts are related in theoretical discussions but are not interchangeable measurements, and neither establishes a psychiatric diagnosis.",
      "Complex post-traumatic stress disorder, recognized in ICD-11, involves the core symptoms of PTSD together with persistent difficulties in affect regulation, negative self-concept, and relationships. Fearful attachment alone does not establish the required trauma exposure or symptom pattern. Someone may fear dependence without experiencing trauma-related re-experiencing or other core PTSD symptoms.",
      "Borderline personality disorder may involve abandonment sensitivity, unstable relationships, and emotional dysregulation. Its diagnostic framework also considers a wider pattern of symptoms, including disturbances in identity, impulsivity, and other features. A push-pull relationship dynamic is not sufficient evidence of BPD, and people with BPD do not all have the same attachment orientation.",
      "It is also important to consider the relationship itself. Alternating closeness and distance can be an understandable response to someone who behaves unpredictably or coercively. A person may feel safe in one relationship and guarded in another. Clinical assessment can help distinguish trauma symptoms, personality functioning, situational responses, and attachment expectations when difficulties persist across contexts or substantially impair daily life."
    ],
    "clinicalLinks": [
      [
        "borderline",
        "Borderline Personality Disorder"
      ]
    ],
    "growth": [
      "Begin by noticing the transition between wanting contact and wanting distance. Rather than demanding an immediate answer about the relationship, name both experiences: I want to feel close, and I am uncomfortable with how exposed I feel. Orient to the room, notice the support of the chair or floor, and allow time for physical agitation to settle. Choose grounding methods that feel tolerable rather than forcing attention inward.",
      "Build trust through small, reversible experiences. Share a preference before disclosing a painful memory, decline a request and observe whether the refusal is respected, or make a modest agreement about contact. Consistent behavior over time provides more useful evidence of safety than intense declarations of devotion.",
      "When the urge to disappear emerges, communicate the need for space and propose a realistic time to reconnect. When the urge to pursue emerges, identify the specific information or comfort you need. Neither strategy requires surrendering the right to leave a harmful relationship.",
      "Repair can include acknowledging mixed signals, explaining what you can reasonably offer, and listening to the impact on the other person. A therapist may help explore the origins of these responses without assuming every difficulty stems from childhood trauma. Progress may initially mean recognizing the oscillation sooner, then gradually making choices that reflect both the desire for connection and the need for safety."
    ],
    "therapies": [
      [
        "emotionally-focused-therapy-eft",
        "Emotionally Focused Therapy",
        "Can help partners recognize conflicting attachment needs and build more responsive interactions."
      ],
      [
        "dialectical-behavior-therapy-dbt",
        "Dialectical Behavior Therapy",
        "Provides skills for managing distress and expressing boundaries during emotionally intense interactions."
      ],
      [
        "emdr-therapy",
        "EMDR Therapy",
        "An evidence-based PTSD treatment that may be appropriate when clinically assessed trauma symptoms contribute to relational distress."
      ]
    ],
    "faq": [
      [
        "Why is fearful-avoidant attachment also called disorganized attachment?",
        "Popular adult attachment discussions often use the terms interchangeably because both involve conflicting responses to closeness. However, fearful avoidance is an adult attachment construct, while disorganized attachment originated as an observational infant classification. They are conceptually related but do not measure exactly the same phenomenon. Adult self-report measures and infant observations should therefore not be treated as equivalent assessments."
      ],
      [
        "Why do fearful-avoidants pull away right as intimacy deepens?",
        "Greater closeness may increase both the value of the relationship and the perceived consequences of being hurt. Withdrawal can temporarily reduce vulnerability, even when affection remains present. It can also reflect ordinary doubts or incompatibility, so attachment labels should not replace direct communication. A conversation about pacing may clarify whether the concern is vulnerability or an actual mismatch."
      ],
      [
        "What is the difference between fearful-avoidant attachment and Borderline Personality Disorder?",
        "Fearful avoidance describes insecurity about both abandonment and dependence. BPD is a clinical diagnosis involving a broader enduring pattern of difficulties with identity, emotion, relationships, and other symptoms. Similar relationship behaviors can occur in either context without establishing that someone meets diagnostic criteria. Professional assessment considers the wider symptom pattern, its duration, and its impact on functioning."
      ],
      [
        "How can someone with fearful-avoidant attachment build trust safely?",
        "Start with manageable disclosures and agreements, observing whether the other person respects boundaries and follows through. Gradual exposure to reliable connection can support new expectations, while maintaining independent support and the ability to decline contact helps ensure trust is based on evidence rather than pressure. Trust does not require granting unlimited access to your time, body, or private experiences."
      ],
      [
        "Can fearful-avoidant attachment heal in adulthood?",
        "Attachment expectations can become more flexible through supportive relationships, reflection, and appropriate therapy. Change may involve recognizing conflicting impulses earlier, tolerating uncertainty, and communicating before withdrawing or pursuing. Progress is individual and does not require maintaining a relationship that is unsafe or persistently unresponsive. A temporary recurrence of old responses under stress need not mean that previous gains have disappeared."
      ]
    ],
    "references": [
      "Main, Mary, & Solomon, Judith. (1990). Procedures for identifying infants as disorganized/disoriented during the Ainsworth Strange Situation. In Mark T. Greenberg, Dante Cicchetti, & E. Mark Cummings (Eds.), Attachment in the Preschool Years: Theory, Research, and Intervention (pp. 121–160). University of Chicago Press.",
      "Bartholomew, Kim, & Horowitz, Leonard M. (1991). Attachment styles among young adults: A test of a four-category model. Journal of Personality and Social Psychology, 61(2), 226–244. doi:10.1037/0022-3514.61.2.226",
      "Mikulincer, Mario, & Shaver, Phillip R. (2016). Attachment in Adulthood: Structure, Dynamics, and Change (2nd ed.). Guilford Press.",
      "Roisman, Glenn I., Padron, Elena, Sroufe, L. Alan, & Egeland, Byron. (2002). Earned-secure attachment status in retrospect and prospect. Child Development, 73(4), 1204–1219. doi:10.1111/1467-8624.00467"
    ]
  }
};
