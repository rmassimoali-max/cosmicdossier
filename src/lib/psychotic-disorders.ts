export const psychoticTopics = [
  {
    slug: "schizophrenia",
    name: "Schizophrenia",
    classification: "Primary psychotic disorder",
    summary: "Symptoms, functional impact and longitudinal course.",
    group: "clinical",
  },
  {
    slug: "schizoaffective-disorder",
    name: "Schizoaffective Disorder",
    classification: "Psychotic and mood disorder features",
    summary: "Relationships between psychosis and major mood episodes.",
    group: "clinical",
  },
  {
    slug: "schizophreniform-disorder",
    name: "Schizophreniform Disorder",
    classification: "DSM-5-TR psychotic disorder",
    summary: "Duration and course of schizophrenia-like symptoms.",
    group: "clinical",
  },
  {
    slug: "brief-psychotic-disorder",
    name: "Brief Psychotic Disorder",
    classification: "DSM-5-TR psychotic disorder",
    summary: "Short-duration psychotic episodes and recovery.",
    group: "clinical",
  },
  {
    slug: "delusional-disorder",
    name: "Delusional Disorder",
    classification: "Primary psychotic disorder",
    summary: "Persistent delusions and diagnostic distinctions.",
    group: "clinical",
  },
  {
    slug: "substance-medication-induced-psychotic-disorder",
    name: "Substance/Medication-Induced Psychotic Disorder",
    classification: "Etiological diagnosis",
    summary: "Psychotic symptoms associated with substances or medications.",
    group: "clinical",
  },
  {
    slug: "understanding-psychosis",
    name: "Understanding Psychosis",
    classification: "Educational framework",
    summary: "Reality testing, perception and the clinical context of psychosis.",
    group: "supporting",
  },
  {
    slug: "positive-negative-cognitive-symptoms",
    name: "Positive, Negative & Cognitive Symptoms",
    classification: "Symptom domains",
    summary: "Changes in perception, motivation, expression and cognition.",
    group: "supporting",
  },
  {
    slug: "hallucinations-and-delusions",
    name: "Hallucinations & Delusions",
    classification: "Symptom framework",
    summary: "Perceptual experiences, beliefs and their clinical context.",
    group: "supporting",
  },
  {
    slug: "early-psychosis-and-warning-signs",
    name: "Early Psychosis & Warning Signs",
    classification: "Early intervention",
    summary: "Nonspecific changes and pathways to timely assessment.",
    group: "supporting",
  },
  {
    slug: "psychosis-vs-dissociation",
    name: "Psychosis vs. Dissociation",
    classification: "Clinical comparison",
    summary: "Overlapping experiences and distinctions requiring assessment.",
    group: "supporting",
  },
  {
    slug: "schizotypal-vs-schizophrenia",
    name: "Schizotypal Personality Disorder vs. Schizophrenia",
    classification: "Diagnostic comparison",
    summary: "Personality patterns, psychotic symptoms and classification differences.",
    group: "supporting",
  },
] as const;

export type PsychoticSlug = (typeof psychoticTopics)[number]["slug"];

export type PsychoticGuide = {
  seoTitle: string;
  description: string;
  illustrativeQuote: string;
  sections: readonly { heading: string; paragraphs: readonly string[] }[];
  comparisons: readonly {
    heading: string;
    columns: readonly [string, string, string];
    rows: readonly (readonly [string, string, string])[];
  }[];
  faq: readonly { question: string; answer: string }[];
  references: readonly { label: string; href: string }[];
  related: readonly { label: string; href: string }[];
};

