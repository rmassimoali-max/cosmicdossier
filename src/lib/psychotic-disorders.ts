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
};
