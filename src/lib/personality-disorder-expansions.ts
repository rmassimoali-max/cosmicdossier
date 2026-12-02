import type { PersonalityDisorder } from "@/lib/personality-disorders";

export type ClinicalFAQ = { question: string; answer: string };
type ClinicalBase = {
  criteria: string[];
  development: string;
  differential: string;
  therapy: string;
  lookalike: string;
  faq: ClinicalFAQ[];
  references: { title: string; href?: string }[];
};

const commonFAQ = (name: string, lookalike: string): ClinicalFAQ[] => [
  {
    question: `Can ${name} improve or go into remission over time?`,
    answer:
      "Yes. Personality patterns are enduring tendencies, not immutable identities. Symptoms and impairment can change with development, supportive relationships, treatment, and changes in stress. Longitudinal research shows that categorical diagnoses can remit even when some traits remain. Improvement is individual and should not be framed as a guaranteed timetable.",
  },
  {
    question: `What is the main difference between ${name} and ${lookalike}?`,
    answer:
      "The distinction depends on the pattern's central features, developmental course, context, and functional impact, not one behavior in isolation. A clinician considers whether another condition, substance, medical issue, trauma response, or cultural context better explains the presentation.",
  },
  {
    question: `How do clinicians diagnose ${name}?`,
    answer:
      "Diagnosis involves a comprehensive clinical interview, developmental and relationship history, assessment of functioning across settings, and consideration of alternative explanations. Clinicians may use structured interviews or validated measures as aids, but no online quiz or single questionnaire establishes a diagnosis.",
  },
  {
    question: `Can someone have traits of ${name} without meeting full diagnostic criteria?`,
    answer:
      "Absolutely. Many people experience one or more related traits without the persistent, inflexible pattern and clinically significant distress or impairment required for a disorder. Traits exist on continua; a diagnosis is not a synonym for a personality description.",
  },
  {
    question:
      "What should you do if you recognize these patterns in yourself or someone close to you?",
    answer:
      "Treat recognition as a reason for curiosity, not a verdict. If the pattern causes distress or repeatedly disrupts work or relationships, consider discussing it with a licensed mental health professional. Focus conversations on specific behaviors, needs, boundaries, and impact rather than assigning a label to another person.",
  },
];

const sharedRefs = [
  {
    title:
      "American Psychiatric Association. (2022). Diagnostic and Statistical Manual of Mental Disorders (5th ed., text rev.; DSM-5-TR). https://doi.org/10.1176/appi.books.9780890425787",
    href: "https://doi.org/10.1176/appi.books.9780890425787",
  },
  {
    title:
      "World Health Organization. ICD-11: Clinical descriptions and diagnostic requirements for mental, behavioural and neurodevelopmental disorders.",
    href: "https://www.who.int/publications/i/item/9789240077263",
  },
  {
    title:
      "Widiger, T. A., & Trull, T. J. (2007). Plate tectonics in the classification of personality disorder: Shifting to a dimensional model. American Psychologist, 62(2), 71–83. https://doi.org/10.1037/0003-066X.62.2.71",
    href: "https://doi.org/10.1037/0003-066X.62.2.71",
  },
];

