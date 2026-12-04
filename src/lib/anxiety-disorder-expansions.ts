export interface AnxietyGuide {
  title: string;
  description: string;
  classification: string;
  sections: { heading: string; paragraphs: string[] }[];
  comparison: [string, string, string][];
  related: { href: string; label: string }[];
  faq: { question: string; answer: string }[];
  references: { href: string; label: string }[];
}

export const anxietyGuides: Partial<Record<string, AnxietyGuide>> = {
  "generalized-anxiety-disorder": {
    title: "Generalized Anxiety Disorder (GAD) | Cosmic Dossier",
    description: "Learn how generalized anxiety disorder differs from everyday worry, including DSM-5-TR criteria, physical symptoms, overlapping conditions, and treatment.",
    classification: "DSM-5-TR · Anxiety Disorders",
    sections: [
      { heading: "Core mechanism and internal experience", paragraphs: [
        "Generalized anxiety disorder (GAD) involves persistent, excessive worry across several areas of life. Work, finances, health, family safety, and ordinary responsibilities can all become subjects of apprehension. The concern is often about plausible events rather than impossible ones. What distinguishes the disorder is not the mere presence of realistic concerns, but the intensity, persistence, difficulty controlling the worry, and resulting distress or impairment.",
        "Imagine finishing a demanding work assignment and briefly feeling relieved, only to find that attention has shifted to an upcoming medical appointment or a family member who has not replied to a message. In GAD, resolving one concern may not settle the broader state of apprehension. The mind can continue searching for the next uncertainty. This is an illustrative experience, not a universal description of the disorder.",
        "Worry is often verbal and future-oriented: a chain of questions about what might happen and how one might prevent it. Some people experience worry as preparation or responsibility, making disengagement feel risky. Others recognize that their thinking has become repetitive but cannot readily redirect attention. Intolerance of uncertainty is one useful psychological model of this process, not a diagnostic criterion or a complete explanation of every case.",
        "The physical experience matters too. Muscle tension, fatigue, restlessness, disrupted sleep, and difficulty concentrating can accompany sustained anxiety. A person may appear organized or productive while privately spending considerable energy anticipating problems. Others may postpone decisions or struggle to finish ordinary tasks. Neither visible competence nor visible distress alone determines whether a clinical disorder is present."
      ]},
      { heading: "DSM-5-TR diagnostic overview", paragraphs: [
        "Clinicians assess whether excessive anxiety and worry about multiple events or activities occur more days than not for at least six months, and whether the person finds the worry difficult to control. The six-month threshold describes the diagnostic pattern; it does not mean someone should wait six months before seeking help.",
        "In adults, the anxiety and worry must be associated with at least three of six symptoms: restlessness or feeling on edge, easy fatigability, difficulty concentrating or the mind going blank, irritability, muscle tension, and sleep disturbance. At least some of these symptoms must have been present more days than not over the preceding six months. Children require only one associated symptom.",
        "The anxiety, worry, or physical symptoms must cause clinically significant distress or impairment in social, occupational, or other important areas of functioning. Clinicians also consider whether symptoms are attributable to a substance, medication, or another medical condition, and whether another mental disorder better explains the pattern.",
        "Assessment involves more than counting symptoms. A clinician may ask about the onset of worry, changes in daily functioning, medication and substance use, sleep, physical health, and the circumstances in which symptoms intensify. Screening questionnaires such as the GAD-7 can support assessment and track symptom severity, but a score alone cannot establish a diagnosis."
      ]},
      { heading: "How generalized anxiety can develop and persist", paragraphs: [
        "GAD has no single established cause. Genetic vulnerability, temperament, learning experiences, chronic stress, and social circumstances may interact. A history of adversity can contribute to threat sensitivity, but trauma is neither necessary nor sufficient for GAD. People with supportive backgrounds can develop the disorder, and people who have experienced adversity do not inevitably develop it.",
        "One maintenance process involves the temporary relief produced by checking, reassurance seeking, or repeatedly planning for possible outcomes. When these behaviors reduce distress, they can become more likely to recur. Over time, relying on them may limit opportunities to discover that uncertainty can be tolerated without exhaustive preparation. This learning process is not a conscious decision to remain anxious.",
        "Real-world conditions deserve equal attention. Financial insecurity, discrimination, caregiving demands, and unsafe environments can create ongoing reasons for concern. Treatment should not reduce these circumstances to faulty thinking. A useful assessment distinguishes practical problems that benefit from action from repetitive hypothetical worry that continues even when no further action is available."
      ]},
      { heading: "Differential diagnosis and overlap", paragraphs: [
        "Panic disorder centers on recurrent unexpected panic attacks and subsequent concern or behavioral change. GAD centers on sustained worry across domains. Panic attacks can occur in GAD, and both disorders may coexist. Social anxiety disorder is more specifically organized around possible scrutiny and negative evaluation, although social concerns can also form part of generalized worry.",
        "OCD involves obsessions, compulsions, or both. Repeated intrusive thoughts and ritualized attempts to neutralize distress may superficially resemble generalized worry or reassurance seeking. Clinicians examine the function and form of the behavior rather than assuming that realistic versus unrealistic thought content reliably separates the disorders. Obsessive-compulsive personality disorder instead involves a pervasive pattern of perfectionism, orderliness, and control at the expense of flexibility or efficiency. It is distinct from both GAD and OCD.",
        "Anxious attachment describes relationship-related expectations and responses, not a psychiatric diagnosis. Someone may fear rejection or abandonment without experiencing pervasive worry across other domains. Separation anxiety disorder focuses on excessive fear or anxiety concerning separation from attachment figures. Depression can also involve repetitive negative thinking, often alongside low mood or loss of interest. These patterns can overlap, and assessment should consider more than one possible explanation.",
        "Medical and substance-related explanations require particular care. Thyroid dysfunction, medication effects, stimulant use, caffeine, and withdrawal can contribute to anxiety-like symptoms. A clinician may investigate these possibilities based on history and examination. New severe chest pain, fainting, or difficulty breathing requires urgent medical attention rather than an assumption that anxiety is responsible."
      ]},
      { heading: "Evidence-based treatments", paragraphs: [
        "Cognitive behavioral therapy (CBT) is an established psychological treatment for GAD. It can help people recognize unhelpful worry processes, distinguish solvable problems from hypothetical concerns, examine predictions, and gradually reduce behaviors that maintain anxiety. Treatment may include behavioral experiments and practice tolerating uncertainty. The aim is not to eliminate every anxious thought but to reduce its control over daily decisions.",
        "Applied relaxation is another guideline-supported psychological intervention. It teaches recognition of early tension and the use of practiced relaxation skills in everyday situations. Guided self-help and psychoeducational interventions may be appropriate for some people, depending on symptom severity, preferences, access, and response to previous care. More intensive individual therapy may be appropriate when impairment is substantial.",
        "Selective serotonin reuptake inhibitors (SSRIs) and serotonin-norepinephrine reuptake inhibitors (SNRIs) are commonly used medication options. Benefits, side effects, interactions, and discontinuation effects should be discussed with a prescriber. Benzodiazepines are generally not recommended for routine long-term GAD treatment because of dependence and other risks; NICE limits their use to short-term crisis measures. Medication changes should be supervised rather than made abruptly.",
        "Sleep routines, physical activity, and reviewing caffeine or other stimulant intake may support recovery, but they are not substitutes for indicated treatment. Progress can involve improved sleep, greater participation in daily life, and less time spent responding to hypothetical threats even when occasional worry remains. A treatment plan should reflect the person's goals, circumstances, and preferences."
      ]}
    ],
    comparison: [
      ["Scope of worry", "Concern about a specific challenge or realistic uncertainty.", "Excessive worry across multiple events or activities."],
      ["Persistence", "Often changes as circumstances resolve.", "More days than not for at least six months."],
      ["Control", "Attention can usually return to other priorities.", "Worry is difficult to control."],
      ["Physical experience", "Temporary tension or disrupted sleep during stress.", "Associated symptoms form a persistent clinical pattern."],
      ["Functional impact", "Daily activities remain broadly manageable.", "Clinically significant distress or impairment."]
    ],
    related: [
      { href: "/personality-disorders/obsessive-compulsive", label: "Obsessive-compulsive personality disorder" },
      { href: "/attachment/anxious", label: "Anxious attachment" },
      { href: "/articles/therapy-treatment-approaches", label: "Therapy and treatment approaches" }
    ],
    faq: [
      { question: "Can I have GAD without panic attacks?", answer: "Yes. Panic attacks are not required for GAD. The defining pattern is excessive, difficult-to-control worry across multiple areas, with associated symptoms and clinically significant distress or impairment." },
      { question: "Is overthinking the same as generalized anxiety disorder?", answer: "No. Overthinking is an informal description of repetitive thought. GAD has specific clinical requirements involving duration, control, associated symptoms, impairment, and exclusion of other explanations." },
      { question: "Can GAD cause physical symptoms every day?", answer: "Yes. Muscle tension, fatigue, restlessness, and sleep problems may be persistent. Physical symptoms also have other possible causes, so new or unexplained symptoms warrant medical evaluation." },
      { question: "Can generalized anxiety disorder improve?", answer: "Yes. Evidence-based psychological treatments and medication can reduce symptoms and improve functioning. Recovery varies, and treatment can be adjusted when an initial approach is insufficient." },
      { question: "Do I need to wait six months to seek help?", answer: "No. Six months is a diagnostic duration requirement, not a waiting period for care. Seek support whenever anxiety causes distress or interferes with daily life." }
    ],
    references: [
      { href: "https://www.nimh.nih.gov/health/publications/generalized-anxiety-disorder-gad", label: "National Institute of Mental Health: Generalized Anxiety Disorder" },
      { href: "https://www.nice.org.uk/guidance/cg113", label: "NICE CG113: Generalised anxiety disorder and panic disorder in adults" },
      { href: "https://www.psychiatry.org/psychiatrists/practice/dsm", label: "American Psychiatric Association: DSM-5-TR (2022)" }
    ]
  }
};
