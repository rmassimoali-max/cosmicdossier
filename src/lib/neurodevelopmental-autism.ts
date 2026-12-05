import {
  defineGuide,
  neurodevelopmentalReferences as refs,
} from "./neurodevelopmental-guide-types";

export const autismGuide = defineGuide({
  description:
    "Explore autism spectrum disorder, sensory and communication differences, adult assessment, diagnostic frameworks, and individualized support.",
  sections: [
    {
      heading: "Understanding the autism spectrum",
      paragraphs: [
        "Autism spectrum disorder (ASD) is a neurodevelopmental condition characterized by differences in social communication and interaction alongside restricted or repetitive patterns of behavior, interests, or activities. The spectrum is multidimensional: language, sensory experiences, adaptive functioning, intellectual abilities, and support needs vary independently. A person who communicates fluently may still require substantial practical support, while someone who communicates without speech may have sophisticated understanding.",
        "Social communication differences can involve interpreting indirect requests, coordinating conversation, understanding unfamiliar social conventions, or expressing emotions in ways other people readily recognize. These differences do not establish an absence of empathy or a lack of interest in relationships. Misunderstandings can arise in both directions when people with different communication styles interact. Some autistic people actively seek close relationships; others prefer fewer interactions or more predictable forms of connection.",
        "Restricted or repetitive patterns may include repetitive movements, highly focused interests, a preference for predictable routines, or sensory differences. Repetitive movements, sometimes called stimming, may support regulation, concentration, or enjoyment. Focused interests can provide meaning, expertise, and social connection. These characteristics should be understood in context rather than automatically treated as behaviors that need suppression.",
      ],
    },
    {
      heading: "Sensory experience and everyday functioning",
      paragraphs: [
        "Sensory hyperreactivity may make ordinary lighting, overlapping conversations, clothing textures, or unexpected touch difficult to tolerate. Hyporeactivity may involve reduced awareness of certain sensations or a preference for stronger sensory input. Both patterns can occur in the same person across different sensory domains. Sensory overload may contribute to withdrawal, distress, or difficulty communicating, particularly when several demands accumulate.",
        "Predictability can reduce the cognitive effort required to navigate an uncertain environment. An unexpected schedule change may therefore have consequences beyond simple disappointment. Nevertheless, preferring routines, disliking loud environments, or having an intense hobby does not establish autism. Clinical assessment examines the broader developmental pattern, its functional consequences, and alternative explanations.",
        "The neurodiversity perspective recognizes neurological variation and emphasizes dignity, autonomy, and environmental accessibility. Clinical frameworks additionally recognize that autistic people may experience significant disability and require individualized support. These perspectives can coexist: accepting someone's identity does not mean overlooking communication barriers, pain, or unmet care needs.",
      ],
    },
    {
      heading: "DSM-5-TR and ICD-11 diagnostic overview",
      paragraphs: [
        "DSM-5-TR requires persistent differences across all three social communication and interaction domains: social-emotional reciprocity, nonverbal communicative behaviors, and developing, maintaining, and understanding relationships. It also requires at least two of four categories of restricted or repetitive patterns: repetitive movements, speech or object use; insistence on sameness; highly restricted or fixated interests; and atypical sensory reactivity or interest.",
        "Characteristics must be present during the early developmental period, although they may become fully apparent only when social demands exceed capacities or may be masked by learned strategies. They must cause clinically significant impairment in important areas of functioning. The presentation must not be better explained by intellectual disability or global developmental delay alone; autism and intellectual disability can coexist when social communication is below what would be expected for the person's developmental level.",
        "DSM-5-TR describes three levels of support need, ranging from requiring support to requiring very substantial support. Severity is specified for social communication and restricted or repetitive behaviors separately. These levels are not intelligence rankings, permanent identities, or comprehensive predictions of independence. Support needs may vary across environments and over time.",
        "ICD-11 similarly describes persistent social communication and interaction differences and restricted, repetitive, or inflexible patterns with developmental onset and significant impairment. Its autism categories distinguish the presence or absence of a disorder of intellectual development and the degree of functional language impairment. These specifiers are not direct equivalents of DSM support levels.",
      ],
    },
    {
      heading: "Late recognition and adult assessment",
      paragraphs: [
        "Adults may seek assessment after years of compensating for social or sensory difficulties, particularly when work, relationships, or independent living increase demands. Learned conversational scripts, deliberate eye contact, and rehearsed social responses may obscure differences during brief interactions. Masking is not unique to autism, and not every autistic person masks.",
        "A comprehensive adult evaluation may include developmental history, current functioning, clinical interviews, observation, and standardized assessment instruments where appropriate. Information from relatives or school records can be helpful when available and safe to obtain. Screening questionnaires may identify reasons to investigate further but cannot establish a diagnosis on their own. Clinicians should consider language, cultural expectations, gender-related recognition biases, and co-occurring conditions.",
        "The purpose of assessment is not merely to attach a label. It can clarify barriers, identify appropriate accommodations, and distinguish longstanding developmental differences from difficulties that emerged after illness, trauma, or other changes. A person can seek practical support for sensory or communication needs even while diagnostic questions remain unresolved.",
      ],
    },
    {
      heading: "Differential diagnosis and overlapping conditions",
      paragraphs: [
        "Social anxiety disorder involves fear of negative evaluation and may lead to avoidance, rehearsed conversations, or discomfort with eye contact. Autism may involve differences in social communication even in comfortable settings. Both can coexist, and repeated experiences of exclusion can contribute to anxiety in autistic people. Neither social interest nor avoidance alone distinguishes the conditions.",
        "Schizoid personality disorder involves a pervasive pattern of detachment from social relationships and restricted emotional expression. Avoidant personality disorder involves social inhibition, feelings of inadequacy, and sensitivity to negative evaluation. Autism is distinguished through its developmental history and broader pattern of social communication and restricted or repetitive characteristics, not by assumptions about a person's desire for friendship.",
        "Obsessive-compulsive personality disorder involves pervasive preoccupation with orderliness, perfectionism, and control at the expense of flexibility or efficiency. Autistic routines may instead support sensory regulation, predictability, or transitions, although motivations vary. Obsessive-compulsive disorder may involve intrusive obsessions and compulsions performed to reduce distress or prevent feared outcomes. Repetitive behavior alone cannot establish which explanation applies.",
        "Complex PTSD may involve relational difficulties, emotional dysregulation, negative self-concept, and trauma-related avoidance or heightened threat sensitivity. Its ICD-11 criteria also require the core PTSD symptom pattern. Autism and trauma can coexist. Developmental history, trauma exposure, symptom timing, and functioning across contexts help clarify the relationship without assuming that all difficulties have a single cause.",
      ],
    },
    {
      heading: "Support, accessibility, and treatment",
      paragraphs: [
        "Individualized support may include clear communication, written instructions, predictable transitions, sensory accommodations, access to quiet spaces, and flexible participation arrangements. Speech-language therapy may support communication goals, including augmentative and alternative communication when appropriate. Occupational therapy may address meaningful daily activities and environmental barriers.",
        "Adapted psychological interventions may help with co-occurring anxiety, depression, or other difficulties. Adaptations can include concrete language, explicit session structure, and attention to sensory needs. Goals should be collaboratively chosen and should prioritize quality of life rather than making a person appear less autistic.",
        "Medication does not treat the core characteristics of autism itself. Clinicians may prescribe medication for particular co-occurring conditions or carefully defined clinical targets, with appropriate monitoring. Support decisions should account for the person's preferences, communication access, physical health, and potential adverse effects. Respect for autonomy includes taking distress seriously even when someone expresses it in an unfamiliar way.",
      ],
    },
  ],
  comparisons: [
    {
      heading: "Everyday traits vs. clinical assessment considerations",
      columns: ["Experience", "Everyday variation", "Clinical assessment considerations"],
      rows: [
        [
          "Social fatigue",
          "Needing rest after a demanding gathering",
          "Developmental communication pattern, sensory demands, and functional impact",
        ],
        [
          "Routine",
          "Preferring familiar plans",
          "Persistent inflexibility or substantial transition difficulties within a broader developmental pattern",
        ],
        [
          "Focused interests",
          "Enjoying a specialized hobby",
          "Intensity, flexibility, developmental history, and relationship to daily functioning",
        ],
        [
          "Sensory sensitivity",
          "Disliking a particular noise",
          "Recurring sensory differences and their impact across relevant environments",
        ],
      ],
    },
    {
      heading: "Differential diagnosis at a glance",
      columns: ["Condition", "Potential overlap", "Assessment considerations"],
      rows: [
        [
          "Social anxiety disorder",
          "Social avoidance and rehearsed interactions",
          "Fear of evaluation alongside developmental communication history",
        ],
        [
          "Schizoid personality disorder",
          "Solitude and limited outward expression",
          "Developmental communication and repetitive patterns; relationship preferences",
        ],
        [
          "Avoidant personality disorder",
          "Withdrawal and interpersonal discomfort",
          "Inadequacy, rejection fears, developmental history, and possible co-occurrence",
        ],
        [
          "Obsessive-compulsive personality disorder",
          "Rigidity and preference for structure",
          "Perfectionism and control versus broader developmental and sensory patterns",
        ],
        [
          "Complex PTSD",
          "Withdrawal, overload, and regulation difficulties",
          "Trauma-specific symptoms, developmental history, and symptom chronology",
        ],
      ],
    },
  ],
  faq: [
    {
      question: "Can an autistic person be empathetic and socially interested?",
      answer:
        "Yes. Empathy, social motivation, and communication style vary. Autism does not imply an inability to care about others or form meaningful relationships.",
    },
    {
      question: "Can autism be identified for the first time in adulthood?",
      answer:
        "Yes. Developmental characteristics may be recognized late, especially when compensation or supportive environments previously reduced their visibility. Adult assessment still considers early developmental history.",
    },
    {
      question: "Are DSM support levels equivalent to ICD-11 language specifiers?",
      answer:
        "No. DSM support levels describe support needs in two core domains, whereas ICD-11 categories distinguish intellectual development and functional language characteristics.",
    },
    {
      question: "Does sensory sensitivity alone indicate autism?",
      answer:
        "No. Sensory differences occur in multiple conditions and in people without a diagnosis. Autism assessment requires a broader developmental pattern and clinically significant impairment.",
    },
    {
      question: "Can autism and complex PTSD coexist?",
      answer:
        "Yes. Autism does not protect someone from trauma-related disorders. Assessment should consider both developmental differences and trauma-specific symptoms rather than forcing a choice between them.",
    },
  ],
  references: [
    refs.apa,
    refs.who,
    refs.autism,
    {
      label: "NICE: Autism spectrum disorder in under 19s: support and management (CG170)",
      href: "https://www.nice.org.uk/guidance/cg170",
    },
  ],
  related: [
    { label: "Autism traits self-reflection (not diagnostic)", href: "/tests/autism-quotient" },
    { label: "Social Anxiety Disorder", href: "/anxiety-disorders/social-anxiety-disorder" },
    { label: "Schizoid Personality Disorder", href: "/personality-disorders/schizoid" },
    { label: "Avoidant Personality Disorder", href: "/personality-disorders/avoidant" },
    { label: "Complex PTSD", href: "/trauma/complex-ptsd" },
    { label: "AuDHD", href: "/neurodevelopmental/audhd-co-occurring-autism-and-adhd" },
    {
      label: "Masking and Neurodivergent Burnout",
      href: "/neurodevelopmental/masking-and-neurodivergent-burnout",
    },
  ],
});
