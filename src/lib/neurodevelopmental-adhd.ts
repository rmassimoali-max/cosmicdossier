import {
  defineGuide,
  neurodevelopmentalReferences as refs,
} from "./neurodevelopmental-guide-types";

export const adhdGuide = defineGuide({
  description:
    "Understand ADHD presentations, developmental history, executive functioning, adult assessment, differential diagnosis, and evidence-based support.",
  sections: [
    {
      heading: "Attention regulation, not a lack of effort",
      paragraphs: [
        "Attention-deficit/hyperactivity disorder (ADHD) is a neurodevelopmental condition involving persistent patterns of inattention and/or hyperactivity and impulsivity that interfere with functioning or development. It is not a measure of intelligence, motivation, kindness, or moral character. People may concentrate intensely on an engaging activity while struggling to sustain attention during routine tasks. The variability can be confusing to the person and to those around them.",
        "Executive functions help people hold goals in mind, organize actions, manage time, inhibit responses, and shift between tasks. Difficulties in these processes can contribute to missed appointments, unfinished projects, and inconsistent performance. Executive dysfunction is neither unique to ADHD nor sufficient for diagnosis. Sleep deprivation, anxiety, depression, medication effects, and environmental demands can all affect these capacities.",
        "The experience of ADHD is shaped by context. A structured workplace with clear deadlines and immediate feedback may be easier to navigate than an environment requiring constant self-directed planning. Success in one setting does not automatically exclude impairment elsewhere, and accommodations can reduce disability without changing a person's identity.",
      ],
    },
    {
      heading: "Presentations and developmental assessment",
      paragraphs: [
        "DSM-5-TR describes predominantly inattentive, predominantly hyperactive-impulsive, and combined presentations. Inattention may involve losing materials, difficulty following instructions, distractibility, or problems organizing tasks. Hyperactivity and impulsivity may involve restlessness, excessive talking, interrupting, or difficulty waiting. In adults, overt motor activity may become less prominent while internal restlessness remains.",
        "ADD is historical terminology, commonly used today to refer informally to predominantly inattentive ADHD. It is not a separate current DSM-5-TR diagnosis. Presentations can change over time as symptoms and demands change.",
        "DSM-5-TR requires a persistent symptom pattern lasting at least six months, with several symptoms present before age 12 and several present in two or more settings. The threshold is six symptoms in a relevant domain for children through age 16 and five for people age 17 or older. Symptoms must interfere with or reduce the quality of functioning and must not be better explained by another mental disorder. ICD-11 likewise emphasizes developmental onset, persistence, manifestations across situations, and significant functional impairment, although its diagnostic descriptions are not identical to DSM symptom-count rules.",
        "Late recognition is not the same as late onset. An adult may first seek assessment after leaving a highly structured home, starting college, or taking on complex work and family responsibilities. Clinicians may examine school records, developmental history, current functioning, and collateral information when available. Missing childhood records do not by themselves establish or rule out ADHD. Rating scales can support assessment but cannot replace a comprehensive clinical evaluation.",
      ],
    },
    {
      heading: "Differential diagnosis and co-occurrence",
      paragraphs: [
        "Generalized anxiety disorder can interfere with concentration because attention is repeatedly drawn toward worry. Trauma-related hypervigilance may similarly prioritize potential threats over ordinary tasks. ADHD can coexist with either condition, and the content, timing, developmental history, and context of attention problems help clinicians understand their relationship.",
        "Insomnia, obstructive sleep apnea, circadian disruption, and other sleep problems may produce fatigue, forgetfulness, and reduced inhibition. Assessment should consider sleep quality, substances, medications, and medical contributors rather than assuming every executive difficulty reflects ADHD.",
        "Bipolar disorder involves episodes of altered mood and energy, potentially including reduced need for sleep, increased activity, and impulsive decisions. Cyclothymic disorder involves a prolonged fluctuating pattern of hypomanic and depressive symptoms. ADHD generally involves a developmental pattern rather than distinct mood episodes. These distinctions require careful longitudinal assessment because conditions may coexist and emotional symptoms alone do not settle the differential.",
        "Emotional dysregulation can be clinically important in ADHD, but it is not a required DSM-5-TR symptom. Rejection sensitive dysphoria is an informal descriptive term, not an independent formal diagnosis or a specific diagnostic test for ADHD.",
      ],
    },
    {
      heading: "Support, accommodations, and treatment",
      paragraphs: [
        "Support should address the person's actual difficulties and goals. External reminders, visible task lists, written instructions, predictable routines, reduced distractions, and breaking complex tasks into smaller steps can reduce demands on working memory. Strategies are most useful when they are sustainable rather than another elaborate system the person must maintain.",
        "ADHD-focused psychological interventions, including structured cognitive behavioral approaches, can help adults develop organizational skills and address unhelpful beliefs formed through repeated difficulties. For children, parent training and classroom interventions may be appropriate. Support should avoid treating every difference as a behavior that must be eliminated.",
        "Medication is an evidence-based option for many people with ADHD. Stimulant and nonstimulant medications differ in indications, risks, and monitoring requirements. Prescribing decisions depend on age, health history, co-occurring conditions, preferences, and local guidance. Clinicians monitor benefit and adverse effects, including relevant cardiovascular measures, appetite, and sleep. Medication is not a diagnostic test and should not be started or changed without appropriate medical guidance.",
        "Educational and workplace accommodations may include written expectations, quieter workspaces, assistive technology, or adjustments to task organization. Eligibility depends on the setting and applicable law. A useful assessment identifies strengths as well as barriers and helps the person participate more effectively without demanding constant concealment of their difficulties.",
      ],
    },
  ],
  comparisons: [
    {
      heading: "Everyday traits vs. clinical assessment considerations",
      columns: ["Experience", "Everyday variation", "Clinical assessment considerations"],
      rows: [
        [
          "Forgetfulness",
          "Occasional missed errands during busy periods",
          "Persistent developmental pattern with meaningful consequences across settings",
        ],
        [
          "Restlessness",
          "Difficulty sitting through an unusually long meeting",
          "Recurring age-inappropriate restlessness or impulsivity affecting participation",
        ],
        [
          "Intense focus",
          "Absorption in an enjoyable hobby",
          "Assess broader attention regulation; intense focus alone is not diagnostic",
        ],
        [
          "Procrastination",
          "Putting off an unpleasant assignment",
          "Repeated difficulty organizing or initiating tasks despite consequences and support",
        ],
      ],
    },
    {
      heading: "Differential diagnosis at a glance",
      columns: ["Condition", "Potential overlap", "Assessment considerations"],
      rows: [
        [
          "Generalized anxiety",
          "Distractibility and restlessness",
          "Worry content, developmental history, and functioning outside anxious periods",
        ],
        [
          "Trauma-related conditions",
          "Concentration difficulties and heightened arousal",
          "Threat cues, trauma history, and timing of symptoms",
        ],
        [
          "Sleep disorders",
          "Forgetfulness and reduced inhibition",
          "Sleep quality, daytime fatigue, and medical evaluation",
        ],
        [
          "Bipolar disorder or cyclothymia",
          "Impulsivity and changes in activity",
          "Longitudinal mood and energy patterns, sleep need, and developmental history",
        ],
      ],
    },
  ],
  faq: [
    {
      question: "Can adults be diagnosed with ADHD for the first time?",
      answer:
        "Yes. Adult assessment can identify previously unrecognized developmental symptoms. Clinicians evaluate childhood history as well as current impairment rather than requiring a childhood diagnosis.",
    },
    {
      question: "Is ADD different from ADHD?",
      answer:
        "ADD is an older term often used for predominantly inattentive ADHD. Current DSM terminology describes presentations within ADHD rather than a separate ADD diagnosis.",
    },
    {
      question: "Does hyperfocus prove I have ADHD?",
      answer:
        "No. Intense concentration on interesting activities occurs in many people. Assessment considers persistent symptoms, developmental history, impairment, and alternative explanations.",
    },
    {
      question: "Can ADHD and anxiety occur together?",
      answer:
        "Yes. Anxiety may independently affect attention, arise partly from repeated difficulties, or coexist with ADHD. Treatment planning should consider both rather than assume one explains everything.",
    },
    {
      question: "Do all people with ADHD need medication?",
      answer:
        "No. Medication is one evidence-based option, but individual needs, preferences, medical considerations, accommodations, and psychological support guide treatment decisions.",
    },
  ],
  references: [
    refs.apa,
    refs.who,
    refs.adhd,
    { label: "CDC: Diagnosing ADHD", href: "https://www.cdc.gov/adhd/diagnosis/index.html" },
  ],
  related: [
    { label: "ADHD traits self-reflection (not diagnostic)", href: "/tests/adhd-traits" },
    {
      label: "Generalized Anxiety Disorder",
      href: "/anxiety-disorders/generalized-anxiety-disorder",
    },
    { label: "Complex PTSD", href: "/trauma/complex-ptsd" },
    { label: "AuDHD", href: "/neurodevelopmental/audhd-co-occurring-autism-and-adhd" },
    {
      label: "Sensory Processing & Executive Functioning",
      href: "/neurodevelopmental/sensory-processing-and-executive-functioning",
    },
  ],
});
