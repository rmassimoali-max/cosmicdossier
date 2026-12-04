import type { TraumaGuide } from "./trauma-guide-types";
import { traumaReferences, traumaRelated } from "./trauma-guide-types";

export const ptsdGuide: TraumaGuide = {
  description:
    "Explore PTSD symptoms, DSM-5-TR diagnostic requirements, differential diagnosis, and evidence-based trauma treatment.",
  sections: [
    {
      heading: "Understanding post-traumatic stress disorder",
      paragraphs: [
        "Post-traumatic stress disorder (PTSD) is a clinical condition that can develop after exposure to actual or threatened death, serious injury, or sexual violence. It is not simply the experience of remembering something frightening. PTSD involves a recognizable pattern of symptoms that persists beyond the immediate aftermath and causes significant distress or impairment. Many people experience temporary distress after trauma without developing PTSD.",
        "Under DSM-5-TR, qualifying exposure can involve directly experiencing an event, witnessing it in person, learning that it happened to a close family member or friend under specified circumstances, or repeated or extreme exposure to aversive details of traumatic events. Exposure through electronic media generally does not qualify unless work-related. When learning about a death or threatened death of a close person, the event must have been violent or accidental.",
        "These criteria define a diagnostic category, not a hierarchy of suffering. Emotional neglect, humiliation, relationship loss, and chronic stress can have substantial psychological consequences even when they do not meet the PTSD exposure criterion. Appropriate care does not depend on proving that an experience was sufficiently traumatic.",
      ],
    },
    {
      heading: "Why PTSD is no longer classified as an anxiety disorder",
      paragraphs: [
        "PTSD appeared among anxiety disorders in DSM-IV. In 2013, DSM-5 moved it into the newly established category of trauma- and stressor-related disorders, a classification retained in DSM-5-TR. This change reflects the central role of qualifying exposure and the broader range of symptoms, including guilt, shame, emotional numbing, and changes in cognition.",
        "Anxiety remains an important component of many PTSD presentations. However, a person may experience prominent detachment or irritability rather than consciously feeling afraid. ICD-11 uses a narrower set of core PTSD symptoms and recognizes complex PTSD as a separate diagnosis. The two classification systems should not be treated as interchangeable symptom checklists.",
      ],
    },
    {
      heading: "The four DSM-5-TR symptom clusters",
      paragraphs: [
        "Intrusion symptoms include involuntary distressing memories, trauma-related dreams, dissociative reactions such as flashbacks, intense psychological distress at reminders, and marked physiological reactions to cues. A flashback can involve varying degrees of awareness of the present. Intrusions differ from deliberately reflecting on a difficult experience, although both may be upsetting.",
        "Avoidance involves persistent efforts to avoid distressing memories, thoughts, or feelings associated with the event, or external reminders such as places, people, conversations, and activities. Avoidance can be protective when danger is real. In safer circumstances, rigid avoidance may interfere with work, relationships, and opportunities to learn that a reminder is not necessarily a present threat.",
        "Negative alterations in cognition and mood can include difficulty recalling important aspects of the event, persistent negative beliefs, distorted blame, persistent negative emotions, diminished interest, detachment, and difficulty experiencing positive emotions. These changes may be less visible than startle reactions or nightmares. A person may continue meeting responsibilities while feeling profoundly disconnected from ordinary life.",
        "Alterations in arousal and reactivity can include irritability or angry outbursts, reckless or self-destructive behavior, hypervigilance, exaggerated startle, concentration difficulties, and sleep disturbance. These symptoms can have many causes. Their relationship to the event, onset, persistence, and impact must be assessed rather than inferred from behavior alone.",
        "For adults and children older than six, DSM-5-TR requires at least one intrusion symptom, one avoidance symptom, two negative cognition or mood symptoms, and two arousal or reactivity symptoms, alongside the exposure and other diagnostic requirements. Separate developmentally adapted criteria apply to younger children. Symptoms must persist for more than one month, cause clinically significant distress or impairment, and not be attributable to a substance or another medical condition.",
      ],
    },
    {
      heading: "How threat learning and memory interact",
      paragraphs: [
        "The nervous system learns from danger. A sound, smell, location, or interpersonal cue associated with a threatening event may later evoke a protective response even when the original danger is absent. This does not mean the brain is permanently damaged or that every strong reaction is a trauma memory.",
        "Research implicates interacting systems involved in threat detection, contextual memory, regulation, and stress physiology, including the amygdala, hippocampus, prefrontal cortex, and hypothalamic-pituitary-adrenal axis. Findings vary across individuals and studies. No brain scan, hormone measurement, or autonomic response can independently diagnose PTSD.",
        "Avoidance may be maintained through negative reinforcement: escaping a reminder reduces distress in the short term, making escape more likely in the future. This learning process can restrict activities even when a person intellectually understands that a situation is safe. Treatment can help build new learning without requiring someone to abandon reasonable precautions.",
      ],
    },
    {
      heading: "Dissociation, delayed expression, and varied presentations",
      paragraphs: [
        "DSM-5-TR includes a dissociative specifier for PTSD when persistent or recurrent depersonalization or derealization is present and not better explained by substances or medical conditions. Depersonalization involves feeling detached from oneself; derealization involves experiencing surroundings as unreal or distant. These symptoms are not required for PTSD and do not establish complex PTSD.",
        "The delayed expression specifier applies when full diagnostic criteria are not met until at least six months after the event, although some symptoms may begin earlier. Changes in circumstances, new reminders, or reduced access to support can affect how distress becomes apparent. A delayed presentation does not prove that a previously forgotten traumatic event occurred.",
        "People differ in how they describe distress, and cultural expectations influence emotional expression, help-seeking, and interpretations of symptoms. Assessment should account for these differences without assuming that a quiet presentation means minimal suffering.",
      ],
    },
    {
      heading: "Differential diagnosis and co-occurring conditions",
      paragraphs: [
        "Acute stress disorder can occur between three days and one month after qualifying trauma. It has its own symptom requirements and is not a mandatory precursor to PTSD. Many people recover from acute symptoms, while others develop PTSD without having met acute stress disorder criteria.",
        "Adjustment disorders involve clinically significant responses to identifiable stressors and do not require PTSD-type exposure. They are considered when another disorder does not better explain the symptoms. A stressful divorce, job loss, or illness may warrant assessment even without trauma-specific re-experiencing.",
        "Panic disorder involves recurrent unexpected panic attacks and persistent concern or behavioral changes related to additional attacks. Generalized anxiety disorder involves excessive, difficult-to-control worry across domains. Both can coexist with PTSD. Trauma reminders can provoke panic, but panic attacks alone do not establish PTSD.",
        "Depressive disorders can involve withdrawal, sleep disturbance, guilt, concentration problems, and loss of interest. Clinicians assess whether a depressive syndrome is present independently of trauma-specific symptoms. Substance use may develop as an attempt to manage distress and can also complicate symptom interpretation and treatment.",
        "Complex PTSD in ICD-11 requires core PTSD symptoms plus persistent disturbances in affect regulation, self-concept, and relationships. DSM-5-TR does not recognize it separately. A careful assessment considers the diagnostic framework being used, developmental history, current circumstances, and possible co-occurring conditions rather than relying on a single symptom.",
      ],
    },
    {
      heading: "Evidence-based treatment and recovery",
      paragraphs: [
        "Major clinical guidelines recommend individual trauma-focused psychotherapies for PTSD. Cognitive processing therapy (CPT) addresses trauma-related interpretations and beliefs, including persistent self-blame and assumptions about safety, trust, power, esteem, and intimacy. The goal is not to persuade someone that the event was harmless but to examine beliefs that continue to cause suffering.",
        "Prolonged exposure (PE) uses structured, collaborative engagement with trauma memories and safe avoided situations. It aims to reduce avoidance and support new learning. Exposure is not forced confrontation with an actual threat, and a clinician should adapt treatment to individual circumstances.",
        "Eye movement desensitization and reprocessing (EMDR) involves a structured protocol that includes attending to aspects of traumatic memories while engaging in bilateral stimulation. Evidence supports the complete treatment protocol for PTSD; explanations of its precise mechanisms remain debated.",
        "Trauma-focused cognitive behavioral therapy is also recommended in appropriate populations, including developmentally adapted protocols for children and adolescents. Treatment decisions should account for age, preferences, access, co-occurring conditions, and current safety. Standard supportive counseling, grounding, and emotion regulation skills may help, but should not be described as equivalent to established trauma-focused treatments.",
        "Medication can be considered through shared decision-making with a qualified prescriber. The VA/DoD guideline supports sertraline, paroxetine, and venlafaxine for PTSD when medication is chosen. Medication benefits and risks vary, and people should not start, stop, or change prescriptions based on an educational article.",
        "Recovery may involve fewer intrusive symptoms, improved sleep, greater participation in meaningful activities, and more flexible responses to reminders. It need not involve forgetting the event or reconciling with someone who caused harm. If danger is ongoing, practical safety planning and access to support remain important parts of care.",
      ],
    },
    {
      heading: "Seeking help without self-diagnosing",
      paragraphs: [
        "A clinician may ask about exposure, symptom timing, functional impairment, medical history, substance use, and current safety. Structured interviews such as the CAPS-5 can support diagnostic assessment. Screening questionnaires such as the PCL-5 can help identify symptoms and track change, but scores alone do not establish a diagnosis.",
        "It is reasonable to seek help before the one-month diagnostic threshold if distress is severe or daily functioning is disrupted. Immediate support should not depend on waiting for a particular diagnosis. You can describe symptoms and their impact without providing a detailed account of the event before you feel ready.",
        "Cosmic Dossier's personality and attachment tools are intended for reflection. They cannot establish trauma exposure, diagnose PTSD, or determine whether a specific treatment is appropriate.",
      ],
    },
  ],
  comparisons: [
    {
      heading: "Everyday stress versus clinical threshold",
      columns: ["Domain", "Possible short-term response", "PTSD assessment considerations"],
      rows: [
        [
          "Memory",
          "Occasional upsetting recollections",
          "Persistent intrusion symptoms following qualifying exposure",
        ],
        [
          "Avoidance",
          "Taking a temporary break from reminders",
          "Persistent avoidance associated with the event",
        ],
        [
          "Mood",
          "Temporary sadness or guilt",
          "Required pattern of negative cognition and mood symptoms",
        ],
        [
          "Arousal",
          "Brief sleep disruption or vigilance",
          "Required pattern of arousal and reactivity symptoms",
        ],
        [
          "Course",
          "Gradual adjustment with manageable functioning",
          "More than one month of symptoms with significant distress or impairment",
        ],
      ],
    },
    {
      heading: "Related clinical presentations",
      columns: ["Condition", "Key distinction", "Overlap"],
      rows: [
        [
          "Acute stress disorder",
          "Three days to one month after qualifying trauma",
          "Intrusion, avoidance, arousal and dissociation",
        ],
        ["Complex PTSD", "ICD-11 PTSD plus all three DSO domains", "Trauma-specific symptoms"],
        [
          "Panic disorder",
          "Recurrent unexpected attacks and concern about recurrence",
          "Intense bodily fear",
        ],
        [
          "Adjustment disorders",
          "Response to an identifiable stressor without requiring PTSD exposure",
          "Distress and functional impairment",
        ],
      ],
    },
  ],
  faq: [
    {
      question: "Does everyone who experiences trauma develop PTSD?",
      answer: "No. Responses vary, and many people recover without developing PTSD.",
    },
    {
      question: "Can PTSD occur without flashbacks?",
      answer:
        "Yes. Flashbacks are one possible intrusion symptom, not a universally required symptom.",
    },
    {
      question: "Why is PTSD no longer an anxiety disorder in DSM?",
      answer:
        "DSM-5 moved PTSD into trauma- and stressor-related disorders in 2013 to reflect its exposure requirement and broader symptom profile.",
    },
    {
      question: "How long must PTSD symptoms last?",
      answer:
        "DSM-5-TR requires symptoms to persist for more than one month, alongside other diagnostic requirements.",
    },
    {
      question: "Which therapies have the strongest evidence?",
      answer:
        "Major guidelines recommend trauma-focused therapies including CPT, prolonged exposure, and EMDR. Individual treatment selection requires clinical assessment.",
    },
  ],
  references: [
    traumaReferences.va,
    traumaReferences.nice,
    traumaReferences.who,
    {
      label: "VA National Center for PTSD: DSM-5 PTSD criteria",
      href: "https://www.ptsd.va.gov/professional/treat/essentials/dsm5_ptsd.asp",
    },
  ],
  related: [
    ...traumaRelated["post-traumatic-stress-disorder"],
    { label: "Acute Stress Disorder", href: "/trauma/acute-stress-disorder" },
    { label: "Dissociation", href: "/trauma/dissociation-and-dissociative-responses" },
  ],
};