export const PD_EXPANSIONS: Record<string, ClinicalBase> = {
  paranoid: {
    criteria: [
      "Suspects, without sufficient basis, that others exploit, harm, or deceive them; ordinary ambiguity is repeatedly resolved toward threat.",
      "Is preoccupied with unjustified doubts about the loyalty or trustworthiness of friends or associates, often seeking proof that cannot realistically be supplied.",
      "Is reluctant to confide in others because information may be used maliciously, limiting ordinary reciprocity and support.",
      "Reads demeaning or threatening meanings into benign remarks or events, even when alternative explanations are available.",
      "Persistently bears grudges and has difficulty forgiving insults, injuries, or perceived slights.",
      "Perceives attacks on character or reputation that are not apparent to others and may react with anger or counterattack.",
      "Has recurrent, unjustified suspicions about a spouse's or partner's fidelity.",
    ],
    development:
      "No single pathway explains this presentation. Research points to interacting temperamental differences in threat sensitivity, genetic liability, adverse or unpredictable caregiving, victimization, and broader social experiences. Where betrayal or danger was real, vigilance may initially have been protective. The difficulty develops when a once-useful strategy generalizes to relationships in which the evidence is mixed or benign. Cognitive models associated with Aaron Beck describe how threat-focused assumptions guide attention and interpretation; repeated checking, withdrawal, accusation, and defensive conflict can then reinforce the original expectation. These are possible pathways, not proof of a particular childhood history. Culture, discrimination, current safety, trauma exposure, and actual relationship conduct must be considered before suspicion is called disproportionate.",
    differential:
      "PTSD hypervigilance is typically organized around trauma-related reminders, physiological arousal, and a changed sense of safety after exposure to trauma; paranoid personality patterns are broader and longstanding, though both can coexist. Delusional disorder involves one or more fixed delusions, whereas paranoid personality disorder is characterized by pervasive suspiciousness without necessarily having a psychotic-level fixed belief. Social anxiety centers on fear of embarrassment, scrutiny, or negative evaluation; the paranoid concern is more specifically that others intend harm, deception, or exploitation. Ordinary caution, justified mistrust in an unsafe environment, and careful privacy boundaries are not disorders. Clinicians examine evidence, conviction, flexibility, onset, cultural context, and impairment rather than treating disagreement or skepticism as pathology.",
    therapy:
      "Treatment begins with a reliable, transparent working relationship. The clinician explains confidentiality and its limits, collaborates on goals, and avoids demanding trust as a prerequisite for care. CBT may help identify how ambiguous events are interpreted, test alternative explanations gradually, and reduce behaviors that escalate conflict. Supportive and psychodynamic approaches can explore relational expectations at a pace the person can tolerate. Practical work may address sleep, stress, communication, and conflict repair. Insight alone often stalls when interpretations feel self-evidently protective; change is more likely when new experiences are predictable and collaboratively examined. There is no single medication for the personality pattern, although medication may be considered for co-occurring conditions or specific symptoms by a prescriber.",
    lookalike: "PTSD-related hypervigilance",
    faq: commonFAQ("Paranoid Personality Disorder", "PTSD-related hypervigilance"),
    references: [
      ...sharedRefs,
      {
        title:
          "Beck, A. T., Freeman, A., Davis, D. D., et al. (2004). Cognitive Therapy of Personality Disorders (2nd ed.). Guilford Press.",
      },
    ],
  },
  schizoid: {
    criteria: [
      "Neither desires nor enjoys close relationships, including family relationships, and generally prefers emotional distance.",
      "Almost always chooses solitary activities rather than shared pursuits.",
      "Has little, if any, interest in sexual experiences with another person.",
      "Takes pleasure in few, if any, activities, while distinguishing this longstanding pattern from a depressive episode.",
      "Lacks close friends or confidants other than first-degree relatives.",
      "Appears indifferent to praise or criticism from others.",
      "Shows emotional coldness, detachment, or flattened affectivity.",
    ],
    development:
      "The evidence does not support one universal cause. Temperamental low social reward, introversion, sensory or emotional differences, family interaction patterns, chronic stress, and genetic influences may contribute in different combinations. Some people describe a lifelong low drive for social contact; others learned that emotional distance was safer or less demanding in an environment where connection was unreliable. Attachment theory can help formulate expectations about closeness, but it cannot establish the cause of an individual diagnosis. A reinforcing loop can emerge when limited social engagement reduces opportunities to practice intimacy, while others interpret reserve as rejection and stop initiating contact. That loop may increase practical isolation without proving that the person secretly wants conventional social closeness. Developmental history and the person's own account matter.",
    differential:
      "Autism spectrum disorder involves developmental differences in social communication and restricted or repetitive patterns, interests, or sensory experiences; social motivation varies widely among autistic people. Schizoid personality disorder is not defined by those developmental features, and the two can coexist. Avoidant personality disorder involves wanting connection but avoiding it because of anticipated rejection or inadequacy; schizoid presentations are characterized more by limited desire for closeness. Major depression can cause withdrawal, reduced pleasure, and flattened expression, but typically represents a change from baseline accompanied by other depressive symptoms. Healthy introversion is a preference, not a disorder. Clinicians assess developmental onset, subjective desire, mood episodes, functioning, and whether isolation is chosen, distressing, or imposed by circumstances.",
    therapy:
      "Care should not assume that sociability is the goal. Treatment is guided by the person's priorities: reducing loneliness if it is unwanted, improving communication for work or family, addressing depression or anxiety, or making daily life more manageable. Supportive therapy can provide a consistent, low-pressure relationship. CBT may help with practical problems and co-occurring symptoms; social-skills work is useful only when the person identifies a relevant goal. Insight-oriented approaches can explore whether detachment is freely chosen or has become automatic, without treating solitude itself as pathology. Progress may look like greater agency, flexibility, and quality of life rather than a larger social circle. Medication is directed at co-occurring conditions, not schizoid personality traits themselves.",
    lookalike: "Autism spectrum disorder",
    faq: commonFAQ("Schizoid Personality Disorder", "Autism spectrum disorder"),
    references: [
      ...sharedRefs,
      {
        title:
          "Klein, D. N., & Shih, J. H. (2013). Personality disorders. In I. H. Gotlib & C. L. Hammen (Eds.), Handbook of Depression (3rd ed.). Guilford Press.",
      },
    ],
  },
  schizotypal: {
    criteria: [
      "Ideas of reference, in which ordinary events seem unusually directed at the person, while stopping short of a fixed delusion.",
      "Odd beliefs or magical thinking that influence behavior and are inconsistent with relevant cultural norms.",
      "Unusual perceptual experiences, including bodily illusions.",
      "Odd thinking and speech, such as vague, circumstantial, metaphorical, or overelaborate communication.",
      "Suspiciousness or paranoid ideation.",
      "Inappropriate or constricted affect.",
      "Behavior or appearance that is odd, eccentric, or peculiar.",
      "Lack of close friends or confidants other than first-degree relatives.",
      "Excessive social anxiety that does not diminish with familiarity and is associated with paranoid fears rather than primarily negative self-judgment.",
    ],
    development:
      "Schizotypal features are understood within a complex schizophrenia-spectrum vulnerability model. Family and twin research suggests genetic contributions, while prenatal, developmental, cognitive, and social stressors may influence expression and impairment. This does not mean that a person will develop schizophrenia, nor does it make unusual beliefs inherently pathological. Cognitive-perceptual experiences may become more salient under stress; social anxiety and suspicious interpretations can then lead to withdrawal, reducing corrective feedback and increasing isolation. Millon's personality theory and dimensional models describe how enduring traits can cluster without implying a single cause. Clinicians should consider cultural and spiritual frameworks, minority stress, sleep disruption, substances, neurological conditions, and the person's degree of distress and flexibility.",
    differential:
      "Schizophrenia involves sustained psychotic symptoms and broader changes in functioning; schizotypal personality disorder can include unusual perceptions and beliefs but does not require a schizophrenia-level psychotic episode. Autism spectrum disorder is developmental and includes social-communication differences and restricted or repetitive patterns; eccentricity or social difficulty alone cannot distinguish it. Spiritual, religious, astrological, or unconventional interests are not symptoms simply because they are unfamiliar to a clinician. The relevant questions are whether beliefs are culturally shared or personally idiosyncratic, held with unusual conviction, impairing, and accompanied by the broader pattern. Trauma, mood disorders with psychotic features, substance effects, and other medical causes also require assessment. A single unusual experience is not enough for diagnosis.",
    therapy:
      "Care is usually supportive, collaborative, and focused on the difficulties the person actually experiences. CBT-informed approaches can help examine distressing interpretations, improve coping with unusual perceptions, and reduce anxiety without humiliating or aggressively confronting the person about beliefs. Social and communication supports may help when desired. Treatment also attends to sleep, substance use, mood symptoms, and early signs of a change in reality testing. Medication is not automatically indicated for a personality diagnosis; a psychiatrist may consider it for significant co-occurring symptoms. Because unusual experiences can be sensitive to challenge, trust, pacing, and respect for cultural meaning are central. The goal is safer functioning and less distress, not forced conformity or erasure of individuality.",
    lookalike: "schizophrenia-spectrum psychosis",
    faq: commonFAQ("Schizotypal Personality Disorder", "schizophrenia-spectrum psychosis"),
    references: [
      ...sharedRefs,
      {
        title:
          "Raine, A. (2006). Schizotypal personality: Neurodevelopmental and psychosocial trajectories. Annual Review of Clinical Psychology, 2, 291–326. https://doi.org/10.1146/annurev.clinpsy.2.022305.095318",
        href: "https://doi.org/10.1146/annurev.clinpsy.2.022305.095318",
      },
    ],
  },
  antisocial: {
    criteria: [
      "Repeatedly engages in acts that are grounds for arrest, reflecting disregard for laws and social norms.",
      "Deceives others through repeated lying, aliases, or conning for personal profit or pleasure.",
      "Acts impulsively or fails to plan ahead.",
      "Is irritable and aggressive, with repeated fights or assaults.",
      "Recklessly disregards the safety of self or others.",
      "Is consistently irresponsible, such as repeatedly failing to sustain work or honor financial obligations.",
      "Shows lack of remorse, indifference to or rationalization of having hurt, mistreated, or stolen from another.",
    ],
    development:
      "The developmental picture is heterogeneous and probabilistic. Temperamental factors such as impulsivity or low fear responsiveness can interact with childhood conduct problems, neurodevelopmental vulnerabilities, trauma, inconsistent supervision, coercive family interactions, peer influences, and social adversity. Antisocial personality disorder has specific DSM-5-TR developmental requirements: the person must be at least 18, and there must be evidence of conduct disorder with onset before age 15. That history is a diagnostic criterion, not a claim that every child with conduct problems will develop the disorder. Coercive reinforcement cycles can reward intimidation, deception, or immediate gain while weakening opportunities to practice accountability and long-term planning. Protective relationships, education, stable environments, and treatment access can alter trajectories.",
    differential:
      "Narcissistic personality disorder centers on grandiosity, admiration, and entitlement; antisocial personality disorder requires a broader pattern of disregard for others' rights and the specified developmental history. Substance use can produce deception, risk-taking, aggression, and legal problems, so clinicians assess whether the pattern predates substance exposure and persists outside intoxication or withdrawal. Situational rule-breaking, survival behavior, isolated criminal conduct, and a criminal record do not by themselves establish a personality disorder. Trauma, mania, and other conditions can also affect judgment and impulse control. Diagnosis requires careful developmental and collateral history where appropriate, assessment of context, and attention to the rights and safety of others. The label should not be used as shorthand for dangerousness or moral character.",
    therapy:
      "Treatment planning emphasizes clear goals, structure, accountability, and practical reinforcement rather than relying on moral appeals or insight alone. Cognitive-behavioral interventions may target problem-solving, hostile attribution, impulsivity, and substance use; treatment of co-occurring disorders is important. Consistent boundaries and predictable consequences can make services safer and more useful for everyone involved. Evidence for specific personality-disorder treatments is more limited than for some other diagnoses, so claims of a single proven protocol should be avoided. Engagement can improve when goals connect to the person's own priorities, such as stable work, reduced conflict, or avoiding further harm. If there is immediate risk of violence or serious harm, safety planning and emergency services take priority over routine outpatient work.",
    lookalike: "narcissistic personality disorder",
    faq: commonFAQ("Antisocial Personality Disorder", "narcissistic personality disorder"),
    references: [
      ...sharedRefs,
      {
        title:
          "Fazel, S., & Danesh, J. (2002). Serious mental disorder in 23,000 prisoners: A systematic review of 62 surveys. The Lancet, 359(9306), 545–550. https://doi.org/10.1016/S0140-6736(02)07740-1",
        href: "https://doi.org/10.1016/S0140-6736(02)07740-1",
      },
    ],
  },
  borderline: {
    criteria: [
      "Frantic efforts to avoid real or imagined abandonment; ordinary separations may trigger intense distress.",
      "A pattern of unstable, intense relationships involving shifts between idealization and devaluation.",
      "Identity disturbance, with a markedly and persistently unstable self-image or sense of self.",
      "Impulsivity in at least two potentially self-damaging areas, such as spending, sex, substance use, reckless driving, or binge eating.",
      "Recurrent suicidal behavior, gestures, threats, or self-injury.",
      "Affective instability due to marked mood reactivity, with intense episodes that may last hours and sometimes days.",
      "Chronic feelings of emptiness.",
      "Inappropriate, intense anger or difficulty controlling anger.",
      "Transient, stress-related paranoid ideation or severe dissociative symptoms.",
    ],
    development:
      "Marsha Linehan's biosocial model proposes an interaction between emotional vulnerability and environments that repeatedly invalidate, punish, or misunderstand emotional communication. The model is influential, but it is not a universal biography and does not mean caregivers alone cause the disorder. Genetic liability, temperament, trauma exposure, attachment disruptions, neurobiological differences, and broader social conditions can all contribute. A reinforcing cycle may develop when intense emotion prompts urgent attempts to restore connection, those attempts strain relationships, and perceived rejection further amplifies distress. Cognitive and schema approaches associated with Beck and Jeffrey Young examine enduring expectations about abandonment, defectiveness, mistrust, and emotional deprivation. These frameworks help formulate treatment; they do not establish what happened in any one person's childhood.",
    differential:
      "Bipolar II disorder involves distinct episodes of hypomania and major depression, with changes in mood and energy lasting days or longer; borderline mood shifts are often more reactive to interpersonal events and shorter, though both diagnoses can coexist. Complex PTSD involves trauma-related disturbances in self-organization alongside core PTSD symptoms; overlap in affect regulation and relationships makes developmental trauma assessment essential. ADHD is neurodevelopmental, with persistent patterns of inattention and/or hyperactivity-impulsivity beginning in childhood; impulsivity and emotional dysregulation can overlap but do not establish borderline personality disorder. Diagnosis considers the full pattern across identity, relationships, affect, behavior, duration, and impairment. Self-harm is not unique to any diagnosis and should always be assessed directly and compassionately.",
    therapy:
      "Borderline personality disorder is treatable, and many people experience substantial improvement over time. DBT teaches mindfulness, distress tolerance, emotion regulation, and interpersonal effectiveness, while providing a structured approach to life-threatening and therapy-interfering behaviors. Mentalization-Based Treatment helps people make sense of their own and others' mental states under emotional pressure. Schema Therapy and Transference-Focused Psychotherapy address enduring relational expectations and identity integration. Treatment choice depends on needs, availability, preference, and clinician training; no single modality is right for everyone. Insight alone may not help in moments of overwhelming arousal, so effective care combines understanding with repeated skills practice, crisis planning, and a consistent therapeutic relationship. If you or someone else may act on suicidal thoughts or cannot stay safe, call or text 988 in the US or Canada, contact local emergency services, or go to an emergency department.",
    lookalike: "Bipolar II disorder",
    faq: commonFAQ("Borderline Personality Disorder", "Bipolar II disorder"),
    references: [
      ...sharedRefs,
      {
        title:
          "Linehan, M. M. (1993). Cognitive-Behavioral Treatment of Borderline Personality Disorder. Guilford Press.",
      },
      {
        title:
          "Cristea, I. A., et al. (2017). The efficacy of psychotherapies for borderline personality disorder: A systematic review and meta-analysis. JAMA Psychiatry, 74(4), 319–328. https://doi.org/10.1001/jamapsychiatry.2016.4287",
        href: "https://doi.org/10.1001/jamapsychiatry.2016.4287",
      },
    ],
  },
  histrionic: {
    criteria: [
      "Feels uncomfortable in situations where they are not the center of attention.",
      "Interaction with others is often characterized by sexually seductive or provocative behavior that is inappropriate to the context.",
      "Displays rapidly shifting and shallow expression of emotions.",
      "Consistently uses physical appearance to draw attention to self.",
      "Has a style of speech that is excessively impressionistic and lacking in detail.",
      "Shows self-dramatization, theatricality, and exaggerated expression of emotion.",
      "Is suggestible, with opinions and feelings easily influenced by others or circumstances.",
      "Considers relationships more intimate than they actually are.",
    ],
    development:
      "There is no established single cause. Temperamental expressiveness, reinforcement of attention-seeking behavior, family communication patterns, attachment experiences, and cultural expectations about gender and emotional display may all shape how the pattern develops. In some environments, dramatic expression reliably brings connection while quieter bids for care go unnoticed; over time, attention can become a central regulator of self-worth. This is a possible learning loop, not proof of manipulation or a specific family history. Millon's interpersonal model describes personality patterns in terms of strategies for obtaining reinforcement and managing vulnerability. Contemporary assessment must also account for trauma, mood symptoms, neurodivergence, and the possibility that expressive behavior is culturally normative or simply a high-extraversion style.",
    differential:
      "Borderline personality disorder includes instability in identity, relationships, affect, and impulsivity, with possible self-harm or intense abandonment sensitivity; histrionic personality disorder is more specifically organized around attention-seeking and expressive presentation. Narcissistic personality disorder centers on grandiosity, entitlement, and admiration, although attention needs can overlap. High extraversion, theatrical interests, expressive clothing, flirtation, or comfort performing are not disorders when flexible and not significantly impairing. Mania can involve increased energy, pressured speech, and disinhibition, but occurs in episodes rather than as a stable personality pattern. Clinicians assess context, duration, internal experience, interpersonal consequences, and whether the person can adjust expression to circumstances without undue distress.",
    therapy:
      "Therapy can help broaden sources of self-worth and strengthen the ability to recognize, name, and tolerate emotions without needing immediate external confirmation. CBT may examine beliefs linking visibility with value; schema and psychodynamic approaches can explore relational expectations and recurring interpersonal roles. Skills-based work can improve reflective listening, boundaries, and communication of needs. The aim is not to suppress warmth, expressiveness, sexuality, or a lively personality. It is to increase choice and reduce the distress or relationship disruption that occurs when attention becomes necessary for emotional stability. Insight alone may not shift a pattern reinforced by immediate social responses, so practice in real relationships and consistent therapeutic feedback are important.",
    lookalike: "borderline personality disorder",
    faq: commonFAQ("Histrionic Personality Disorder", "borderline personality disorder"),
    references: [
      ...sharedRefs,
      {
        title:
          "Millon, T., Grossman, S., Millon, C., Meagher, S., & Ramnath, R. (2004). Personality Disorders in Modern Life (2nd ed.). Wiley.",
      },
    ],
  },
  narcissistic: {
    criteria: [
      "Has a grandiose sense of self-importance, exaggerating achievements or expecting recognition without commensurate accomplishment.",
      "Is preoccupied with fantasies of unlimited success, power, brilliance, beauty, or ideal love.",
      "Believes they are special or unique and can be understood only by, or should associate with, high-status people or institutions.",
      "Requires excessive admiration.",
      "Has a sense of entitlement, expecting especially favorable treatment or automatic compliance.",
      "Is interpersonally exploitative, taking advantage of others to achieve personal ends.",
      "Lacks empathy or is unwilling to recognize or identify with others' feelings and needs.",
      "Is often envious of others or believes others are envious of them.",
      "Shows arrogant, haughty behaviors or attitudes.",
    ],
    development:
      "Narcissistic personality pathology is heterogeneous; no single parenting style explains it. Temperamental sensitivity, inherited traits, early relational experiences, social reinforcement, and cultural environments that reward status can interact. Otto Kernberg emphasized defensive grandiosity and aggression in some presentations, while Heinz Kohut described vulnerabilities in self-cohesion and the need for empathic responsiveness. These are influential psychodynamic formulations, not competing diagnostic tests or universal explanations. Some people show conspicuous grandiosity; others experience shame, criticism sensitivity, or withdrawal. A reinforcement loop can occur when admiration temporarily steadies self-worth, while disagreement is experienced as humiliation and answered with devaluation or defensiveness. Clinicians avoid assuming hidden fragility in every person and assess the actual presentation, context, and impairment.",
    differential:
      "Bipolar hypomania is an episodic change in mood, energy, activity, and often sleep, not a stable interpersonal pattern; grandiosity during an episode should be assessed in the context of mood history. Antisocial personality disorder requires a pervasive pattern of rights violations and a specific developmental history, whereas narcissistic personality disorder is defined by grandiosity, admiration needs, entitlement, and empathy difficulties. Healthy ambition, confidence, pride, and high self-esteem are compatible with empathy, reciprocity, accountability, and flexibility. A person can seek recognition without exploiting others or requiring special treatment. Clinicians assess persistence across contexts, interpersonal functioning, self-esteem regulation, and alternative explanations rather than equating confidence or success with pathology.",
    therapy:
      "Engagement often begins with the concern that brings the person to treatment, such as depression, conflict, shame, or a relationship breakdown. Schema Therapy and psychodynamic approaches may explore self-esteem regulation, defensive patterns, and recurring relational expectations; CBT can target rigid beliefs, hostile interpretations, and behavior that damages relationships. Mentalization-oriented work can strengthen curiosity about other minds, especially during disagreement. The therapeutic relationship offers a place to practice accountability without humiliation. Insight alone may be insufficient when defensive responses arise quickly, so change requires repeated work on emotional regulation, perspective-taking, and repair. There is no medication that treats narcissistic personality disorder itself, although co-occurring depression, anxiety, or other conditions may warrant treatment.",
    lookalike: "healthy ambition and high self-esteem",
    faq: commonFAQ("Narcissistic Personality Disorder", "healthy ambition and high self-esteem"),
    references: [
      ...sharedRefs,
      {
        title:
          "Kernberg, O. F. (1975). Borderline Conditions and Pathological Narcissism. Jason Aronson.",
      },
      { title: "Kohut, H. (1971). The Analysis of the Self. University of Chicago Press." },
    ],
  },
  avoidant: {
    criteria: [
      "Avoids occupational activities involving significant interpersonal contact because of fears of criticism, disapproval, or rejection.",
      "Is unwilling to become involved with people unless certain of being liked.",
      "Shows restraint within intimate relationships for fear of being shamed or ridiculed.",
      "Is preoccupied with being criticized or rejected in social situations.",
      "Is inhibited in new interpersonal situations because of feelings of inadequacy.",
      "Views self as socially inept, personally unappealing, or inferior to others.",
      "Is unusually reluctant to take personal risks or engage in new activities because they may prove embarrassing.",
    ],
    development:
      "A common formulation combines behavioral inhibition or heightened sensitivity to social threat with repeated experiences of criticism, exclusion, bullying, or conditional acceptance. Genetic and temperamental contributions are possible, but no single childhood experience is required. Attachment theory can help describe how expectations of rejection shape approach and avoidance, while cognitive models associated with Beck examine beliefs such as being defective, unlikeable, or unsafe under scrutiny. Avoidance brings immediate relief, which reinforces it; over time, fewer opportunities for corrective social experiences can make feared outcomes seem increasingly certain. This cycle may be intensified by discrimination, disability-related stigma, poverty, or genuinely hostile environments, so clinicians must not frame realistic barriers as distorted thinking.",
    differential:
      "Social Anxiety Disorder centers on marked fear of scrutiny or negative evaluation in social or performance situations. Avoidant personality disorder is a more pervasive pattern involving self-concept, intimacy, and inhibition across many contexts; the diagnoses can coexist, and the distinction is not always clear-cut. Schizoid personality disorder involves limited desire for closeness, whereas avoidant presentations generally include a wish for connection that is blocked by fear. Healthy introversion is a preference for lower stimulation or smaller social settings, not a belief that one is inferior or an avoidance pattern that causes significant impairment. Clinicians assess developmental course, breadth of avoidance, distress, self-image, and actual social circumstances.",
    therapy:
      "CBT can target predictions of rejection, self-critical beliefs, safety behaviors, and avoidance through collaborative behavioral experiments and gradual exposure. Schema Therapy may address longstanding expectations of defectiveness, social exclusion, or emotional deprivation. ACT can help people move toward valued relationships while making room for anxiety rather than waiting for it to disappear. Exposure should be paced, consent-based, and connected to the person's goals, not used as forced social performance. Insight alone often leaves avoidance intact because short-term relief remains powerful; repeated real-world practice helps build new learning. Treatment may also address depression, social anxiety, trauma, and practical barriers to participation.",
    lookalike: "Social Anxiety Disorder",
    faq: commonFAQ("Avoidant Personality Disorder", "Social Anxiety Disorder"),
    references: [
      ...sharedRefs,
      {
        title:
          "Alden, L. E., & Taylor, C. T. (2004). Interpersonal processes in social phobia. Clinical Psychology Review, 24(7), 857–882. https://doi.org/10.1016/j.cpr.2004.07.006",
        href: "https://doi.org/10.1016/j.cpr.2004.07.006",
      },
    ],
  },
  dependent: {
    criteria: [
      "Has difficulty making everyday decisions without an excessive amount of advice and reassurance from others.",
      "Needs others to assume responsibility for most major areas of life.",
      "Has difficulty expressing disagreement because of fear of losing support or approval.",
      "Has difficulty initiating projects or doing things independently because of low confidence in judgment or ability, rather than lack of motivation.",
      "Goes to excessive lengths to obtain nurturance and support, including volunteering for unpleasant tasks.",
      "Feels uncomfortable or helpless when alone because of exaggerated fears of being unable to care for self.",
      "Urgently seeks another relationship as a source of care and support when a close relationship ends.",
      "Is unrealistically preoccupied with fears of being left to care for self.",
    ],
    development:
      "Possible influences include temperament, anxiety, chronic illness or disability, overprotection, restricted opportunities to practice autonomy, and family or cultural systems that distribute responsibility collectively. No single caregiving style causes the disorder. Attachment theory can help understand fears of separation, while learning models explain how another person's reassurance may reduce anxiety in the short term and unintentionally weaken confidence in independent decisions. That pattern can become self-reinforcing: uncertainty prompts reassurance-seeking, reassurance brings temporary relief, and the person gets less practice tolerating uncertainty. Clinicians must distinguish this from appropriate support needs, interdependence, caregiving roles, and the realities of unequal access to resources or safety.",
    differential:
      "Borderline personality disorder may involve intense abandonment fears, but it also includes instability in identity, affect, relationships, and impulsivity; dependent personality disorder is more centered on submissiveness, reassurance, and difficulty acting independently. Avoidant personality disorder is organized around fears of criticism and rejection, often with inhibition despite wanting relationships; dependent presentations emphasize care and guidance. Culturally normative interdependence, family obligation, disability-related support, and collaborative decision-making are not inherently pathological. The threshold concerns inflexibility, excessive fear, and impairment relative to the person's context. Clinicians assess whether support is freely chosen and reciprocal, whether autonomy is possible when needed, and whether coercion or abuse is present.",
    therapy:
      "Treatment often builds autonomy through small, collaborative experiments rather than abruptly withdrawing support. CBT can examine beliefs about incompetence, abandonment, and the consequences of disagreement. Assertiveness training and decision-making practice help develop skills that may have had little opportunity to grow. Schema Therapy can address dependency and vulnerability themes; attachment-informed work may help the person tolerate separation and negotiate mutual support. Insight alone may not change reassurance-seeking because it quickly reduces anxiety, so practice between sessions is important. Effective care respects disability, culture, and genuine interdependence while helping the person gain meaningful choice and safety. Where coercive control or abuse is present, safety and access to independent support take priority.",
    lookalike: "borderline personality disorder",
    faq: commonFAQ("Dependent Personality Disorder", "borderline personality disorder"),
    references: [
      ...sharedRefs,
      {
        title:
          "Bornstein, R. F. (2012). From dysfunction to adaptation: An interactionist model of dependency. Annual Review of Clinical Psychology, 8, 291–316. https://doi.org/10.1146/annurev-clinpsy-032511-143058",
        href: "https://doi.org/10.1146/annurev-clinpsy-032511-143058",
      },
    ],
  },
  "obsessive-compulsive": {
    criteria: [
      "Is preoccupied with details, rules, lists, order, organization, or schedules to the extent that the major point of the activity is lost.",
      "Shows perfectionism that interferes with task completion, such as being unable to finish because personal standards are not met.",
      "Is excessively devoted to work and productivity to the exclusion of leisure activities and friendships, not explained by economic necessity.",
      "Is overconscientious, scrupulous, and inflexible about morality, ethics, or values, not accounted for by cultural or religious identification.",
      "Is unable to discard worn-out or worthless objects even when they have no sentimental value.",
      "Is reluctant to delegate tasks or work with others unless they submit to exactly the person's way of doing things.",
      "Adopts a miserly spending style toward self and others; money is viewed as something to be hoarded for future catastrophes.",
      "Shows rigidity and stubbornness.",
    ],
    development:
      "OCPD likely reflects multiple influences rather than one cause. Temperamental conscientiousness, behavioral inhibition, genetic liability, family expectations, and environments that reward precision or punish mistakes may contribute. Cognitive and schema models associated with Beck and Jeffrey Young describe rigid rules about responsibility, error, control, and worth. In some families, achievement and order provide safety or approval; in others, unpredictability makes control feel essential. A reinforcement loop develops when checking, overplanning, and refusing delegation reduce uncertainty in the moment but increase workload and conflict over time. These are possible formulations, not assumptions about a person's upbringing. The same traits may be adaptive in some settings and impairing in others depending on flexibility and cost.",
    differential:
      "Obsessive-Compulsive Disorder (OCD) involves obsessions, compulsions, or both, often experienced as intrusive and unwanted; OCPD is a pervasive pattern of perfectionism, order, and control that may feel justified or consistent with the person's standards. The conditions can coexist. Autism spectrum disorder is developmental and includes social-communication differences and restricted or repetitive patterns; routines or focused interests alone do not establish OCPD. Healthy conscientiousness supports reliability while allowing priorities to shift, delegation, rest, and completion. OCPD becomes clinically relevant when rigidity repeatedly blocks goals or harms relationships. Clinicians assess motivations, intrusive thoughts, rituals, developmental history, cultural context, and functional impact rather than equating neatness with pathology.",
    therapy:
      "CBT and schema-focused approaches can identify rigid rules, all-or-nothing standards, and beliefs that mistakes are intolerable. ACT can help people act according to broader values rather than obeying every internal rule. Behavioral experiments may involve finishing a task at a reasonable standard, delegating a bounded responsibility, or protecting leisure time. Radically Open DBT is designed for overcontrol and may be considered where its model fits, but it should not be presented as an established first-line treatment specifically for OCPD. Treatment targets flexibility, relationships, and quality of life, not the removal of conscientiousness. Insight alone often fails because control is reinforced by immediate relief and a sense of correctness; repeated practice helps build tolerance for uncertainty.",
    lookalike: "Obsessive-Compulsive Disorder (OCD)",
    faq: commonFAQ(
      "Obsessive-Compulsive Personality Disorder",
      "Obsessive-Compulsive Disorder (OCD)",
    ),
    references: [
      ...sharedRefs,
      {
        title:
          "Diedrich, A., & Voderholzer, U. (2015). The diagnosis of and treatment recommendations for obsessive-compulsive personality disorder. Deutsches Ärzteblatt International, 112(41), 706–713. https://doi.org/10.3238/arztebl.2015.0706",
        href: "https://doi.org/10.3238/arztebl.2015.0706",
      },
    ],
  },
  "trait-specified": {
    criteria: [
      "Negative Affectivity: frequent and intense experiences of anxiety, emotional lability, insecurity, separation distress, or perseveration.",
      "Detachment: withdrawal from social interaction, intimacy, and emotional experience, including restricted affectivity or anhedonia.",
      "Antagonism: behaviors that place the person's needs or status above reciprocity, including manipulativeness, deceitfulness, grandiosity, or callousness.",
      "Disinhibition: impulsivity, distractibility, irresponsibility, risk-taking, or difficulty maintaining goal-directed behavior.",
      "Psychoticism: unusual beliefs and experiences, eccentricity, and cognitive or perceptual dysregulation.",
      "In the DSM-5-TR Alternative Model, clinicians also establish impairment in personality functioning, typically involving identity, self-direction, empathy, or intimacy, and assess specified trait facets.",
      "Trait elevations must be interpreted in context and cannot alone establish a personality disorder.",
    ],
    development:
      "PD-TS is a way of describing clinically significant personality dysfunction that does not fit neatly into one named category; it is not a single trait profile with one cause. The DSM-5-TR Alternative Model combines impairment in personality functioning with maladaptive trait domains. The five domains listed here are the DSM-5 Section III trait model; the traditional Section II diagnosis of Other Specified Personality Disorder has a different logic and should not be conflated with this model. ICD-11 uses a dimensional severity-and-trait approach with its own structure. Development may involve interacting temperamental, genetic, attachment, learning, and social factors. Trait expression can be amplified by chronic stress, trauma, illness, or environments that reward rigid coping. Dimensional formulation helps describe the person's actual pattern without forcing a misleading categorical fit.",
    differential:
      "Traditional categorical personality disorders require specific named patterns and thresholds; a dimensional formulation describes severity and trait configuration when presentations are mixed or subthreshold. Subclinical Big Five or PSY-5 elevations are not equivalent to a disorder: personality traits are common, continuous, and often adaptive, while diagnosis requires clinically significant dysfunction and careful exclusion of other causes. The Big Five is a normal-range trait framework; PSY-5 includes dimensions developed for psychopathology research and assessment, but scores are not diagnoses by themselves. Clinicians also distinguish enduring personality patterns from temporary reactions to trauma, mood episodes, substance effects, medical conditions, or acute stress. The key question is not whether a score is elevated, but whether self and interpersonal functioning are persistently impaired across contexts.",
    therapy:
      "Treatment is tailored to the domains of impairment and the person's priorities rather than assigned from a single label. CBT, ACT, schema therapy, mentalization-based approaches, and psychodynamic treatments may be useful depending on the formulation and evidence for the specific difficulty. Goals can include strengthening identity and self-direction, improving empathy and intimacy, regulating affect, reducing impulsivity, or managing unusual experiences. A dimensional formulation can make treatment more precise, but it still requires clear goals and ongoing review. Insight alone may not translate into change when traits are reinforced by habitual coping or current environments; skills practice, relational feedback, and measurable functional goals help bridge that gap. A trait inventory can support reflection but cannot replace a full clinical assessment.",
    lookalike: "traditional categorical personality disorders",
    faq: commonFAQ(
      "Personality Disorder—Trait Specified (PD-TS)",
      "traditional categorical personality disorders",
    ),
    references: [
      ...sharedRefs,
      {
        title:
          "Krueger, R. F., & Markon, K. E. (2014). The role of the DSM-5 personality trait model in moving toward a quantitative and empirically based approach to classifying personality and psychopathology. Annual Review of Clinical Psychology, 10, 477–501. https://doi.org/10.1146/annurev-clinpsy-032813-153732",
        href: "https://doi.org/10.1146/annurev-clinpsy-032813-153732",
      },
    ],
  },
};

