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
  },
  "panic-disorder": {
  "title": "Panic Disorder: Symptoms and Treatment | Cosmic Dossier",
  "description": "Explore panic disorder, unexpected panic attacks, the fear-of-fear cycle, DSM-5-TR diagnostic thresholds, medical assessment, and evidence-based treatment.",
  "classification": "DSM-5-TR · Anxiety Disorders",
  "sections": [
    {
      "heading": "Core mechanism and internal experience",
      "paragraphs": [
        "Panic disorder is characterized by recurrent unexpected panic attacks followed by persistent concern about further attacks or their consequences, or significant changes in behavior intended to prevent them. A panic attack is an abrupt surge of intense fear or discomfort that reaches a peak within minutes. It can occur during an otherwise calm period, during sleep, or against a background of existing anxiety. The experience may be profoundly frightening even when no immediate external danger is apparent.",
        "The body's threat response can produce a racing heart, sweating, trembling, breathlessness, dizziness, and changes in perception. These sensations may be interpreted as evidence of an impending heart attack, loss of control, or another catastrophe. The interpretation can intensify fear and bodily arousal, creating a feedback loop. This cognitive model helps explain some attacks, but not everyone consciously identifies a catastrophic thought before panic begins.",
        "After an attack, the possibility of another episode may become a source of anxiety in its own right. Someone might monitor their pulse throughout the day, avoid exercise because it increases heart rate, or hesitate to travel alone. A previously ordinary sensation can acquire a threatening meaning through learning. This process is sometimes called anxiety sensitivity: fear of anxiety-related sensations and their perceived consequences.",
        "The resulting fear-of-fear cycle can be exhausting. An individual may continue working and socializing while privately organizing their activities around access to help or perceived escape routes. Others may substantially restrict their activities. The intensity of a single attack does not determine whether panic disorder is present; the recurring pattern and its aftermath are central."
      ]
    },
    {
      "heading": "DSM-5-TR diagnostic overview",
      "paragraphs": [
        "The diagnostic framework requires recurrent unexpected panic attacks. During an attack, at least four of thirteen characteristic symptoms occur: palpitations or accelerated heart rate, sweating, trembling, shortness of breath, choking sensations, chest discomfort, nausea or abdominal distress, dizziness or faintness, chills or heat sensations, numbness or tingling, derealization or depersonalization, fear of losing control, and fear of dying. Attacks with fewer symptoms can still be distressing.",
        "At least one attack must be followed by one month or more of persistent concern about additional attacks or their consequences, significant maladaptive behavioral change related to the attacks, or both. Examples include avoiding exercise or unfamiliar environments because of fear of panic. There is no requirement that attacks occur every day or at a particular weekly frequency.",
        "Unexpected attacks are distinguished from expected attacks that occur in response to an identifiable trigger. Both can occur in panic disorder, but recurrent unexpected attacks are required for the diagnosis. Clinicians must also determine that symptoms are not attributable to substances, medications, or another medical condition and are not better explained by another mental disorder.",
        "Assessment considers the circumstances of attacks, physical symptoms, avoidance, substance and medication history, and functional impact. A clinician may use a structured interview or symptom severity measure to support assessment. Neither a questionnaire nor a description of one frightening episode is sufficient to establish the diagnosis."
      ]
    },
    {
      "heading": "How panic becomes a self-reinforcing cycle",
      "paragraphs": [
        "A panic attack can establish an association between bodily sensations and perceived danger. A faster heartbeat during exercise, for example, may resemble the sensations experienced during an earlier attack. Heightened monitoring can make these ordinary fluctuations more noticeable, while fear can increase arousal further. Interoceptive conditioning is one proposed mechanism through which internal sensations acquire threat associations.",
        "Safety behaviors may provide immediate relief: repeatedly checking vital signs, carrying unnecessary emergency supplies, or leaving a situation at the first sign of anxiety. When relief follows avoidance, the behavior can be reinforced. The person may attribute safety to the precaution rather than learning that the sensation itself can sometimes be tolerated. Medically necessary precautions, however, should never be abandoned on the assumption that they are anxiety behaviors.",
        "Biological vulnerability, temperament, stressful experiences, and learning can all contribute. Panic disorder is not evidence of a weak character, nor does it require a history of trauma. Attacks may appear to arise without an obvious trigger. Understanding these mechanisms can help reduce shame without implying that a person is responsible for causing their symptoms."
      ]
    },
    {
      "heading": "Differential diagnosis and overlap",
      "paragraphs": [
        "Panic attacks are not exclusive to panic disorder. In social anxiety disorder, attacks may occur when a person anticipates scrutiny or negative evaluation. In specific phobias, attacks may occur during exposure to a feared object or situation. PTSD can involve intense arousal in response to trauma reminders. Clinicians examine the broader pattern of fear and the circumstances of attacks rather than relying on their physical intensity.",
        "Generalized anxiety disorder primarily involves persistent, difficult-to-control worry across multiple domains. Panic disorder instead centers on unexpected attacks and their consequences. Agoraphobia involves fear of situations where escape or help may be difficult if panic-like or other incapacitating or embarrassing symptoms occur. It is a separate DSM-5-TR diagnosis and can occur with or without panic disorder. Both diagnoses may be appropriate when their respective criteria are met.",
        "Cardiac arrhythmias, respiratory conditions, thyroid dysfunction, hypoglycemia, stimulant effects, and withdrawal can produce symptoms resembling panic. Medical assessment should be guided by the person's symptoms, history, and risk factors. A previous diagnosis of panic disorder does not rule out a new physical illness.",
        "New or severe chest pain, fainting, marked difficulty breathing, or other potentially dangerous symptoms require urgent medical evaluation. In the United States, call 911 for a medical emergency. It is not safe to conclude that a symptom is harmless solely because it resembles a previous panic attack."
      ]
    },
    {
      "heading": "Evidence-based treatments",
      "paragraphs": [
        "Panic-focused cognitive behavioral therapy (CBT) is an established treatment. It typically includes education about panic, examination of feared predictions, and gradual practice approaching sensations or situations that have become associated with danger. Treatment is collaborative and adapted to the person's medical circumstances, preferences, and functional goals.",
        "Interoceptive exposure is a component of panic-focused CBT that involves deliberately encountering feared bodily sensations in a planned therapeutic context. Its purpose is to develop new learning about those sensations and reduce fear-driven avoidance, not to prove that every physical symptom is harmless. A clinician can select appropriate exercises and screen for relevant medical contraindications. Situational exposure may also help when avoidance of places or activities maintains the disorder.",
        "SSRIs and SNRIs are commonly used medication options. A prescriber can discuss expected benefits, initial side effects, interactions, and the time needed to assess response. NICE advises against benzodiazepines for panic disorder because of poorer long-term outcomes. People already taking these medications should discuss any changes with their prescriber rather than stopping abruptly.",
        "Recovery does not necessarily mean never experiencing anxiety again. Meaningful improvements include reduced anticipatory fear, less reliance on unnecessary safety behaviors, and greater freedom to participate in valued activities. Treatment may need adjustment if symptoms persist or co-occurring conditions interfere. Supportive sleep habits and reviewing stimulant intake can complement, but not replace, appropriate clinical care."
      ]
    }
  ],
  "comparison": [
    [
      "Attack pattern",
      "Brief fear or occasional panic during stress.",
      "Recurrent unexpected panic attacks."
    ],
    [
      "Aftermath",
      "Concern generally settles after the event.",
      "At least one month of persistent concern or maladaptive behavioral change."
    ],
    [
      "Bodily sensations",
      "Temporary arousal without sustained fear of recurrence.",
      "Sensations may become feared signals of another attack."
    ],
    [
      "Behavior",
      "Ordinary activities generally resume.",
      "Avoidance or safety behaviors may substantially restrict activities."
    ],
    [
      "Clinical assessment",
      "An isolated attack does not establish a disorder.",
      "Full criteria and alternative medical or psychiatric explanations must be assessed."
    ]
  ],
  "related": [
    {
      "href": "/anxiety-disorders/generalized-anxiety-disorder",
      "label": "Generalized anxiety disorder"
    },
    {
      "href": "/articles/therapy-treatment-approaches",
      "label": "Therapy and treatment approaches"
    }
  ],
  "faq": [
    {
      "question": "Can a panic attack happen without an obvious trigger?",
      "answer": "Yes. Unexpected panic attacks can occur without an identifiable immediate trigger, including during sleep. Recurrent unexpected attacks are a central feature of panic disorder."
    },
    {
      "question": "Does one panic attack mean I have panic disorder?",
      "answer": "No. Diagnosis requires recurrent unexpected attacks and at least one month of persistent concern or significant maladaptive behavioral change after an attack, alongside other diagnostic requirements."
    },
    {
      "question": "Can panic disorder and agoraphobia occur together?",
      "answer": "Yes. They are separate diagnoses and can coexist. Agoraphobia centers on feared situations where escape or help may be difficult."
    },
    {
      "question": "How can I tell panic from a medical emergency?",
      "answer": "Symptoms overlap, and a symptom description alone cannot reliably distinguish them. New or severe chest pain, fainting, or marked breathing difficulty requires urgent medical assessment."
    },
    {
      "question": "Can panic disorder improve with treatment?",
      "answer": "Yes. Panic-focused CBT and appropriate medication can reduce attacks, anticipatory fear, and avoidance. Treatment should be individualized."
    }
  ],
  "references": [
    {
      "href": "https://www.nimh.nih.gov/health/publications/panic-disorder-when-fear-overwhelms",
      "label": "National Institute of Mental Health: Panic Disorder"
    },
    {
      "href": "https://www.nice.org.uk/guidance/cg113",
      "label": "NICE CG113: Generalised anxiety disorder and panic disorder in adults"
    },
    {
      "href": "https://www.psychiatry.org/psychiatrists/practice/dsm",
      "label": "American Psychiatric Association: DSM-5-TR (2022)"
    }
  ]
}
};