// Populate only after editorial review. Unpublished guides are not indexed.
export const psychoticGuides: Partial<Record<PsychoticSlug, PsychoticGuide>> = {
  schizophrenia: {
    seoTitle: "Schizophrenia: Symptoms & Care | Cosmic Dossier",
    description:
      "Understand schizophrenia symptoms, diagnostic thresholds, differential diagnosis and recovery-oriented treatment.",
    illustrativeQuote:
      "Sometimes I cannot tell whether a voice is coming from the room or from somewhere else. I want help making sense of it.",
    sections: [
      {
        heading: "Core symptoms and lived experience",
        paragraphs: [
          "Psychosis can disrupt reality testing, but schizophrenia also affects motivation, emotional expression and cognition. Positive symptoms include hallucinations and delusions; negative symptoms include reduced motivation, speech and emotional expression. Cognitive difficulties can affect attention, working memory and planning. These domains vary across people and over time.",
          "Schizophrenia is not split personality or dissociative identity disorder. Most people with schizophrenia are not violent; stigma and victimization are important concerns. Recovery can include meaningful relationships, education, work and greater independence.",
        ],
      },
      {
        heading: "DSM-5-TR and ICD-11 diagnostic overview",
        paragraphs: [
          "DSM-5-TR requires at least two Criterion A symptoms for a significant portion of one month (or less if successfully treated): delusions, hallucinations, disorganized speech, grossly disorganized or catatonic behavior, and negative symptoms. At least one must be delusions, hallucinations or disorganized speech. Continuous disturbance lasts at least six months, including the active phase and possible prodromal or residual symptoms. Functioning is substantially below the prior level in a major area, or expected developmental functioning is not achieved.",
          "ICD-11 uses a different threshold: at least two characteristic symptoms, including at least one core symptom, present most of the time for at least one month. Its core symptom set includes experiences of influence, passivity or control. Do not apply the DSM six-month rule to ICD-11. Both systems require assessment of alternative medical, substance-related and psychiatric explanations.",
        ],
      },
      {
        heading: "Assessment and differential diagnosis",
        paragraphs: [
          "Clinicians reconstruct the timeline of symptoms, mood episodes, functioning, medication and substance exposure, developmental history and physical health. Cultural and spiritual context matters. With consent, collateral information can clarify changes from baseline. Abrupt confusion, fluctuating attention, fever or neurological signs may require urgent medical assessment.",
          "Mood episodes in DSM schizophrenia are absent or occupy a minority of the active and residual illness duration. In autism or a childhood communication disorder, DSM requires prominent delusions or hallucinations for at least one month (or less if successfully treated) in addition to other required schizophrenia symptoms. OCD with absent insight can resemble delusional conviction, but the obsession-compulsion pattern and longitudinal context matter.",
        ],
      },
      {
        heading: "Treatment and recovery",
        paragraphs: [
          "Coordinated Specialty Care (CSC) combines medication management, individual therapy, family education, case management and supported employment or education for first-episode psychosis. Early engagement and shared decision-making can improve outcomes; the RAISE trial supports this multidisciplinary model.",
          "Antipsychotic medication can reduce psychotic symptoms. Selection considers preferences, prior response and adverse effects. Monitor weight, blood pressure, glucose, lipids and movement symptoms, with other tests as indicated. Clozapine is recommended for treatment-resistant schizophrenia after adequate trials of other antipsychotics; it requires blood count monitoring and attention to serious risks including myocarditis, constipation and seizures.",
          "CBT for psychosis (CBTp) collaboratively addresses distress and coping without confrontation. Family psychoeducation, supported employment and education, housing support and rehabilitation can help people pursue their own recovery goals. Medication changes should be planned with a prescriber.",
        ],
      },
    ],
    comparisons: [
      {
        heading: "Everyday experience vs. clinical threshold",
        columns: ["Pattern", "Everyday experience", "Clinical context"],
        rows: [
          [
            "Occasional perceptual experiences",
            "Brief experiences around sleep or bereavement",
            "Persistent or recurrent symptoms assessed in context",
          ],
          [
            "Social withdrawal",
            "Preference for solitude or temporary stress",
            "Change in motivation or functioning alongside other symptoms",
          ],
          [
            "Unusual beliefs",
            "Culturally shared or flexible beliefs",
            "Fixed beliefs assessed for context, conviction and impact",
          ],
        ],
      },
      {
        heading: "Differential diagnosis at a glance",
        columns: ["Condition", "Key distinction", "Assessment focus"],
        rows: [
          [
            "Schizoaffective disorder",
            "Major mood episodes dominate illness duration with independent psychosis",
            "Assess lifetime mood timeline",
          ],
          [
            "Schizophreniform disorder",
            "Similar symptoms, one to under six months in DSM",
            "Follow course",
          ],
          [
            "Bipolar I or MDD with psychotic features",
            "Psychosis confined to mood episodes",
            "Establish episode boundaries",
          ],
          [
            "Schizotypal or schizoid personality disorders",
            "Enduring traits rather than sustained schizophrenia syndrome",
            "Assess developmental baseline",
          ],
          [
            "OCD with absent insight",
            "Obsessions and compulsions may involve fixed conviction",
            "Assess ritual and intrusive thought pattern",
          ],
          [
            "Autism spectrum disorder",
            "Early developmental social and sensory differences",
            "Assess new psychotic symptoms separately",
          ],
        ],
      },
    ],
    faq: [
      {
        question: "Is schizophrenia split personality?",
        answer: "No. Schizophrenia and dissociative identity disorder are distinct conditions.",
      },
      {
        question: "Are people with schizophrenia violent?",
        answer:
          "Most are not violent. Individual risk assessment should not be replaced by stereotypes.",
      },
      {
        question: "Can schizophrenia improve?",
        answer:
          "Yes. Treatment and support can reduce symptoms and improve functioning; courses vary.",
      },
      {
        question: "Does hearing a voice establish schizophrenia?",
        answer: "No. Many clinical and nonclinical contexts can involve voices.",
      },
      {
        question: "When is clozapine considered?",
        answer:
          "Typically after inadequate response to two adequate antipsychotic trials, with specialist monitoring.",
      },
    ],
    references: [
      {
        label: "American Psychiatric Association (2022). DSM-5-TR.",
        href: "https://doi.org/10.1176/appi.books.9780890425787",
      },
      {
        label:
          "World Health Organization (2024). ICD-11 clinical descriptions and diagnostic requirements.",
        href: "https://www.who.int/publications/i/item/9789240077263",
      },
      {
        label: "NIMH. Schizophrenia.",
        href: "https://www.nimh.nih.gov/health/topics/schizophrenia",
      },
      {
        label: "NICE. Psychosis and schizophrenia in adults (CG178).",
        href: "https://www.nice.org.uk/guidance/cg178",
      },
      {
        label: "APA (2020). Practice guideline for the treatment of patients with schizophrenia.",
        href: "https://doi.org/10.1176/appi.books.9780890424841",
      },
      {
        label:
          "Kane et al. (2016). Comprehensive versus usual community care for first-episode psychosis. American Journal of Psychiatry.",
        href: "https://doi.org/10.1176/appi.ajp.2015.15050632",
      },
    ],
    related: [
      { label: "Mood disorders", href: "/mood-disorders" },
      { label: "Therapy approaches", href: "/therapy" },
      { label: "Neurodevelopmental conditions", href: "/neurodevelopmental" },
      { label: "Personality disorders", href: "/personality-disorders" },
      { label: "schizoaffective disorder", href: "/psychotic-disorders/schizoaffective-disorder" },
      {
        label: "schizophreniform disorder",
        href: "/psychotic-disorders/schizophreniform-disorder",
      },
    ],
  },
  "schizoaffective-disorder": {
    seoTitle: "Schizoaffective Disorder: Guide | Cosmic Dossier",
    description:
      "Learn how psychosis and major mood episodes interact in schizoaffective disorder and how treatment is individualized.",
    illustrativeQuote:
      "My mood can settle, yet the voices sometimes continue. Keeping track of both has helped my care team understand what happens.",
    sections: [
      {
        heading: "Understanding the overlap",
        paragraphs: [
          "Schizoaffective disorder involves both a schizophrenia-like psychotic syndrome and major mood episodes. Mania involves sustained changes in mood and energy with associated symptoms and impairment; major depression involves a sustained depressive syndrome. Ordinary mood fluctuations or distress in response to psychosis do not by themselves establish a major mood episode.",
          "The relationship between symptoms over time is more informative than a single interview. A person may experience changes in sleep, motivation, perception and thinking that require careful separation from medication effects or negative symptoms.",
        ],
      },
      {
        heading: "DSM-5-TR and ICD-11 diagnostic overview",
        paragraphs: [
          "DSM-5-TR requires an uninterrupted illness period in which a major mood episode (manic or major depressive) occurs concurrently with Criterion A of schizophrenia. For the depressive episode, depressed mood must be present. Delusions or hallucinations must also occur for at least two weeks without a major mood episode at some point in the lifetime illness. Major mood episode symptoms must be present for the majority of the total active and residual illness duration. Substance and medical causes must be excluded.",
          "DSM bipolar type includes a manic episode, with or without major depressive episodes; depressive type includes only major depressive episodes. ICD-11 instead requires schizophrenia and a qualifying manic, mixed or moderate or severe depressive episode within the same illness episode, simultaneously or within a few days, with symptoms persisting at least one month. ICD-11 does not require the DSM lifetime two-week independent psychosis or majority-duration rules.",
        ],
      },
      {
        heading: "Differential diagnosis and longitudinal assessment",
        paragraphs: [
          "Schizophrenia can include depressive symptoms, but in DSM the qualifying mood episodes occupy a minority of the illness course. In bipolar I disorder or major depressive disorder with psychotic features, psychosis occurs exclusively during mood episodes. Mood congruence of delusions alone cannot settle the distinction.",
          "Substance or medication exposure, withdrawal, neurological illness and other medical conditions can cause mood and psychotic symptoms. Clinicians examine timing, baseline functioning, treatment response and records across episodes. Diagnosis can change as additional longitudinal evidence becomes available.",
        ],
      },
      {
        heading: "Treatment and ongoing care",
        paragraphs: [
          "Treatment often combines an antipsychotic with mood-directed treatment when indicated. Lithium or valproate may be considered for manic presentations; antidepressants may be appropriate for depressive presentations after assessment of bipolarity and switch risk. Medication choices require individualized monitoring, including renal and thyroid monitoring for lithium and reproductive safety considerations for valproate. Do not stop or change medication without clinical guidance.",
          "CBTp can help manage distress and improve coping. Interpersonal and social rhythm therapy (IPSRT) may help stabilize routines and sleep, particularly with bipolar features; its evidence is stronger in bipolar disorder than specifically in schizoaffective disorder. Family education, coordinated specialty care when appropriate, and multidisciplinary follow-up support functioning and relapse prevention.",
        ],
      },
    ],
    comparisons: [
      {
        heading: "Everyday experience vs. clinical threshold",
        columns: ["Pattern", "Everyday experience", "Clinical context"],
        rows: [
          [
            "Mood changes",
            "Short-lived sadness or excitement",
            "Sustained qualifying major mood episode",
          ],
          [
            "Psychotic experiences",
            "Transient experiences in a specific context",
            "Schizophrenia Criterion A syndrome alongside mood episode",
          ],
          [
            "Timing",
            "Symptoms fluctuate with stress",
            "DSM requires independent psychosis and majority mood duration",
          ],
        ],
      },
      {
        heading: "Differential diagnosis at a glance",
        columns: ["Condition", "Key distinction", "Assessment focus"],
        rows: [
          [
            "Schizophrenia",
            "Mood episodes absent or minority of illness in DSM",
            "Reconstruct lifetime course",
          ],
          [
            "Bipolar I with psychotic features",
            "Psychosis confined to mood episodes",
            "Assess mania and independent psychosis",
          ],
          [
            "MDD with psychotic features",
            "Psychosis confined to depressive episodes",
            "Assess depression and independent psychosis",
          ],
          [
            "Substance/medication-induced psychotic or bipolar disorder",
            "Symptoms attributable to exposure or withdrawal",
            "Review timing and medical findings",
          ],
        ],
      },
    ],
    faq: [
      {
        question: "Is schizoaffective disorder simply schizophrenia plus bipolar disorder?",
        answer:
          "No. It has specific diagnostic timing requirements; depressive type does not require mania.",
      },
      {
        question: "What is the two-week rule?",
        answer:
          "DSM requires at least two weeks of delusions or hallucinations without a major mood episode during the illness.",
      },
      {
        question: "Does ICD-11 use the same rule?",
        answer: "No. ICD-11 uses concurrent episode-based criteria.",
      },
      {
        question: "Can the diagnosis change?",
        answer:
          "Yes. New longitudinal evidence may clarify the relationship between mood and psychosis.",
      },
      {
        question: "Can therapy help?",
        answer:
          "Yes. CBTp and psychosocial support can complement individualized medication and mood-focused care.",
      },
    ],
    references: [
      {
        label: "American Psychiatric Association (2022). DSM-5-TR.",
        href: "https://doi.org/10.1176/appi.books.9780890425787",
      },
      {
        label:
          "World Health Organization (2024). ICD-11 clinical descriptions and diagnostic requirements.",
        href: "https://www.who.int/publications/i/item/9789240077263",
      },
      {
        label: "NIMH. Schizophrenia.",
        href: "https://www.nimh.nih.gov/health/topics/schizophrenia",
      },
      {
        label: "NICE. Psychosis and schizophrenia in adults (CG178).",
        href: "https://www.nice.org.uk/guidance/cg178",
      },
      {
        label: "APA (2020). Practice guideline for the treatment of patients with schizophrenia.",
        href: "https://doi.org/10.1176/appi.books.9780890424841",
      },
      {
        label:
          "Kane et al. (2016). Comprehensive versus usual community care for first-episode psychosis. American Journal of Psychiatry.",
        href: "https://doi.org/10.1176/appi.ajp.2015.15050632",
      },
    ],
    related: [
      { label: "Mood disorders", href: "/mood-disorders" },
      { label: "Therapy approaches", href: "/therapy" },
      { label: "Neurodevelopmental conditions", href: "/neurodevelopmental" },
      { label: "Personality disorders", href: "/personality-disorders" },
      { label: "schizophrenia", href: "/psychotic-disorders/schizophrenia" },
      {
        label: "schizophreniform disorder",
        href: "/psychotic-disorders/schizophreniform-disorder",
      },
    ],
  },
  "schizophreniform-disorder": {
    seoTitle: "Schizophreniform Disorder: Guide | Cosmic Dossier",
    description:
      "Explore schizophrenia-like symptoms lasting one to under six months, diagnostic distinctions and early intervention.",
    illustrativeQuote:
      "Everything changed over a few weeks. I am getting support while my clinicians work out what the longer-term pattern means.",
    sections: [
      {
        heading: "Core symptoms and course",
        paragraphs: [
          "Schizophreniform disorder describes a schizophrenia-like syndrome with a shorter total duration under DSM-5-TR. Hallucinations, delusions, disorganized speech, disorganized or catatonic behavior and negative symptoms can be distressing and disruptive. A shorter duration does not mean symptoms are mild or that treatment should wait.",
          "Some people recover within six months; others develop a longer-lasting disorder. Early diagnostic labels can be provisional, and follow-up helps clarify course without assuming an inevitable outcome.",
        ],
      },
      {
        heading: "DSM-5-TR and ICD-11 diagnostic overview",
        paragraphs: [
          "DSM-5-TR requires at least two Criterion A symptoms for a significant portion of one month (or less if successfully treated), with at least one being delusions, hallucinations or disorganized speech. The total episode, including prodromal, active and residual phases, lasts at least one month but less than six months. Unlike schizophrenia, marked functional decline is not required. Mood disorders with psychotic features, schizoaffective disorder, substances and medical causes must be excluded.",
          "The good prognostic features specifier requires at least two of four features: onset of prominent psychotic symptoms within four weeks of the first noticeable change in usual behavior or functioning, confusion or perplexity, good premorbid social and occupational functioning, and absence of blunted or flat affect. Otherwise the without good prognostic features specifier applies. These are statistical indicators, not individual guarantees.",
          "ICD-11 does not retain a separate schizophreniform disorder category. Schizophrenia can be diagnosed after at least one month of characteristic symptoms if all ICD-11 requirements are met; other acute psychotic disorders may be relevant depending on the presentation.",
        ],
      },
      {
        heading: "Differential diagnosis and assessment",
        paragraphs: [
          "Brief psychotic disorder in DSM lasts at least one day but less than one month with eventual full return to premorbid functioning. Schizophrenia requires at least six months of continuous disturbance. If symptoms persist, clinicians reassess rather than automatically changing the diagnosis based only on a calendar date.",
          "Schizoaffective disorder and mood disorders with psychotic features require assessment of mood episode timing. Substance-related and medical explanations require a careful history, examination and targeted investigations. Acute confusion or neurological symptoms may indicate a medical emergency.",
        ],
      },
      {
        heading: "Early intervention and follow-up",
        paragraphs: [
          "Early intervention and Coordinated Specialty Care can be appropriate for first-episode psychosis regardless of the eventual diagnosis. Antipsychotic treatment is individualized, with shared decisions and metabolic and neurological monitoring. Evidence for treatment is largely drawn from broader first-episode psychosis and schizophrenia research rather than trials specific to schizophreniform disorder.",
          "Psychosocial support includes CBTp, family education, practical assistance and supported return to work or education. Longitudinal follow-up monitors symptoms, mood, functioning, adverse effects and recovery goals. Decisions about medication duration require specialist review; improvement alone is not a reason to stop abruptly.",
        ],
      },
    ],
    comparisons: [
      {
        heading: "Everyday experience vs. clinical threshold",
        columns: ["Pattern", "Everyday experience", "Clinical context"],
        rows: [
          [
            "Brief unusual experience",
            "Transient experience around sleep or stress",
            "Sustained Criterion A syndrome",
          ],
          [
            "Functional change",
            "Temporary difficulty during stress",
            "Impairment may occur but is not required by DSM",
          ],
          [
            "Duration",
            "Isolated or short-lived symptoms",
            "Total episode at least one month and under six months",
          ],
        ],
      },
      {
        heading: "Differential diagnosis at a glance",
        columns: ["Condition", "Key distinction", "Assessment focus"],
        rows: [
          [
            "Brief psychotic disorder",
            "One day to under one month with full return to baseline",
            "Assess recovery and duration",
          ],
          [
            "Schizophrenia",
            "At least six months of continuous disturbance in DSM",
            "Reassess longitudinal course",
          ],
          [
            "Schizoaffective disorder",
            "Qualifying mood episodes and independent psychosis in DSM",
            "Map mood and psychosis timing",
          ],
          [
            "Substance/medication-induced psychotic disorder",
            "Symptoms attributable to exposure or withdrawal",
            "Assess causation and medical context",
          ],
        ],
      },
    ],
    faq: [
      {
        question: "Is schizophreniform disorder mild schizophrenia?",
        answer: "No. The DSM distinction is primarily duration, not severity.",
      },
      {
        question: "Does it always become schizophrenia?",
        answer: "No. Outcomes vary and longitudinal assessment is necessary.",
      },
      {
        question: "Is functional decline required?",
        answer: "Not for DSM schizophreniform disorder, unlike schizophrenia.",
      },
      {
        question: "Does ICD-11 recognize it separately?",
        answer: "No. ICD-11 uses different categories and a one-month schizophrenia threshold.",
      },
      {
        question: "Should treatment wait six months?",
        answer: "No. New psychotic symptoms warrant timely assessment and early intervention.",
      },
    ],
    references: [
      {
        label: "American Psychiatric Association (2022). DSM-5-TR.",
        href: "https://doi.org/10.1176/appi.books.9780890425787",
      },
      {
        label:
          "World Health Organization (2024). ICD-11 clinical descriptions and diagnostic requirements.",
        href: "https://www.who.int/publications/i/item/9789240077263",
      },
      {
        label: "NIMH. Schizophrenia.",
        href: "https://www.nimh.nih.gov/health/topics/schizophrenia",
      },
      {
        label: "NICE. Psychosis and schizophrenia in adults (CG178).",
        href: "https://www.nice.org.uk/guidance/cg178",
      },
      {
        label: "APA (2020). Practice guideline for the treatment of patients with schizophrenia.",
        href: "https://doi.org/10.1176/appi.books.9780890424841",
      },
      {
        label:
          "Kane et al. (2016). Comprehensive versus usual community care for first-episode psychosis. American Journal of Psychiatry.",
        href: "https://doi.org/10.1176/appi.ajp.2015.15050632",
      },
    ],
    related: [
      { label: "Mood disorders", href: "/mood-disorders" },
      { label: "Therapy approaches", href: "/therapy" },
      { label: "Neurodevelopmental conditions", href: "/neurodevelopmental" },
      { label: "Personality disorders", href: "/personality-disorders" },
      { label: "schizophrenia", href: "/psychotic-disorders/schizophrenia" },
      { label: "schizoaffective disorder", href: "/psychotic-disorders/schizoaffective-disorder" },
    ],
  },
  "brief-psychotic-disorder": {
    seoTitle: "Brief Psychotic Disorder: Guide | Cosmic Dossier",
    description:
      "Understand sudden psychotic episodes, diagnostic duration, medical assessment and recovery support.",
    illustrativeQuote:
      "For several days I struggled to make sense of what was happening around me. I needed support even after the experience passed.",
    sections: [
      {
        heading: "Core symptoms and lived experience",
        paragraphs: [
          "Brief psychotic disorder describes an episode of psychosis that resolves within a short period. Experiences can include hearing voices, developing fixed beliefs, disorganized communication or markedly disorganized behavior. Distress and functional disruption may be substantial even when the episode is short.",
          "A major stressor may precede an episode, but stress is neither necessary nor sufficient for diagnosis. A person may need help rebuilding confidence, relationships and daily routines after symptoms resolve.",
        ],
      },
      {
        heading: "DSM-5-TR and ICD-11 diagnostic overview",
        paragraphs: [
          "DSM-5-TR requires at least one of delusions, hallucinations, disorganized speech or grossly disorganized or catatonic behavior. At least one symptom must be delusions, hallucinations or disorganized speech. The episode lasts at least one day but less than one month, with eventual full return to premorbid functioning. Culturally sanctioned experiences do not count as symptoms.",
          "The presentation must not be better explained by a mood disorder with psychotic features, another psychotic disorder, substances or a medical condition. DSM specifiers include with marked stressor, without marked stressor and with postpartum onset (during pregnancy or within four weeks after delivery); catatonia may also be specified.",
          "ICD-11 acute and transient psychotic disorder is not an exact equivalent. It emphasizes acute onset, rapidly changing symptoms, and a duration not exceeding three months, most commonly days to one month. Diagnostic classification requires the complete clinical picture rather than duration alone.",
        ],
      },
      {
        heading: "Differential diagnosis and urgent assessment",
        paragraphs: [
          "New psychosis warrants prompt assessment even if symptoms appear to be resolving. Clinicians review onset, sleep, mood, medications, substance exposure, neurological symptoms and prior functioning. Delirium involves disturbed attention and awareness, often with fluctuating cognition, and requires urgent medical evaluation.",
          "Postpartum psychosis is a psychiatric emergency, particularly when severe insomnia, confusion, mania or psychotic symptoms emerge after childbirth. Immediate assessment and practical support for parent and infant safety are essential. Do not wait for the one-month diagnostic boundary.",
        ],
      },
      {
        heading: "Treatment and follow-up",
        paragraphs: [
          "Care may include a safe supportive environment, antipsychotic medication when indicated, sleep restoration and treatment of coexisting conditions. Hospital care may be necessary when safety or basic needs cannot be maintained. Medication duration is individualized; evidence specific to brief psychotic disorder is limited.",
          "Early psychosis services, family education, psychological support and longitudinal follow-up can help identify recurrence or a developing mood or psychotic disorder. A short episode does not guarantee either recurrence or permanent recovery.",
        ],
      },
    ],
    comparisons: [
      {
        heading: "Everyday experience vs. clinical threshold",
        columns: ["Pattern", "Everyday experience", "Clinical context"],
        rows: [
          [
            "Unusual perception",
            "Brief experience around sleep",
            "Psychotic symptom assessed in context",
          ],
          [
            "Stress response",
            "Temporary distress after a major event",
            "Psychotic syndrome, not stress alone",
          ],
          [
            "Duration",
            "Momentary or isolated experience",
            "At least one day and under one month with recovery",
          ],
        ],
      },
      {
        heading: "Differential diagnosis at a glance",
        columns: ["Condition", "Key distinction", "Assessment focus"],
        rows: [
          ["Schizophreniform disorder", "One to under six months in DSM", "Track total duration"],
          ["Schizophrenia", "At least six months in DSM", "Assess full syndrome and functioning"],
          [
            "Mood disorder with psychotic features",
            "Psychosis confined to mood episodes",
            "Map mood symptoms",
          ],
          ["Delirium", "Disturbed attention and awareness", "Urgent medical evaluation"],
          [
            "Substance-induced psychosis",
            "Causal relationship to exposure",
            "Review substances and medications",
          ],
        ],
      },
    ],
    faq: [
      {
        question: "Can stress cause brief psychotic disorder?",
        answer: "A marked stressor may precede it, but other explanations must be assessed.",
      },
      {
        question: "Does it always resolve?",
        answer:
          "Full return to prior functioning within the diagnostic time frame is required; later recurrence is possible.",
      },
      {
        question: "Is one hallucination enough?",
        answer: "Not by itself. Duration, context and exclusions matter.",
      },
      {
        question: "Is postpartum psychosis an emergency?",
        answer: "Yes. Seek immediate professional assessment.",
      },
      {
        question: "Should I wait to see if symptoms resolve?",
        answer: "No. New psychosis warrants prompt assessment.",
      },
    ],
    references: [
      {
        label: "American Psychiatric Association (2022). DSM-5-TR.",
        href: "https://doi.org/10.1176/appi.books.9780890425787",
      },
      {
        label:
          "World Health Organization (2024). ICD-11 clinical descriptions and diagnostic requirements.",
        href: "https://www.who.int/publications/i/item/9789240077263",
      },
      {
        label: "NIMH. Schizophrenia.",
        href: "https://www.nimh.nih.gov/health/topics/schizophrenia",
      },
      {
        label: "NICE. Psychosis and schizophrenia in adults (CG178).",
        href: "https://www.nice.org.uk/guidance/cg178",
      },
      {
        label: "APA (2020). Practice guideline for the treatment of patients with schizophrenia.",
        href: "https://doi.org/10.1176/appi.books.9780890424841",
      },
      {
        label:
          "Kane et al. (2016). Comprehensive versus usual community care for first-episode psychosis. American Journal of Psychiatry.",
        href: "https://doi.org/10.1176/appi.ajp.2015.15050632",
      },
    ],
    related: [
      { label: "Mood disorders", href: "/mood-disorders" },
      { label: "Therapy approaches", href: "/therapy" },
      { label: "Trauma and stressor-related disorders", href: "/trauma" },
      { label: "Schizophrenia", href: "/psychotic-disorders/schizophrenia" },
    ],
  },
  "delusional-disorder": {
    seoTitle: "Delusional Disorder: Symptoms & Care | Cosmic Dossier",
    description:
      "Explore persistent delusions, diagnostic boundaries, differential diagnosis and respectful treatment approaches.",
    illustrativeQuote:
      "I feel certain something is happening, even when people I trust see it differently. I want to be heard without being dismissed.",
    sections: [
      {
        heading: "Core mechanism and lived experience",
        paragraphs: [
          "Delusions are strongly held beliefs that remain fixed despite compelling contrary evidence, assessed within cultural and personal context. Delusional disorder centers on persistent delusions rather than the broader symptom syndrome of schizophrenia. The belief may affect relationships, work or safety even when other areas of functioning remain relatively intact.",
          "A clinician should listen respectfully without endorsing an unverified belief or dismissing the person's distress. Unusual beliefs, mistrust, religious convictions and actual experiences of discrimination or abuse are not automatically delusions.",
        ],
      },
      {
        heading: "DSM-5-TR and ICD-11 diagnostic overview",
        paragraphs: [
          "DSM-5-TR requires one or more delusions for at least one month. Schizophrenia Criterion A has never been met. Hallucinations, if present, are not prominent and relate to the delusional theme. Apart from the impact of the delusion or its consequences, functioning is not markedly impaired and behavior is not obviously bizarre or odd.",
          "If manic or major depressive episodes occur, they are brief relative to the delusional periods. Symptoms must not be attributable to substances, medical conditions or another mental disorder such as OCD or body dysmorphic disorder. DSM types include erotomanic, grandiose, jealous, persecutory, somatic, mixed and unspecified; bizarre content can be specified.",
          "ICD-11 generally requires a delusion or related set of delusions persisting at least three months, without the characteristic broader schizophrenia syndrome. The DSM one-month threshold should not be substituted for ICD-11 requirements.",
        ],
      },
      {
        heading: "Differential diagnosis and assessment",
        paragraphs: [
          "Assessment considers the belief's context, evidence, flexibility, duration, associated symptoms and impact. Clinicians should distinguish actual threats from mistaken interpretations and avoid assuming that disagreement proves illness. Medical and neurological conditions, medications and substance use may contribute, especially with new onset later in life.",
          "OCD and body dysmorphic disorder can involve absent insight or delusional conviction, but the underlying symptom pattern determines classification. Paranoid personality traits involve pervasive mistrust rather than necessarily fixed delusions. Mood episodes and broader psychotic symptoms may suggest another diagnosis.",
        ],
      },
      {
        heading: "Treatment and therapeutic alliance",
        paragraphs: [
          "Treatment begins with a collaborative relationship and goals that matter to the person, such as sleep, distress, functioning or relationship strain. CBT-informed approaches may help examine interpretations and develop coping strategies without adversarial confrontation.",
          "Antipsychotic medication may be considered through shared decision-making and appropriate monitoring. Controlled evidence specific to delusional disorder is limited, so treatment is individualized and often informed by broader psychosis research. Family support, practical assistance and assessment of self-harm or interpersonal safety concerns may be appropriate.",
        ],
      },
    ],
    comparisons: [
      {
        heading: "Everyday experience vs. clinical threshold",
        columns: ["Pattern", "Everyday experience", "Clinical context"],
        rows: [
          [
            "Suspicion",
            "Concern based on plausible evidence",
            "Persistent fixed belief assessed in context",
          ],
          [
            "Health worries",
            "Concern that changes with evidence",
            "Fixed somatic belief requiring differential assessment",
          ],
          [
            "Functioning",
            "Temporary conflict or distraction",
            "Impact may be concentrated around the delusion",
          ],
        ],
      },
      {
        heading: "Differential diagnosis at a glance",
        columns: ["Condition", "Key distinction", "Assessment focus"],
        rows: [
          [
            "Schizophrenia",
            "Broader Criterion A syndrome",
            "Assess other psychotic and negative symptoms",
          ],
          [
            "OCD or body dysmorphic disorder",
            "Disorder-specific preoccupations and behaviors",
            "Assess repetitive behaviors and insight",
          ],
          [
            "Mood disorder with psychotic features",
            "Psychosis during mood episodes",
            "Map episode timing",
          ],
          [
            "Paranoid personality disorder",
            "Enduring mistrust without required delusions",
            "Assess long-term personality pattern",
          ],
          [
            "Medical or substance-induced psychosis",
            "Symptoms attributable to another cause",
            "Review exposures and medical findings",
          ],
        ],
      },
    ],
    faq: [
      {
        question: "Must a delusion be bizarre?",
        answer: "No. DSM permits both bizarre and non-bizarre content.",
      },
      {
        question: "Can someone function well in other areas?",
        answer: "Yes. Impairment may be concentrated around the belief and its consequences.",
      },
      {
        question: "Is suspicion always a delusion?",
        answer: "No. Evidence, cultural context and real threats must be considered.",
      },
      {
        question: "Should family argue about the belief?",
        answer:
          "Confrontation is often unhelpful. Acknowledge distress without endorsing unverified claims.",
      },
      {
        question: "Can treatment help?",
        answer:
          "It may reduce distress and improve functioning, although disorder-specific trial evidence is limited.",
      },
    ],
    references: [
      {
        label: "American Psychiatric Association (2022). DSM-5-TR.",
        href: "https://doi.org/10.1176/appi.books.9780890425787",
      },
      {
        label:
          "World Health Organization (2024). ICD-11 clinical descriptions and diagnostic requirements.",
        href: "https://www.who.int/publications/i/item/9789240077263",
      },
      {
        label: "NIMH. Schizophrenia.",
        href: "https://www.nimh.nih.gov/health/topics/schizophrenia",
      },
      {
        label: "NICE. Psychosis and schizophrenia in adults (CG178).",
        href: "https://www.nice.org.uk/guidance/cg178",
      },
      {
        label: "APA (2020). Practice guideline for the treatment of patients with schizophrenia.",
        href: "https://doi.org/10.1176/appi.books.9780890424841",
      },
      {
        label:
          "Kane et al. (2016). Comprehensive versus usual community care for first-episode psychosis. American Journal of Psychiatry.",
        href: "https://doi.org/10.1176/appi.ajp.2015.15050632",
      },
    ],
    related: [
      { label: "Mood disorders", href: "/mood-disorders" },
      { label: "Therapy approaches", href: "/therapy" },
      { label: "Trauma and stressor-related disorders", href: "/trauma" },
      { label: "Schizophrenia", href: "/psychotic-disorders/schizophrenia" },
    ],
  },
  "substance-medication-induced-psychotic-disorder": {
    seoTitle: "Substance-Induced Psychosis: Guide | Cosmic Dossier",
    description:
      "Understand substance- and medication-related psychosis, causal assessment, emergency signs and follow-up.",
    illustrativeQuote:
      "My perceptions changed after using a substance. I needed medical help to understand whether the symptoms would continue.",
    sections: [
      {
        heading: "Core symptoms and possible causes",
        paragraphs: [
          "Substance/medication-induced psychotic disorder involves hallucinations or delusions attributable to a substance or medication. Stimulants, cannabis and certain prescribed medications, including corticosteroids, can be associated with psychotic symptoms. Withdrawal from some substances can also produce perceptual disturbances or psychosis.",
          "Exposure alone does not establish causation. A primary psychotic disorder can coexist with substance use, and sleep deprivation, medical illness and multiple exposures may complicate the presentation. A nonjudgmental history helps clinicians identify the safest care.",
        ],
      },
      {
        heading: "DSM-5-TR and ICD-11 diagnostic overview",
        paragraphs: [
          "DSM-5-TR requires delusions or hallucinations with evidence that symptoms developed during or soon after intoxication, withdrawal or medication exposure, and that the agent can produce the symptoms. The disturbance causes clinically significant distress or impairment, is not better explained by an independent psychotic disorder and does not occur exclusively during delirium.",
          "Evidence of an independent disorder may include symptoms preceding exposure, persistence for a substantial period (for example, about one month) after acute withdrawal or severe intoxication ends, or recurrent episodes unrelated to substances. This is not a universal clearance deadline or a reason to delay assessment.",
          "ICD-11 classifies substance-induced psychotic disorders within substance-specific categories. Symptoms develop during or soon after intoxication or withdrawal and exceed the intensity or duration of psychotic-like disturbances characteristic of ordinary intoxication or withdrawal. An independent disorder must be considered.",
        ],
      },
      {
        heading: "Differential diagnosis and medical assessment",
        paragraphs: [
          "Clinicians assess timing, dose history, prescribed and nonprescribed agents, prior episodes, sleep, vital signs and neurological status. Toxicology testing may assist but cannot alone establish causation or exclude all exposures. Medication-induced symptoms require review with the prescribing clinician.",
          "Delirium, severe withdrawal, seizures, hyperthermia, chest pain, severe confusion or inability to maintain safety require emergency medical assessment. Alcohol or sedative withdrawal can be life-threatening; abrupt unsupervised discontinuation may be dangerous.",
        ],
      },
      {
        heading: "Treatment and longitudinal recovery",
        paragraphs: [
          "Immediate care focuses on medical stabilization, a safe environment and treatment of intoxication or withdrawal as appropriate. Antipsychotic medication may be indicated under clinical supervision. Prescribed medications should be reviewed rather than stopped abruptly without guidance.",
          "Integrated substance-use and mental health care can include motivational interviewing, CBT, harm reduction, family support and evidence-based treatment for substance use disorders. Early psychosis services and follow-up are important because some people later meet criteria for a primary psychotic disorder. Persistent symptoms deserve reassessment rather than assumptions about causation.",
        ],
      },
    ],
    comparisons: [
      {
        heading: "Everyday experience vs. clinical threshold",
        columns: ["Pattern", "Everyday experience", "Clinical context"],
        rows: [
          [
            "Perceptual change",
            "Expected transient intoxication effect",
            "Clinically significant psychotic symptoms beyond expected effects",
          ],
          [
            "Medication exposure",
            "A side effect without psychosis",
            "Hallucinations or delusions plausibly attributable to medication",
          ],
          [
            "Recovery",
            "Symptoms settle as acute effects resolve",
            "Persistent or recurrent symptoms require reassessment",
          ],
        ],
      },
      {
        heading: "Differential diagnosis at a glance",
        columns: ["Condition", "Key distinction", "Assessment focus"],
        rows: [
          [
            "Primary psychotic disorder",
            "Symptoms precede or persist independently of exposure",
            "Review longitudinal course",
          ],
          ["Delirium", "Fluctuating attention and awareness", "Urgent medical assessment"],
          [
            "Substance-induced bipolar disorder",
            "Predominant mood syndrome attributable to exposure",
            "Assess mania and mood timing",
          ],
          [
            "Psychotic disorder due to another medical condition",
            "Direct physiological cause other than substance exposure",
            "Targeted medical evaluation",
          ],
          [
            "Ordinary intoxication or withdrawal",
            "Expected transient effects without separate psychotic syndrome",
            "Assess severity and context",
          ],
        ],
      },
    ],
    faq: [
      {
        question: "Does a positive drug test prove the diagnosis?",
        answer: "No. Timing, symptoms and alternative causes must be evaluated.",
      },
      {
        question: "Can prescribed medication cause psychosis?",
        answer: "Yes. Some medications can contribute; contact the prescriber promptly.",
      },
      {
        question: "Will symptoms always disappear after stopping?",
        answer: "No. Courses vary and persistent symptoms require reassessment.",
      },
      {
        question: "Should I stop my medication immediately?",
        answer: "Seek medical guidance; abrupt discontinuation can be unsafe.",
      },
      {
        question: "When is emergency care needed?",
        answer:
          "Immediate danger, severe confusion, seizures or other serious medical symptoms warrant emergency care.",
      },
    ],
    references: [
      {
        label: "American Psychiatric Association (2022). DSM-5-TR.",
        href: "https://doi.org/10.1176/appi.books.9780890425787",
      },
      {
        label:
          "World Health Organization (2024). ICD-11 clinical descriptions and diagnostic requirements.",
        href: "https://www.who.int/publications/i/item/9789240077263",
      },
      {
        label: "NIMH. Schizophrenia.",
        href: "https://www.nimh.nih.gov/health/topics/schizophrenia",
      },
      {
        label: "NICE. Psychosis and schizophrenia in adults (CG178).",
        href: "https://www.nice.org.uk/guidance/cg178",
      },
      {
        label: "APA (2020). Practice guideline for the treatment of patients with schizophrenia.",
        href: "https://doi.org/10.1176/appi.books.9780890424841",
      },
      {
        label:
          "Kane et al. (2016). Comprehensive versus usual community care for first-episode psychosis. American Journal of Psychiatry.",
        href: "https://doi.org/10.1176/appi.ajp.2015.15050632",
      },
    ],
    related: [
      { label: "Mood disorders", href: "/mood-disorders" },
      { label: "Therapy approaches", href: "/therapy" },
      { label: "Trauma and stressor-related disorders", href: "/trauma" },
      { label: "Schizophrenia", href: "/psychotic-disorders/schizophrenia" },
    ],
  },
  "understanding-psychosis": {
    seoTitle: "Understanding Psychosis: Guide | Cosmic Dossier",
    description:
      "Understand psychosis, its symptom domains, possible causes, assessment and compassionate support.",
    illustrativeQuote:
      "Sometimes what I perceive feels completely real, even when others experience the situation differently.",
    sections: [
      {
        heading: "What psychosis means",
        paragraphs: [
          "Psychosis describes a clinical state involving disturbances in reality testing, often expressed through hallucinations, delusions or disorganized thinking and behavior. It is a syndrome, not a diagnosis by itself. Insight can vary across symptoms and over time; someone may recognize that an experience could be a symptom while still finding it compelling.",
          "Psychosis is not split personality, a moral failing or an automatic indicator of dangerousness. Most people with schizophrenia are not violent. People experiencing psychosis deserve dignity, autonomy and access to care.",
        ],
      },
      {
        heading: "Symptom domains and mechanisms",
        paragraphs: [
          "Positive symptoms are experiences added to ordinary functioning, such as hallucinations and delusions. Negative symptoms involve reductions in motivation, expression or social engagement. Cognitive symptoms involve difficulties with attention, memory and executive functioning. Negative and cognitive symptoms can accompany psychotic disorders but are not themselves proof of psychosis.",
          "Research implicates interacting biological, developmental and environmental factors. Dopamine signaling, stress sensitivity and altered processing of salient information are useful research frameworks, not universal explanations or diagnostic tests. Trauma, sleep disruption and substance exposure may contribute in some circumstances.",
        ],
      },
      {
        heading: "Diagnostic context and assessment",
        paragraphs: [
          "DSM-5-TR and ICD-11 distinguish primary psychotic disorders from mood disorders with psychotic features, substance-related presentations and psychosis due to medical conditions. Their duration and symptom requirements differ. Psychosis alone cannot establish schizophrenia or another specific disorder.",
          "Assessment examines onset, duration, mood episodes, functioning, developmental and cultural context, physical health, medications and substance exposure. Delirium, neurological illness and severe withdrawal may require urgent medical evaluation. Experiences around sleep, bereavement or culturally sanctioned practices are not automatically pathological.",
        ],
      },
      {
        heading: "Support and treatment",
        paragraphs: [
          "New or worsening psychotic symptoms warrant prompt assessment. Coordinated Specialty Care combines medication management, psychological support, family education and vocational or educational assistance for first-episode psychosis. Treatment depends on the cause and the person's needs.",
          "When supporting someone, acknowledge distress without affirming unverified beliefs. Speak calmly, avoid ridicule or confrontation, and ask what would help them feel safe. If immediate danger, severe confusion or inability to meet basic needs is present, seek urgent assistance.",
        ],
      },
    ],
    comparisons: [
      {
        heading: "Everyday experience vs. clinical threshold",
        columns: ["Pattern", "Everyday experience", "Clinical context"],
        rows: [
          [
            "Unusual perception",
            "Brief experience while falling asleep",
            "Persistent or distressing perceptions assessed in context",
          ],
          [
            "Unusual belief",
            "Flexible or culturally shared interpretation",
            "Fixed conviction assessed with evidence and context",
          ],
          [
            "Disorganized thinking",
            "Occasional distraction",
            "Marked disruption of coherent communication",
          ],
        ],
      },
      {
        heading: "Differential diagnosis at a glance",
        columns: ["Condition", "Key distinction", "Assessment focus"],
        rows: [
          [
            "Schizophrenia spectrum",
            "Psychosis within a broader syndrome",
            "Assess symptoms and longitudinal course",
          ],
          [
            "Mood disorders",
            "Psychosis may accompany major mood episodes",
            "Map mood and psychosis timing",
          ],
          [
            "Substance or medication effects",
            "Symptoms plausibly attributable to exposure",
            "Review timing and medical history",
          ],
          ["Delirium", "Disturbed attention and awareness", "Urgent medical assessment"],
          [
            "Dissociation",
            "Detachment or altered sense of self or surroundings",
            "Assess reality testing and trauma context",
          ],
        ],
      },
    ],
    faq: [
      {
        question: "Is psychosis a diagnosis?",
        answer: "It is a syndrome that can occur in several conditions.",
      },
      {
        question: "Does psychosis mean schizophrenia?",
        answer: "No. Diagnosis requires a broader assessment.",
      },
      {
        question: "Can someone retain insight?",
        answer: "Yes. Insight varies and can change over time.",
      },
      {
        question: "Can psychosis improve?",
        answer: "Yes. Outcomes vary, and timely individualized care can help.",
      },
      {
        question: "How can I support someone?",
        answer:
          "Listen calmly, acknowledge distress and encourage professional support without endorsing unverified beliefs.",
      },
    ],
    references: [
      {
        label: "American Psychiatric Association (2022). DSM-5-TR.",
        href: "https://doi.org/10.1176/appi.books.9780890425787",
      },
      {
        label:
          "World Health Organization (2024). ICD-11 clinical descriptions and diagnostic requirements.",
        href: "https://www.who.int/publications/i/item/9789240077263",
      },
      {
        label: "NIMH. Schizophrenia.",
        href: "https://www.nimh.nih.gov/health/topics/schizophrenia",
      },
      {
        label: "NICE. Psychosis and schizophrenia in adults (CG178).",
        href: "https://www.nice.org.uk/guidance/cg178",
      },
      {
        label: "APA (2020). Practice guideline for the treatment of patients with schizophrenia.",
        href: "https://doi.org/10.1176/appi.books.9780890424841",
      },
      {
        label:
          "Kane et al. (2016). Comprehensive versus usual community care for first-episode psychosis. American Journal of Psychiatry.",
        href: "https://doi.org/10.1176/appi.ajp.2015.15050632",
      },
    ],
    related: [
      { label: "Mood disorders", href: "/mood-disorders" },
      { label: "Therapy approaches", href: "/therapy" },
      { label: "Trauma and stressor-related disorders", href: "/trauma" },
      { label: "Schizophrenia", href: "/psychotic-disorders/schizophrenia" },
      {
        label: "positive negative cognitive symptoms",
        href: "/psychotic-disorders/positive-negative-cognitive-symptoms",
      },
      {
        label: "hallucinations and delusions",
        href: "/psychotic-disorders/hallucinations-and-delusions",
      },
    ],
  },
  "positive-negative-cognitive-symptoms": {
    seoTitle: "Psychosis Symptom Domains | Cosmic Dossier",
    description:
      "Explore positive, negative and cognitive symptoms, overlapping conditions and recovery-oriented care.",
    illustrativeQuote:
      "Even when the voices are quieter, starting tasks and keeping track of conversations can still be difficult.",
    sections: [
      {
        heading: "Three symptom domains",
        paragraphs: [
          "Positive, negative and cognitive are descriptive terms, not judgments about a person. Positive symptoms add experiences or behaviors, negative symptoms reduce aspects of ordinary functioning, and cognitive symptoms affect information processing. These domains can overlap and change independently.",
          "Schizophrenia and related disorders vary considerably. Not everyone experiences all domains, and symptom severity does not determine a person's worth, intelligence or capacity for recovery.",
        ],
      },
      {
        heading: "Positive symptoms",
        paragraphs: [
          "Hallucinations are perception-like experiences without a corresponding external stimulus. Delusions are fixed beliefs assessed in cultural and evidential context. Disorganized speech can reflect disruptions in thought organization, while markedly disorganized or catatonic behavior may affect activity and communication.",
          "Positive symptoms can occur in mood disorders, substance-related conditions and medical illness. Their presence alone does not establish a primary psychotic disorder. Catatonia can occur outside schizophrenia and may require urgent medical care.",
        ],
      },
      {
        heading: "Negative symptoms",
        paragraphs: [
          "Common domains include avolition (reduced initiation and persistence), anhedonia (reduced pleasure), asociality (reduced social interest), alogia (reduced speech) and diminished emotional expression. Reduced expression does not necessarily mean an absence of emotion.",
          "Primary negative symptoms must be distinguished from secondary effects of depression, anxiety, medication sedation, movement adverse effects, active psychosis, social exclusion or limited opportunities. A person who avoids social contact because of fear may need different support from someone experiencing reduced social motivation.",
        ],
      },
      {
        heading: "Cognitive symptoms and diagnostic boundaries",
        paragraphs: [
          "Cognitive difficulties may involve processing speed, attention, working memory, learning, executive functioning and social cognition. They can interfere with everyday tasks even when hallucinations or delusions improve. Cognitive testing may help identify support needs but is not a standalone diagnostic test.",
          "DSM-5-TR includes negative symptoms within schizophrenia Criterion A but requires a qualifying core positive or disorganized speech symptom. Cognitive difficulties are not a standalone Criterion A symptom. ICD-11 describes symptom domains within its own diagnostic framework. ADHD, autism, depression, sleep problems and medical conditions may produce overlapping difficulties.",
        ],
      },
      {
        heading: "Treatment and functional recovery",
        paragraphs: [
          "Antipsychotics can reduce positive symptoms, but effects on primary negative and cognitive symptoms are often more limited. Clinicians assess secondary causes and medication adverse effects before choosing interventions. Cognitive remediation, rehabilitation, supported employment or education and practical accommodations can support functioning.",
          "CBTp, family education and individualized goals can reduce distress and help people participate in meaningful activities. Support should be collaborative, not based on assumptions that reduced initiation reflects laziness or lack of effort.",
        ],
      },
    ],
    comparisons: [
      {
        heading: "Everyday experience vs. clinical threshold",
        columns: ["Pattern", "Everyday experience", "Clinical context"],
        rows: [
          [
            "Motivation",
            "Temporary reluctance or fatigue",
            "Persistent reduction in initiation assessed for causes",
          ],
          [
            "Expression",
            "Reserved communication style",
            "Change or sustained reduction in emotional expression",
          ],
          [
            "Attention",
            "Occasional forgetfulness",
            "Persistent cognitive difficulties affecting functioning",
          ],
        ],
      },
      {
        heading: "Differential diagnosis at a glance",
        columns: ["Condition", "Key distinction", "Assessment focus"],
        rows: [
          [
            "Depression",
            "Low mood or loss of pleasure with depressive syndrome",
            "Assess mood and course",
          ],
          [
            "Medication adverse effects",
            "Sedation or movement symptoms",
            "Review medication timing",
          ],
          ["ADHD or autism", "Developmental patterns may overlap", "Assess early history"],
          [
            "Anxiety or trauma",
            "Avoidance related to threat or distress",
            "Assess triggers and context",
          ],
          [
            "Primary negative symptoms",
            "Persistent reductions not better explained by secondary causes",
            "Assess longitudinally",
          ],
        ],
      },
    ],
    faq: [
      {
        question: "Does positive mean beneficial?",
        answer: "No. It refers to added experiences or behaviors.",
      },
      {
        question: "Are negative symptoms laziness?",
        answer: "No. They describe reductions in functioning that require assessment.",
      },
      {
        question: "Can cognitive symptoms occur without psychosis?",
        answer: "Yes. Many conditions affect cognition.",
      },
      {
        question: "Do all symptoms respond equally to medication?",
        answer:
          "No. Positive symptoms often respond more readily than primary negative or cognitive symptoms.",
      },
      {
        question: "Can rehabilitation help?",
        answer: "Yes. Cognitive remediation and individualized functional supports may help.",
      },
    ],
    references: [
      {
        label: "American Psychiatric Association (2022). DSM-5-TR.",
        href: "https://doi.org/10.1176/appi.books.9780890425787",
      },
      {
        label:
          "World Health Organization (2024). ICD-11 clinical descriptions and diagnostic requirements.",
        href: "https://www.who.int/publications/i/item/9789240077263",
      },
      {
        label: "NIMH. Schizophrenia.",
        href: "https://www.nimh.nih.gov/health/topics/schizophrenia",
      },
      {
        label: "NICE. Psychosis and schizophrenia in adults (CG178).",
        href: "https://www.nice.org.uk/guidance/cg178",
      },
      {
        label: "APA (2020). Practice guideline for the treatment of patients with schizophrenia.",
        href: "https://doi.org/10.1176/appi.books.9780890424841",
      },
      {
        label:
          "Kane et al. (2016). Comprehensive versus usual community care for first-episode psychosis. American Journal of Psychiatry.",
        href: "https://doi.org/10.1176/appi.ajp.2015.15050632",
      },
    ],
    related: [
      { label: "Mood disorders", href: "/mood-disorders" },
      { label: "Therapy approaches", href: "/therapy" },
      { label: "Trauma and stressor-related disorders", href: "/trauma" },
      { label: "Schizophrenia", href: "/psychotic-disorders/schizophrenia" },
      { label: "understanding psychosis", href: "/psychotic-disorders/understanding-psychosis" },
      {
        label: "hallucinations and delusions",
        href: "/psychotic-disorders/hallucinations-and-delusions",
      },
    ],
  },
  "hallucinations-and-delusions": {
    seoTitle: "Hallucinations & Delusions: Guide | Cosmic Dossier",
    description:
      "Learn how hallucinations and delusions differ, why context matters and when to seek support.",
    illustrativeQuote:
      "I hear something others do not hear, and sometimes I struggle to decide what it means.",
    sections: [
      {
        heading: "Perception and belief",
        paragraphs: [
          "Hallucinations and delusions are distinct experiences that may occur together or separately. Hallucinations are perception-like experiences without a corresponding external stimulus; delusions concern fixed beliefs that are not amenable to change in light of conflicting evidence. Both require careful assessment of context.",
          "An illusion is a misinterpretation of an actual stimulus, such as mistaking a shadow for an object. Intrusive thoughts are mental events that may be unwanted or distressing. These distinctions are useful but cannot replace professional assessment.",
        ],
      },
      {
        heading: "Hallucinations and their context",
        paragraphs: [
          "Hallucinations may involve hearing, vision, touch, smell or taste. Their content, frequency, distress, insight and functional impact vary. Hearing voices does not automatically mean schizophrenia. Sleep transitions, bereavement, sensory impairment, medications, substances and neurological conditions can involve unusual perceptual experiences.",
          "New visual or multimodal hallucinations, especially alongside confusion, fever, neurological changes or substance withdrawal, warrant medical assessment. Voices that urge harmful actions require prompt safety assessment; experiencing such a voice does not mean a person will act on it.",
        ],
      },
      {
        heading: "Delusions and belief formation",
        paragraphs: [
          "Clinical assessment considers conviction, flexibility, evidence, cultural context and consequences. Themes may involve persecution, reference, grandiosity, bodily concerns or relationships. The theme alone does not establish a diagnosis, and clinicians must take actual abuse, discrimination and threats seriously.",
          "Overvalued ideas and obsessions can involve strong conviction. OCD and body dysmorphic disorder can include absent insight, while trauma-related hypervigilance can influence threat interpretations. A clinician examines the broader symptom pattern rather than deciding based on whether a belief sounds unusual.",
        ],
      },
      {
        heading: "Diagnostic boundaries and compassionate support",
        paragraphs: [
          "DSM-5-TR and ICD-11 use hallucinations and delusions within several diagnostic categories, including primary psychotic disorders and mood or substance-related presentations. Duration, associated symptoms, functioning and alternative explanations determine classification. Neither experience is a standalone diagnosis.",
          "Supportive communication validates feelings without confirming unverified interpretations. Avoid ridicule and prolonged arguments. CBTp may help people explore alternative explanations and coping strategies, while medication and medical treatment may be appropriate depending on the cause. New or worsening symptoms warrant prompt professional assessment.",
        ],
      },
    ],
    comparisons: [
      {
        heading: "Everyday experience vs. clinical threshold",
        columns: ["Pattern", "Everyday experience", "Clinical context"],
        rows: [
          [
            "Hearing something",
            "Brief sound around sleep onset",
            "Recurrent perception assessed for context and impact",
          ],
          [
            "Misinterpreting a stimulus",
            "Mistaking a shadow for an object",
            "Distinguish illusion from hallucination",
          ],
          [
            "Strong belief",
            "Conviction that can change with evidence",
            "Fixed belief assessed for cultural and clinical context",
          ],
        ],
      },
      {
        heading: "Differential diagnosis at a glance",
        columns: ["Condition", "Key distinction", "Assessment focus"],
        rows: [
          [
            "OCD with absent insight",
            "Obsession-compulsion pattern",
            "Assess intrusive thoughts and rituals",
          ],
          [
            "Trauma-related experiences",
            "Intrusions or threat sensitivity",
            "Assess triggers and dissociation",
          ],
          [
            "Mood disorder with psychotic features",
            "Psychosis during mood episodes",
            "Assess episode timing",
          ],
          [
            "Delirium or neurological illness",
            "Acute cognitive or neurological changes",
            "Medical assessment",
          ],
          [
            "Primary psychotic disorder",
            "Broader psychotic syndrome",
            "Assess course and other symptoms",
          ],
        ],
      },
    ],
    faq: [
      {
        question: "Are hallucinations and delusions the same?",
        answer: "No. One concerns perception and the other belief.",
      },
      {
        question: "Does hearing voices mean schizophrenia?",
        answer: "No. Many clinical and nonclinical contexts can involve voices.",
      },
      {
        question: "Can someone know a hallucination is not real?",
        answer: "Yes. Insight can be preserved or fluctuate.",
      },
      {
        question: "Is every unusual belief a delusion?",
        answer: "No. Cultural context, evidence and clinical assessment matter.",
      },
      {
        question: "Should I argue with someone about a delusion?",
        answer: "Avoid confrontation; acknowledge distress and encourage appropriate support.",
      },
    ],
    references: [
      {
        label: "American Psychiatric Association (2022). DSM-5-TR.",
        href: "https://doi.org/10.1176/appi.books.9780890425787",
      },
      {
        label:
          "World Health Organization (2024). ICD-11 clinical descriptions and diagnostic requirements.",
        href: "https://www.who.int/publications/i/item/9789240077263",
      },
      {
        label: "NIMH. Schizophrenia.",
        href: "https://www.nimh.nih.gov/health/topics/schizophrenia",
      },
      {
        label: "NICE. Psychosis and schizophrenia in adults (CG178).",
        href: "https://www.nice.org.uk/guidance/cg178",
      },
      {
        label: "APA (2020). Practice guideline for the treatment of patients with schizophrenia.",
        href: "https://doi.org/10.1176/appi.books.9780890424841",
      },
      {
        label:
          "Kane et al. (2016). Comprehensive versus usual community care for first-episode psychosis. American Journal of Psychiatry.",
        href: "https://doi.org/10.1176/appi.ajp.2015.15050632",
      },
    ],
    related: [
      { label: "Mood disorders", href: "/mood-disorders" },
      { label: "Therapy approaches", href: "/therapy" },
      { label: "Trauma and stressor-related disorders", href: "/trauma" },
      { label: "Schizophrenia", href: "/psychotic-disorders/schizophrenia" },
      { label: "understanding psychosis", href: "/psychotic-disorders/understanding-psychosis" },
      {
        label: "positive negative cognitive symptoms",
        href: "/psychotic-disorders/positive-negative-cognitive-symptoms",
      },
    ],
  },
  "early-psychosis-and-warning-signs": {
    "seoTitle": "Early Psychosis & Warning Signs | Cosmic Dossier",
    "description": "Understand possible early psychosis signs, changes from baseline, professional assessment and coordinated specialty care.",
    "illustrativeQuote": "My sleep and concentration changed, and ordinary conversations started to feel unusually significant. I wanted someone to help me understand why.",
    "sections": [
      {
        "heading": "Recognizing changes without assuming a diagnosis",
        "paragraphs": [
          "Early psychosis may involve emerging changes in perception, belief formation, speech or behavior. Some people notice a gradual decline in functioning before a first episode; others experience an abrupt onset. Withdrawal, disrupted sleep, reduced motivation and difficulty concentrating are nonspecific and occur in many other conditions.",
          "A change from the person's usual functioning is more informative than an isolated trait. A lifelong preference for solitude, autistic sensory differences or an unconventional spiritual belief should not be treated as evidence of emerging psychosis."
        ]
      },
      {
        "heading": "Clinical high risk and diagnostic boundaries",
        "paragraphs": [
          "Clinical high-risk states are specialist assessment constructs, not predictions that an individual will develop schizophrenia. Attenuated psychotic symptoms may involve unusual experiences with some retained doubt or insight. Brief intermittent psychotic symptoms and certain combinations of vulnerability and functional decline can also prompt specialist evaluation.",
          "DSM-5-TR places attenuated psychosis syndrome among conditions for further study. It is not equivalent to schizophrenia. ICD-11 schizophrenia has its own symptom and duration requirements; neither classification establishes schizophrenia from a list of warning signs. Many people assessed as high risk do not develop a psychotic disorder, although they may still need support."
        ]
      },
      {
        "heading": "Assessment and alternative explanations",
        "paragraphs": [
          "A clinician explores symptom onset, frequency, distress, conviction, functioning, mood, sleep, trauma, medications and substance exposure. Physical and neurological assessment may be needed. With consent, family or other trusted people can help establish the timeline.",
          "Mania, severe depression, OCD, dissociation, sleep deprivation and substance effects can produce overlapping experiences. Sudden confusion, fever, seizures or fluctuating attention warrant urgent medical evaluation rather than assuming a primary psychiatric disorder."
        ]
      },
      {
        "heading": "Early intervention and practical support",
        "paragraphs": [
          "New or worsening psychotic symptoms warrant prompt professional assessment. Coordinated Specialty Care for first-episode psychosis integrates medication management, psychotherapy, family education, case management and supported education or employment. The RAISE trial supports this approach.",
          "For people considered at increased risk but without established psychosis, NICE recommends individual CBT with or without family intervention, treatment of coexisting conditions and monitoring when indicated. It advises against antipsychotics solely to prevent psychosis in this group. Established psychosis requires a different individualized treatment discussion.",
          "Supportive conversations acknowledge distress without endorsing or aggressively disputing unusual beliefs. Help the person access care, maintain ordinary routines where possible and identify trusted support. Immediate danger, inability to meet basic needs or a suspected medical emergency requires urgent help."
        ]
      }
    ],
    "comparisons": [
      {
        "heading": "Changes in context",
        "columns": [
          "Experience",
          "Possible alternative context",
          "Assessment focus"
        ],
        "rows": [
          [
            "Social withdrawal",
            "Depression, anxiety or longstanding preference",
            "Change from baseline and functional impact"
          ],
          [
            "Unusual perceptions",
            "Sleep transitions, trauma or sensory differences",
            "Frequency, context and distress"
          ],
          [
            "Suspiciousness",
            "Actual threats, anxiety or trauma",
            "Evidence, flexibility and cultural context"
          ],
          [
            "Disorganized communication",
            "Developmental differences or acute illness",
            "New change and accompanying symptoms"
          ]
        ]
      },
      {
        "heading": "Different levels of clinical concern",
        "columns": [
          "Pattern",
          "Meaning",
          "Response"
        ],
        "rows": [
          [
            "Nonspecific changes",
            "Not diagnostic",
            "Assess persistent distress or impairment"
          ],
          [
            "Attenuated symptoms",
            "Possible specialist risk assessment",
            "Timely referral"
          ],
          [
            "First-episode psychosis",
            "Clinical syndrome requiring assessment",
            "Prompt multidisciplinary care"
          ],
          [
            "Acute confusion or immediate danger",
            "Possible emergency",
            "Emergency evaluation"
          ]
        ]
      }
    ],
    "faq": [
      {
        "question": "Do warning signs mean schizophrenia is inevitable?",
        "answer": "No. They are nonspecific, and even specialist high-risk classifications do not establish an inevitable outcome."
      },
      {
        "question": "Can early psychosis appear suddenly?",
        "answer": "Yes. Onset may be gradual or abrupt."
      },
      {
        "question": "Should everyone at increased risk take antipsychotics?",
        "answer": "No. NICE advises against prescribing them solely to prevent psychosis in people considered at increased risk."
      },
      {
        "question": "What is coordinated specialty care?",
        "answer": "A multidisciplinary approach to first-episode psychosis that combines clinical treatment with practical and family support."
      },
      {
        "question": "When should someone seek help?",
        "answer": "New or worsening psychotic symptoms warrant prompt assessment; immediate danger or medical emergencies require emergency care."
      }
    ],
    "references": [
      {
        "label": "American Psychiatric Association (2022). DSM-5-TR.",
        "href": "https://doi.org/10.1176/appi.books.9780890425787"
      },
      {
        "label": "World Health Organization (2024). ICD-11 clinical descriptions and diagnostic requirements.",
        "href": "https://www.who.int/publications/i/item/9789240077263"
      },
      {
        "label": "NICE. Psychosis and schizophrenia in adults (CG178).",
        "href": "https://www.nice.org.uk/guidance/cg178"
      },
      {
        "label": "Kane et al. (2016). Comprehensive versus usual community care for first-episode psychosis.",
        "href": "https://doi.org/10.1176/appi.ajp.2015.15050632"
      },
      {
        "label": "NIMH. Understanding Psychosis.",
        "href": "https://www.nimh.nih.gov/health/publications/understanding-psychosis"
      }
    ],
    "related": [
      {
        "label": "Understanding psychosis",
        "href": "/psychotic-disorders/understanding-psychosis"
      },
      {
        "label": "Schizophrenia",
        "href": "/psychotic-disorders/schizophrenia"
      },
      {
        "label": "Mood disorders",
        "href": "/mood-disorders"
      },
      {
        "label": "Anxiety disorders",
        "href": "/anxiety-disorders"
      },
      {
        "label": "Trauma",
        "href": "/trauma"
      },
      {
        "label": "Neurodevelopmental conditions",
        "href": "/neurodevelopmental"
      },
      {
        "label": "Personality disorders",
        "href": "/personality-disorders"
      }
    ]
  },
  "psychosis-vs-dissociation": {
    "seoTitle": "Psychosis vs. Dissociation | Cosmic Dossier",
    "description": "Explore overlapping psychotic and dissociative experiences, reality testing, trauma, differential assessment and treatment.",
    "illustrativeQuote": "Sometimes the world feels unreal, and sometimes I am unsure what to make of what I hear. Describing the difference is difficult.",
    "sections": [
      {
        "heading": "Two overlapping clinical concepts",
        "paragraphs": [
          "Psychosis involves disturbances in reality testing that may include delusions, hallucinations and disorganized thinking. Dissociation involves disruptions in the integration of consciousness, memory, identity, perception or experience of the self. Neither term describes one single diagnosis.",
          "Depersonalization may feel like detachment from one's body or thoughts; derealization may make surroundings feel unreal or distant. Dissociative amnesia involves gaps in autobiographical memory beyond ordinary forgetting. These experiences can be distressing even when a person knows the feeling does not reflect an actual change in the world."
        ]
      },
      {
        "heading": "Diagnostic boundaries and overlap",
        "paragraphs": [
          "In DSM-5-TR depersonalization/derealization disorder, reality testing remains intact during the experiences. This requirement should not be generalized to every dissociative presentation. ICD-11 also recognizes depersonalization-derealization disorder and other dissociative disorders as distinct diagnostic categories.",
          "Voice hearing can occur in dissociative disorders, psychotic disorders and other contexts. The perceived location of a voice, trauma history or degree of insight alone cannot reliably distinguish these conditions. Psychosis and dissociation may coexist; trauma exposure is relevant to both but does not establish either diagnosis."
        ]
      },
      {
        "heading": "How clinicians investigate the difference",
        "paragraphs": [
          "Assessment considers the sequence of symptoms, memory discontinuities, identity experiences, thought organization, mood episodes, triggers, cultural context and functional changes. Clinicians explore how the person interprets experiences without treating unusual descriptions as proof of a diagnosis.",
          "Panic attacks can involve derealization; OCD may involve intrusive thoughts with variable insight. Autism-related sensory experiences, sleep phenomena, medications and neurological conditions can also complicate assessment. New psychotic symptoms or sudden changes in awareness require prompt evaluation."
        ]
      },
      {
        "heading": "Treatment and recovery",
        "paragraphs": [
          "Treatment follows the assessed condition and the person's goals. For psychosis, care may include antipsychotic medication, CBT for psychosis and multidisciplinary support. Dissociative symptoms may benefit from psychological treatment emphasizing safety, stabilization and individualized coping skills; treatment of coexisting PTSD may be appropriate.",
          "Grounding strategies can help some people reconnect with the present, but they are not a diagnostic test or a substitute for care. Trauma-focused treatment should be individualized, especially when symptoms are severe or unstable. Medication may address coexisting conditions; there is no established medication specifically approved to treat dissociation itself.",
          "A person need not settle the diagnostic distinction before seeking support. Acute confusion, immediate danger or inability to maintain safety requires urgent evaluation."
        ]
      }
    ],
    "comparisons": [
      {
        "heading": "Common experiences and their interpretation",
        "columns": [
          "Feature",
          "Psychosis",
          "Dissociation"
        ],
        "rows": [
          [
            "Reality testing",
            "May be impaired; insight varies",
            "Preserved in depersonalization/derealization disorder"
          ],
          [
            "Voice hearing",
            "Can occur",
            "Can occur"
          ],
          [
            "Memory gaps",
            "May occur for several reasons",
            "Can be a central dissociative feature"
          ],
          [
            "Unreality",
            "May involve altered beliefs about the world",
            "May involve a felt sense of detachment"
          ],
          [
            "Trauma",
            "May be relevant",
            "May be relevant"
          ]
        ]
      },
      {
        "heading": "Differential assessment",
        "columns": [
          "Context",
          "Potential overlap",
          "Assessment focus"
        ],
        "rows": [
          [
            "PTSD",
            "Intrusions, voices or detachment",
            "Trauma symptoms and timeline"
          ],
          [
            "Panic",
            "Derealization and fear",
            "Panic episodes and bodily symptoms"
          ],
          [
            "OCD",
            "Intrusive thoughts and variable insight",
            "Obsessions and compulsions"
          ],
          [
            "Mood disorders",
            "Psychosis or detachment",
            "Relationship to mood episodes"
          ],
          [
            "Medical or substance effects",
            "Altered awareness or perception",
            "Medical history and exposure timing"
          ]
        ]
      }
    ],
    "faq": [
      {
        "question": "Is dissociation a form of psychosis?",
        "answer": "No. They are distinct concepts that can overlap or coexist."
      },
      {
        "question": "Can someone with dissociation hear voices?",
        "answer": "Yes. Voice hearing is not specific to a single diagnosis."
      },
      {
        "question": "Does intact insight rule out psychosis?",
        "answer": "No. Insight varies, and assessment considers the full clinical picture."
      },
      {
        "question": "Does trauma prove that symptoms are dissociative?",
        "answer": "No. Trauma history alone cannot establish the explanation for symptoms."
      },
      {
        "question": "Can both conditions be treated?",
        "answer": "Yes. Individualized assessment can guide treatment for each symptom pattern and any coexisting conditions."
      }
    ],
    "references": [
      {
        "label": "American Psychiatric Association (2022). DSM-5-TR.",
        "href": "https://doi.org/10.1176/appi.books.9780890425787"
      },
      {
        "label": "World Health Organization (2024). ICD-11 clinical descriptions and diagnostic requirements.",
        "href": "https://www.who.int/publications/i/item/9789240077263"
      },
      {
        "label": "NICE. Psychosis and schizophrenia in adults (CG178).",
        "href": "https://www.nice.org.uk/guidance/cg178"
      },
      {
        "label": "VA National Center for PTSD. Dissociative subtype of PTSD.",
        "href": "https://www.ptsd.va.gov/professional/treat/essentials/dissociative_subtype.asp"
      }
    ],
    "related": [
      {
        "label": "Understanding psychosis",
        "href": "/psychotic-disorders/understanding-psychosis"
      },
      {
        "label": "Schizophrenia",
        "href": "/psychotic-disorders/schizophrenia"
      },
      {
        "label": "Mood disorders",
        "href": "/mood-disorders"
      },
      {
        "label": "Anxiety disorders",
        "href": "/anxiety-disorders"
      },
      {
        "label": "Trauma",
        "href": "/trauma"
      },
      {
        "label": "Neurodevelopmental conditions",
        "href": "/neurodevelopmental"
      },
      {
        "label": "Personality disorders",
        "href": "/personality-disorders"
      }
    ]
  },
  "schizotypal-vs-schizophrenia": {
    "seoTitle": "Schizotypal vs. Schizophrenia | Cosmic Dossier",
    "description": "Compare schizotypal personality disorder and schizophrenia, diagnostic classifications, symptom course and individualized care.",
    "illustrativeQuote": "I have always experienced social situations and coincidences differently from others. My clinician wanted to understand what had been lifelong and what had changed.",
    "sections": [
      {
        "heading": "Enduring patterns and psychotic syndromes",
        "paragraphs": [
          "Schizotypal personality disorder in DSM-5-TR describes an enduring pattern of interpersonal difficulties, cognitive or perceptual distortions and eccentric behavior. Schizophrenia is a psychotic disorder involving a characteristic symptom syndrome and course. Shared features do not make these diagnoses interchangeable.",
          "Ideas of reference, unusual perceptual experiences, suspiciousness and unusual speech can occur in schizotypal presentations. An idea of reference may involve interpreting events as personally meaningful without the fixed conviction of a delusion. The distinction depends on context and clinical assessment, not a single belief or behavior."
        ]
      },
      {
        "heading": "DSM-5-TR and ICD-11 classification",
        "paragraphs": [
          "DSM-5-TR classifies schizotypal personality disorder within Cluster A personality disorders and recognizes its relationship to the schizophrenia spectrum. It requires a pervasive pattern beginning by early adulthood, across contexts, with at least five of nine specified features. These include ideas of reference, unusual beliefs, unusual perceptual experiences, odd thinking or speech, suspiciousness, constricted or inappropriate affect, eccentric behavior or appearance, lack of close friends and persistent social anxiety associated with paranoid fears.",
          "DSM schizophrenia requires at least two characteristic active-phase symptoms, including delusions, hallucinations or disorganized speech, with continuous disturbance for at least six months and functional impairment. ICD-11 schizophrenia instead uses a minimum one-month symptom threshold with its own core symptom requirements.",
          "ICD-11 classifies schizotypal disorder within schizophrenia or other primary psychotic disorders rather than the personality disorder grouping. Its persistent pattern generally lasts at least two years and does not meet schizophrenia requirements. DSM and ICD categories should not be treated as exact equivalents."
        ]
      },
      {
        "heading": "Differential diagnosis and longitudinal assessment",
        "paragraphs": [
          "Clinicians examine developmental history, baseline functioning, persistence, severity, cultural context and changes over time. Schizotypal presentations may include transient psychotic experiences, but sustained symptoms warrant reassessment for a psychotic disorder. Schizotypal traits do not inevitably progress to schizophrenia.",
          "Schizoid personality disorder involves detachment without requiring cognitive-perceptual distortions. Avoidant personality disorder centers on social inhibition and fears of negative evaluation. Autism involves developmental social communication differences and restricted or repetitive patterns. These distinctions require careful assessment rather than assumptions based on isolation or eccentricity.",
          "Mood episodes, OCD with poor insight, trauma, substances and medical conditions can also contribute to overlapping experiences. Culturally shared spiritual beliefs should not be pathologized solely because they are unfamiliar to an assessor."
        ]
      },
      {
        "heading": "Treatment and support",
        "paragraphs": [
          "For schizotypal presentations, individualized psychological support may address distress, social difficulties and practical functioning. Evidence specific to schizotypal personality disorder is more limited than evidence for schizophrenia. Medication may be considered for particular symptoms or coexisting conditions by a qualified prescriber, rather than assumed necessary for everyone.",
          "Schizophrenia care may include antipsychotic medication, CBT for psychosis, family support and rehabilitation. First-episode services can support education, employment and recovery goals. New or worsening psychotic symptoms warrant prompt assessment regardless of a previous personality disorder diagnosis.",
          "Neither diagnosis determines a person's character, dangerousness or capacity for meaningful relationships. Care should respect autonomy, preferences and individual strengths."
        ]
      }
    ],
    "comparisons": [
      {
        "heading": "Diagnostic comparison",
        "columns": [
          "Feature",
          "Schizotypal personality disorder (DSM)",
          "Schizophrenia (DSM)"
        ],
        "rows": [
          [
            "Course",
            "Enduring pattern across contexts",
            "Characteristic syndrome with longitudinal duration threshold"
          ],
          [
            "Perceptual experiences",
            "Unusual experiences may occur",
            "Hallucinations may be prominent"
          ],
          [
            "Beliefs",
            "Odd beliefs or ideas of reference",
            "Delusions may occur"
          ],
          [
            "Functioning",
            "Interpersonal and other difficulties",
            "Substantial decline or failure to achieve expected functioning"
          ],
          [
            "Classification",
            "Cluster A personality disorder",
            "Schizophrenia spectrum disorder"
          ]
        ]
      },
      {
        "heading": "Other overlapping presentations",
        "columns": [
          "Condition",
          "Distinction",
          "Assessment focus"
        ],
        "rows": [
          [
            "Schizoid personality disorder",
            "Detachment without required perceptual distortions",
            "Interpersonal preferences and cognition"
          ],
          [
            "Avoidant personality disorder",
            "Fear of rejection or negative evaluation",
            "Motivation for avoidance"
          ],
          [
            "Autism",
            "Developmental social and behavioral differences",
            "Early developmental history"
          ],
          [
            "Mood disorder with psychotic features",
            "Psychosis confined to mood episodes",
            "Episode timeline"
          ]
        ]
      }
    ],
    "faq": [
      {
        "question": "Are schizotypal personality disorder and schizophrenia the same?",
        "answer": "No. They have different diagnostic requirements despite overlapping features."
      },
      {
        "question": "Does schizotypal personality disorder inevitably become schizophrenia?",
        "answer": "No. Increased vulnerability does not mean inevitable progression."
      },
      {
        "question": "Why does ICD-11 classify schizotypal disorder differently?",
        "answer": "ICD-11 places it in the primary psychotic disorders grouping, whereas DSM uses a personality disorder category."
      },
      {
        "question": "Does eccentricity establish a disorder?",
        "answer": "No. Clinical assessment considers persistence, impairment, cultural context and alternative explanations."
      },
      {
        "question": "Can someone receive support without a schizophrenia diagnosis?",
        "answer": "Yes. Treatment can address distress, functioning and coexisting conditions regardless of whether schizophrenia criteria are met."
      }
    ],
    "references": [
      {
        "label": "American Psychiatric Association (2022). DSM-5-TR.",
        "href": "https://doi.org/10.1176/appi.books.9780890425787"
      },
      {
        "label": "World Health Organization (2024). ICD-11 clinical descriptions and diagnostic requirements.",
        "href": "https://www.who.int/publications/i/item/9789240077263"
      },
      {
        "label": "NICE. Psychosis and schizophrenia in adults (CG178).",
        "href": "https://www.nice.org.uk/guidance/cg178"
      }
    ],
    "related": [
      {
        "label": "Understanding psychosis",
        "href": "/psychotic-disorders/understanding-psychosis"
      },
      {
        "label": "Schizophrenia",
        "href": "/psychotic-disorders/schizophrenia"
      },
      {
        "label": "Mood disorders",
        "href": "/mood-disorders"
      },
      {
        "label": "Anxiety disorders",
        "href": "/anxiety-disorders"
      },
      {
        "label": "Trauma",
        "href": "/trauma"
      },
      {
        "label": "Neurodevelopmental conditions",
        "href": "/neurodevelopmental"
      },
      {
        "label": "Personality disorders",
        "href": "/personality-disorders"
      }
    ]
  },
};