type ClinicalPolish = {
  overview: string;
  closing: string;
  rows: [string, string, string][];
  faq: [string, string, string, string];
};
const POLISH: Record<string, ClinicalPolish> = {
  paranoid: {
    overview:
      "For someone who repeatedly anticipates betrayal, even ordinary ambiguity can demand considerable mental effort. Caution becomes clinically concerning when distrust is inflexible across relationships and settings, begins by early adulthood, and substantially impairs functioning. Assessment must distinguish this pattern from actual danger, discrimination, trauma-related reactions, psychosis, and substance or medical effects.",
    closing:
      "Progress might mean checking an interpretation before confronting a colleague, sharing information selectively without assuming exploitation, or repairing a disagreement without abandoning reasonable boundaries. Trust is not an obligation; the goal is greater freedom to judge each situation on its evidence.",
    rows: [
      [
        "Protect privacy and assess credibility.",
        "Seek reassurance or scan for betrayal after a breach of trust.",
        "Pervasively anticipate exploitation or deception without adequate evidence.",
      ],
      [
        "Caution alongside capacity for trust.",
        "Heightened fear or anger after reminders of betrayal.",
        "Persistent suspicion and sensitivity to perceived slights.",
      ],
      [
        "Revise judgments as evidence changes.",
        "Temporarily struggle to accept reassurance.",
        "Repeatedly interpret benign events as threatening despite contrary evidence.",
      ],
      [
        "Maintain boundaries and reciprocal relationships.",
        "Conflict or withdrawal during periods of insecurity.",
        "Enduring distrust disrupts collaboration, intimacy, or support.",
      ],
    ],
    faq: [
      "Suspiciousness can become less rigid, and relationships may become more workable with sustained support. Research on disorder-specific remission is limited, so improvement is better evaluated through reduced conflict, distress, and greater ability to consider alternatives.",
      "PTSD hypervigilance occurs in the context of trauma and accompanying PTSD symptoms such as intrusive memories and avoidance. Paranoid personality disorder involves longstanding, pervasive distrust that is not necessarily organized around trauma reminders; both can coexist.",
      "Being private, skeptical, or cautious after betrayal does not establish paranoid personality disorder. The clinical threshold involves enduring, disproportionate distrust and significant impairment, interpreted in light of actual safety and cultural context.",
      "Notice when suspicion repeatedly damages relationships or consumes attention. A clinician can help assess threat interpretations without dismissing genuine danger; with someone close, communicate clearly and maintain boundaries rather than debating a diagnosis.",
    ],
  },
  schizoid: {
    overview:
      "A preference for solitude is not itself a clinical problem. Schizoid personality disorder concerns a longstanding pattern of interpersonal detachment and restricted emotional expression that is pervasive, inflexible, and associated with significant impairment or distress. Assessment considers early developmental history, autism, depression, cultural expectations, and other explanations rather than assuming that every reserved person experiences closeness in the same way.",
    closing:
      "Meaningful progress may involve communicating a need for space, finding a manageable form of connection, or addressing practical isolation without increasing social demands unnecessarily. The person's own priorities, rather than an ideal of extraversion, should guide treatment.",
    rows: [
      [
        "Enjoy solitude and choose meaningful contact.",
        "Withdraw to recover from relational overload.",
        "Show pervasive detachment and limited desire for close relationships.",
      ],
      [
        "Experience pleasure and emotion with or without company.",
        "Feel temporarily numb or depleted after stress.",
        "May show persistently restricted affect or limited pleasure.",
      ],
      [
        "Engage socially when desired or necessary.",
        "Need time alone before reconnecting.",
        "Detachment remains inflexible across situations.",
      ],
      [
        "Maintain chosen relationships and daily responsibilities.",
        "Temporarily reduce contact during overload.",
        "Limited engagement contributes to significant interpersonal or occupational impairment.",
      ],
    ],
    faq: [
      "Functioning can improve, particularly when treatment addresses unwanted isolation, depression, or practical interpersonal difficulties. Evidence on schizoid-specific remission is sparse, and improvement does not require becoming outgoing.",
      "Autism involves early developmental social-communication differences and restricted or repetitive behaviors or interests, which are not required for schizoid personality disorder. Schizoid presentations center on interpersonal detachment and restricted emotional expression; social motivation varies in autism.",
      "Introversion, enjoying solitary hobbies, and limited social energy are normal variations. Autism-related social differences are also not evidence of schizoid personality disorder by themselves; a clinician considers the complete pattern and its impact.",
      "Ask whether solitude is freely chosen or whether the pattern interferes with goals or causes distress. Seek an assessment if functioning suffers, and respect another person's preferences rather than pressuring them into conventional sociability.",
    ],
  },
  schizotypal: {
    overview:
      "Unusual associations, imaginative interests, and eccentric expression can coexist with healthy functioning. Schizotypal personality disorder involves a pervasive, longstanding combination of interpersonal difficulties and cognitive-perceptual or behavioral differences that causes significant impairment or distress. Clinicians consider early adult onset, cultural and spiritual context, reality testing, developmental conditions, mood, and substance or medical effects.",
    closing:
      "Progress can include less distress around unusual experiences, improved communication, and a clearer plan for recognizing changes in reality testing. Treatment should protect individuality while helping the person navigate daily life and seek timely support when symptoms intensify.",
    rows: [
      [
        "Explore unconventional ideas with curiosity.",
        "Seek meaning in coincidences during uncertainty.",
        "Experience pervasive unusual beliefs or perceptions alongside interpersonal difficulties.",
      ],
      [
        "Enjoy imagination without losing perspective.",
        "Feel anxious or suspicious under pressure.",
        "May experience persistent social anxiety, suspiciousness, or unusual perceptions.",
      ],
      [
        "Consider multiple explanations.",
        "Temporarily attach greater significance to ambiguous events.",
        "Cognitive-perceptual and interpersonal patterns remain inflexible.",
      ],
      [
        "Maintain functioning despite eccentric interests.",
        "Experience temporary distraction or withdrawal.",
        "Enduring difficulties interfere with relationships or daily functioning.",
      ],
    ],
    faq: [
      "Symptoms and functioning can improve with individualized support, although evidence for disorder-specific remission is limited. Changes in unusual perceptions or reality testing warrant clinical attention rather than assumptions about progression to schizophrenia.",
      "Schizophrenia is characterized by a psychotic syndrome with specific symptom, duration, and functional requirements. Schizotypal personality disorder involves enduring interpersonal and cognitive-perceptual differences without requiring sustained psychosis.",
      "Eccentricity, imaginative thinking, and culturally shared spiritual beliefs do not establish schizotypal personality disorder. Assessment considers distress, impairment, reality testing, and the broader pattern.",
      "If unusual experiences become frightening or interfere with daily life, consult a mental health professional. Respond to another person's distress respectfully, and seek urgent assessment for a marked change in reality testing or safety.",
    ],
  },
  antisocial: {
    overview:
      "The clinical focus is a persistent pattern of disregarding others' rights, not a person's social popularity or criminal record. DSM-5-TR requires adulthood and evidence of conduct disorder beginning before age 15, alongside the relevant enduring adult features. Assessment considers impairment, developmental context, substance effects, and whether behavior occurs exclusively during schizophrenia or bipolar disorder.",
    closing:
      "Useful outcomes include fewer harmful actions, more reliable commitments, improved impulse control, and greater accountability for consequences. Treatment goals should be concrete and measurable, with safety and the rights of others remaining central.",
    rows: [
      [
        "Assert interests while respecting others' rights.",
        "Become defensive or impulsive during conflict.",
        "Repeatedly disregard others' rights across settings.",
      ],
      [
        "Experience frustration with capacity for remorse.",
        "Feel anger or urgency under perceived threat.",
        "May show recurrent irritability or limited remorse for harm.",
      ],
      [
        "Adjust behavior after feedback.",
        "Temporarily prioritize immediate relief or gain.",
        "Persist in harmful or irresponsible behavior despite consequences.",
      ],
      [
        "Pursue goals within reciprocal obligations.",
        "Experience isolated conflict or poor judgment.",
        "Enduring rights violations and irresponsibility disrupt functioning and safety.",
      ],
    ],
    faq: [
      "Antisocial behavior may decline over adulthood, and treatment can address specific difficulties such as impulsivity, substance use, or aggression. Reduced harmful behavior is meaningful even when other traits persist; evidence for a single effective disorder-specific treatment remains limited.",
      "Narcissistic personality disorder centers on grandiosity, admiration, entitlement, and empathy difficulties. Antisocial personality disorder requires a broader pattern of rights violations and evidence of conduct disorder before age 15, with diagnosis restricted to adults.",
      "An isolated lie, impulsive act, or criminal conviction does not establish antisocial personality disorder. The developmental history and persistent pattern of rights violations are essential.",
      "If harmful behavior is recurring, seek professional support focused on accountability, impulse control, and any substance use. If someone else's conduct threatens your safety, prioritize boundaries and practical protection rather than attempting to diagnose them.",
    ],
  },
  borderline: {
    overview:
      "Emotional and interpersonal instability can make a change in closeness feel disproportionately urgent. Borderline personality disorder is diagnosed when the relevant pattern is enduring, pervasive, inflexible, traceable to adolescence or early adulthood, and significantly impairing. Clinicians assess identity, relationships, affect, impulsivity, trauma, mood episodes, and other explanations; intense feelings alone do not establish the diagnosis.",
    closing:
      "Progress may be visible in a longer pause before acting on an urge, a safer response to perceived rejection, or a repaired relationship after conflict. Recovery involves building a life that feels worth living as well as reducing symptoms; setbacks do not erase gains.",
    rows: [
      [
        "Value closeness while retaining a stable sense of self.",
        "Seek urgent reassurance after perceived separation.",
        "May experience pervasive instability in relationships and self-image.",
      ],
      [
        "Feel strong emotions that can be regulated.",
        "Experience temporary abandonment fear or emotional flooding.",
        "Marked affective reactivity, emptiness, or intense anger may recur.",
      ],
      [
        "Use coping skills and tolerate disagreement.",
        "Struggle to regulate during an attachment trigger.",
        "Recurrent dysregulation or impulsivity can persist across contexts.",
      ],
      [
        "Maintain relationships despite ordinary conflict.",
        "Experience temporary disruption after relational stress.",
        "Significant impairment may include unstable relationships or self-harm.",
      ],
    ],
    faq: [
      "Yes. Longitudinal studies of borderline personality disorder show that many people eventually no longer meet full diagnostic criteria, although social and occupational recovery may take longer. Structured psychotherapy can help reduce symptoms and improve functioning.",
      "Bipolar II disorder involves distinct hypomanic and major depressive episodes, with sustained changes in mood and energy. Borderline personality disorder involves enduring instability in identity, relationships, and affect, often with shorter interpersonal-triggered mood shifts; the two can coexist.",
      "Abandonment fears, emotional sensitivity, and occasional impulsivity can occur without borderline personality disorder. Diagnosis requires the broader enduring pattern and significant impairment, not a single intense relationship or emotional episode.",
      "Consider a clinician familiar with BPD and structured therapies such as DBT if these patterns repeatedly cause distress. With a loved one, validate feelings while maintaining boundaries; seek immediate crisis support if there is a risk of self-harm.",
    ],
  },
  histrionic: {
    overview:
      "Expressiveness and enjoyment of attention are not inherently problematic. Histrionic personality disorder describes a pervasive, inflexible pattern of excessive emotional expression and attention seeking beginning by early adulthood and associated with significant impairment or distress. Clinicians consider cultural norms, gender bias, mood episodes, and the difference between outward expression and subjective emotional depth.",
    closing:
      "Growth can mean expressing a need directly, tolerating a conversation in which someone else receives attention, or maintaining a relationship without escalating emotional intensity. The aim is greater choice and reciprocity, not less warmth or creativity.",
    rows: [
      [
        "Enjoy visibility and expressive connection.",
        "Seek extra attention when feeling overlooked.",
        "Pervasively rely on attention-seeking and expressive behavior.",
      ],
      [
        "Express feelings with contextual flexibility.",
        "Feel temporarily distressed when validation is absent.",
        "May show rapidly shifting or exaggerated emotional expression.",
      ],
      [
        "Share attention and adapt to the setting.",
        "Amplify expression during insecurity.",
        "Repeatedly struggle to adjust attention-seeking behavior to context.",
      ],
      [
        "Maintain reciprocal relationships and responsibilities.",
        "Experience temporary misunderstandings or conflict.",
        "Enduring patterns impair relationships or functioning.",
      ],
    ],
    faq: [
      "Greater emotional awareness, reciprocal communication, and flexibility around attention are possible treatment goals. Disorder-specific remission research is limited, so progress should be assessed through functioning rather than promises of a particular outcome.",
      "Borderline personality disorder involves broader instability in identity, affect, relationships, and impulsivity. Histrionic personality disorder is defined more specifically by pervasive excessive emotional expression and attention seeking, although overlapping features can occur.",
      "Enjoying performance, dressing expressively, or being highly extraverted does not establish histrionic personality disorder. Clinical concern arises when the broader pattern is inflexible and significantly impairing.",
      "Notice whether attention needs or expressive behavior repeatedly create distress or misunderstandings. A clinician can help explore these patterns; with another person, discuss concrete interactions rather than criticizing their personality or emotional style.",
    ],
  },
  narcissistic: {
    overview:
      "Confidence, ambition, and the desire for recognition exist throughout the normal personality range. Narcissistic personality disorder concerns an enduring, pervasive pattern of grandiosity, admiration needs, and empathy difficulties that is inflexible and significantly impairing. Presentations vary, and assessment must consider developmental history, mood episodes, cultural context, and actual interpersonal functioning rather than presuming hidden insecurity in every case.",
    closing:
      "Progress can include tolerating feedback without retaliating, recognizing another person's needs during disagreement, and repairing harm without treating accountability as humiliation. Healthy ambition need not disappear for relationships to become more reciprocal.",
    rows: [
      [
        "Pursue achievement and appreciate recognition.",
        "Seek extra validation after criticism or failure.",
        "Pervasive grandiosity, admiration needs, or entitlement shape relationships.",
      ],
      [
        "Feel pride and disappointment without losing perspective.",
        "Experience temporary shame or defensiveness.",
        "May experience recurring anger, envy, or self-esteem dysregulation.",
      ],
      [
        "Accept feedback and acknowledge limitations.",
        "Become temporarily defensive under threat.",
        "Repeatedly resist accountability or perspective-taking.",
      ],
      [
        "Balance achievement with mutual respect.",
        "Experience conflict during status or self-worth threats.",
        "Enduring entitlement or empathy difficulties impair reciprocity.",
      ],
    ],
    faq: [
      "Narcissistic traits and interpersonal functioning can change, although treatment-outcome research specific to NPD is limited. Progress may involve more stable self-esteem, greater empathy, and less damaging responses to criticism rather than a complete personality transformation.",
      "Healthy ambition permits mutual respect, realistic self-appraisal, and flexibility when recognition is absent. Narcissistic personality disorder involves a pervasive, impairing pattern of grandiosity, admiration needs, and empathy difficulties, not simply confidence or achievement.",
      "Pride, competitiveness, and sensitivity to criticism can occur without NPD. A diagnosis requires a broader enduring pattern and significant impairment; neither success nor an isolated selfish action is diagnostic.",
      "If criticism or relationship conflict repeatedly triggers damaging responses, consider a clinician experienced in personality difficulties. If someone else's behavior is harmful, focus on boundaries and accountability rather than proving a diagnosis.",
    ],
  },
  avoidant: {
    overview:
      "Wanting connection while expecting rejection can turn ordinary social decisions into repeated calculations of risk. Avoidant personality disorder involves enduring, pervasive social inhibition, feelings of inadequacy, and sensitivity to negative evaluation that significantly restrict functioning. Clinicians consider early adult onset, social anxiety, depression, neurodevelopmental differences, actual exclusion, and cultural context.",
    closing:
      "Progress might involve attending a valued activity despite uncertainty, expressing an opinion without rehearsing it endlessly, or accepting kindness without immediately discounting it. The goal is a wider range of choices, not compulsory extraversion.",
    rows: [
      [
        "Prefer selective social contact.",
        "Withdraw after criticism or anticipated rejection.",
        "Pervasively avoid desired contact because of inadequacy and rejection fears.",
      ],
      [
        "Feel ordinary shyness or social uncertainty.",
        "Experience heightened shame or anticipatory anxiety.",
        "Persistent feelings of inferiority and sensitivity to negative evaluation.",
      ],
      [
        "Participate when personally meaningful.",
        "Need reassurance or time before reengaging.",
        "Avoidance remains rigid despite a wish for connection.",
      ],
      [
        "Maintain chosen relationships and opportunities.",
        "Temporarily miss social opportunities.",
        "Enduring inhibition restricts intimacy, work, and participation.",
      ],
    ],
    faq: [
      "Avoidance and self-critical beliefs can become less restrictive through treatment and repeated corrective experiences. Evidence supports addressing social anxiety and avoidance, though the course of avoidant personality disorder varies and improvement may be gradual.",
      "Social anxiety disorder centers on fear of scrutiny or negative evaluation in social situations. Avoidant personality disorder involves a pervasive pattern extending into self-concept and intimacy; overlap is substantial and both diagnoses may apply.",
      "Shyness, introversion, and fear of rejection are common and do not establish avoidant personality disorder. The clinical threshold concerns enduring inhibition, inadequacy, and impairment, not how much someone enjoys socializing.",
      "If fear repeatedly blocks relationships or opportunities you value, consider professional assessment and gradual, supported practice. With someone close, offer predictable invitations without pressure or treating withdrawal as a personal rejection.",
    ],
  },
  dependent: {
    overview:
      "Relying on trusted people is a normal part of human life. Dependent personality disorder concerns a pervasive, inflexible need for care accompanied by submissiveness and separation fears that significantly impair functioning, beginning by early adulthood. Assessment distinguishes the pattern from disability-related support, cultural interdependence, coercion, and temporary responses to loss or illness.",
    closing:
      "Growth may mean making a small decision independently, disagreeing without immediately seeking reassurance, or remaining connected while spending time apart. Support and autonomy can coexist; treatment should expand agency without withdrawing necessary care.",
    rows: [
      [
        "Seek advice while retaining personal agency.",
        "Request repeated reassurance during uncertainty.",
        "Pervasively rely on others to assume responsibility or provide care.",
      ],
      [
        "Feel secure in mutual support.",
        "Experience temporary separation anxiety or helplessness.",
        "Persistent fears of being unable to manage independently.",
      ],
      [
        "Make decisions alone when necessary.",
        "Struggle temporarily to disagree or act independently.",
        "Submissiveness and reassurance seeking remain inflexible.",
      ],
      [
        "Maintain reciprocal, freely chosen support.",
        "Experience temporary difficulty with decisions or separation.",
        "Enduring dependency restricts autonomy and may undermine boundaries.",
      ],
    ],
    faq: [
      "Confidence and independent decision-making can improve through gradual practice and supportive treatment. Disorder-specific remission research is limited, but increased agency and safer relationships are meaningful indicators of progress.",
      "Borderline personality disorder involves instability in identity, affect, relationships, and impulsivity, sometimes with intense abandonment fears. Dependent personality disorder centers on excessive need for care, submissiveness, and difficulty functioning independently.",
      "Seeking advice, valuing family obligations, or needing disability-related support is not evidence of dependent personality disorder. The clinical pattern involves excessive fear and inflexibility that impair functioning in context.",
      "Consider professional support if fear of losing care repeatedly prevents you from making decisions or setting boundaries. With someone close, encourage their choices without abruptly removing necessary support; prioritize safety if coercion is present.",
    ],
  },
  "obsessive-compulsive": {
    overview:
      "Precision and conscientiousness can be valuable until standards repeatedly defeat the goals they were meant to serve. OCPD involves a pervasive, inflexible preoccupation with order, perfectionism, and control that impairs functioning and begins by early adulthood. Assessment distinguishes it from OCD symptoms, autism-related routines, cultural values, economic necessity, and healthy diligence.",
    closing:
      "Progress can mean completing a task at a workable standard, delegating without excessive monitoring, or protecting leisure and relationships despite unfinished work. The goal is to retain useful conscientiousness while making room for uncertainty and other people's methods.",
    rows: [
      [
        "Value accuracy and reliability.",
        "Increase planning or checking when uncertainty rises.",
        "Pervasively prioritize perfectionism, order, and control over flexibility.",
      ],
      [
        "Feel satisfaction from good work.",
        "Experience temporary anxiety about mistakes.",
        "May experience recurring tension or frustration when standards are not met.",
      ],
      [
        "Adjust standards to priorities and deadlines.",
        "Temporarily become more controlling under pressure.",
        "Rigid standards persist even when they prevent completion or cooperation.",
      ],
      [
        "Finish tasks and preserve time for relationships.",
        "Experience temporary overwork or conflict.",
        "Enduring perfectionism and rigidity impair productivity or relationships.",
      ],
    ],
    faq: [
      "Perfectionism and rigidity can become more flexible with treatment and repeated practice tolerating uncertainty. OCPD-specific treatment research is limited, so improvement is best assessed through task completion, relationships, and quality of life.",
      "OCD involves obsessions, compulsions, or both, often experienced as intrusive or unwanted. OCPD involves enduring perfectionism, order, and control that may feel justified; the two conditions can coexist.",
      "Being organized, hardworking, or careful does not establish OCPD. The clinical threshold involves inflexibility and impairment, such as standards repeatedly preventing completion or damaging relationships.",
      "If perfectionism repeatedly blocks completion, rest, or collaboration, consider a clinical assessment that distinguishes OCPD from OCD and other explanations. With someone close, negotiate practical standards and boundaries rather than labeling their diligence.",
    ],
  },
  "trait-specified": {
    overview:
      "Some clinically significant personality difficulties span several trait domains without matching a single named category. The DSM-5-TR Alternative Model requires impairment in personality functioning and a specified maladaptive trait profile, with enduring, pervasive, inflexible features not better explained by other conditions or developmental and cultural context. A dimensional description is not a diagnosis based solely on elevated questionnaire scores.",
    closing:
      "Progress should be measured against the individual's formulation: stronger identity, more reciprocal relationships, improved impulse control, or greater tolerance of emotion may matter more than changes in any single trait score. Goals should be revised as functioning changes.",
    rows: [
      [
        "Show a varied, flexible personality trait profile.",
        "Experience temporary shifts in traits during stress.",
        "Show specified maladaptive traits alongside significant personality dysfunction.",
      ],
      [
        "Experience a broad range of emotions and perspectives.",
        "Become more reactive, withdrawn, or impulsive under strain.",
        "May show enduring difficulties across one or more pathological trait domains.",
      ],
      [
        "Adapt behavior to context and goals.",
        "Temporarily rely on a narrower coping repertoire.",
        "Maladaptive traits remain pervasive and inflexible.",
      ],
      [
        "Maintain workable identity, goals, and relationships.",
        "Experience context-dependent disruption.",
        "Significant impairment in self or interpersonal functioning accompanies trait elevations.",
      ],
    ],
    faq: [
      "Personality functioning and maladaptive trait expression can change over time. Because PD-TS encompasses diverse profiles, there is no single expected remission trajectory; progress depends on the specific impairments and treatment goals.",
      "Traditional categorical personality disorders use named diagnostic patterns and thresholds. PD-TS in the DSM-5-TR Alternative Model describes significant personality dysfunction with specified maladaptive traits when a named alternative-model type does not fit; it is not simply a high trait score.",
      "Yes. Negative affectivity, detachment, antagonism, disinhibition, or unusual experiences can vary without establishing personality disorder. Clinical assessment must establish significant personality dysfunction and the other diagnostic requirements.",
      "If several enduring patterns interfere with identity, goals, or relationships, seek a clinician who can assess personality functioning and trait dimensions. Use questionnaire results as conversation starters rather than diagnostic verdicts.",
    ],
  },
};
export type ClinicalExpansion = ClinicalBase & {
  overview: string;
  closing: string;
  rows: ClinicalPolish["rows"];
};
export function getClinicalExpansion(pd: PersonalityDisorder): ClinicalExpansion {
  const base = PD_EXPANSIONS[pd.slug];
  const polish = POLISH[pd.slug];
  if (!base || !polish) throw new Error(`Missing clinical expansion for ${pd.slug}`);
  const answers = {
    0: polish.faq[0],
    1: polish.faq[1],
    3: polish.faq[2],
    4: polish.faq[3],
  } as Record<number, string>;
  return {
    ...base,
    overview: polish.overview,
    closing: polish.closing,
    rows: polish.rows,
    faq: base.faq.map((item, index) => ({ ...item, answer: answers[index] ?? item.answer })),
  };
}
