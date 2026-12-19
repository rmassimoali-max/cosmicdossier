// Educational cross-references: CDC FY 2027 ICD-10-CM, WHO ICD-11 MMS/CDDR,
// and the DSM-5-TR diagnostic framework. Related/example codes are deliberately
// excluded from machine-readable codes when they are not direct equivalents.
export type ClinicalCode = { code: string; label: string; related?: boolean };
export type ConditionClassification = {
  name: string;
  alternateName?: readonly string[];
  icd10Code: readonly ClinicalCode[];
  icd11Code: readonly ClinicalCode[];
  icd10Note?: string;
  icd11Note?: string;
  dsm5Category: string;
  generalThreshold: string;
};
export type ClinicalClassification =
  | { isDiagnosableCondition: false }
  | { isDiagnosableCondition: true; conditions: readonly ConditionClassification[] };

const code = (code: string, label: string, related = false): ClinicalCode => ({
  code,
  label,
  ...(related ? { related: true } : {}),
});
const condition = (
  name: string,
  icd10Code: readonly ClinicalCode[],
  icd11Code: readonly ClinicalCode[],
  dsm5Category: string,
  generalThreshold: string,
  options: Pick<ConditionClassification, "alternateName" | "icd10Note" | "icd11Note"> = {},
): ConditionClassification => ({
  name,
  icd10Code,
  icd11Code,
  dsm5Category,
  generalThreshold,
  ...options,
});

const pdThreshold =
  "Beyond the disorder-specific features, an enduring pattern of inner experience and behavior must markedly diverge from cultural expectations in at least two domains: cognition, emotion, interpersonal functioning or impulse control. The pattern is pervasive and inflexible across personal and social contexts, stable and longstanding with onset traceable to adolescence or early adulthood. It causes clinically significant distress or impairment and is not better explained by another mental disorder, a substance or a medical condition.";
const pdNote =
  "ICD-11 uses a dimensional personality disorder model: severity is specified and trait-domain qualifiers may be added; it does not retain most DSM categorical types.";
const pd = (
  name: string,
  cm: ClinicalCode,
  cluster: string,
  abbreviation: string,
  icd11 = [code("6D10", "Personality disorder")],
  icd11Note = pdNote,
  threshold = pdThreshold,
) =>
  condition(
    name,
    [cm],
    icd11,
    "DSM-5-TR Section II — Cluster " + cluster + " Personality Disorders",
    threshold,
    { alternateName: [abbreviation], icd11Note },
  );
const anxiety = "DSM-5-TR Section II — Anxiety Disorders";
const trauma = "DSM-5-TR Section II — Trauma- and Stressor-Related Disorders";
const dissociation = "DSM-5-TR Section II — Dissociative Disorders";
const neuro = "DSM-5-TR Section II — Neurodevelopmental Disorders";
const depression = "DSM-5-TR Section II — Depressive Disorders";
const bipolar = "DSM-5-TR Section II — Bipolar and Related Disorders";
const psychotic = "DSM-5-TR Section II — Schizophrenia Spectrum and Other Psychotic Disorders";

export const clinicalClassifications: Readonly<
  Record<string, Readonly<Record<string, readonly ConditionClassification[]>>>
> = {
  "personality-disorders": {
    paranoid: [
      pd(
        "Paranoid personality disorder",
        code("F60.0", "Paranoid personality disorder"),
        "A",
        "PPD",
      ),
    ],
    schizoid: [
      pd(
        "Schizoid personality disorder",
        code("F60.1", "Schizoid personality disorder"),
        "A",
        "SzPD",
      ),
    ],
    schizotypal: [
      pd(
        "Schizotypal personality disorder",
        code("F21", "Schizotypal disorder"),
        "A",
        "STPD",
        [code("6A22", "Schizotypal disorder")],
        "ICD-11 classifies schizotypal disorder among schizophrenia or other primary psychotic disorders, not the personality disorder category.",
      ),
    ],
    antisocial: [
      pd(
        "Antisocial personality disorder",
        code("F60.2", "Antisocial personality disorder"),
        "B",
        "ASPD",
        undefined,
        undefined,
        pdThreshold.replace(
          /\.$/,
          "; antisocial personality disorder additionally requires age 18 or older and evidence of conduct disorder before age 15.",
        ),
      ),
    ],
    borderline: [
      pd(
        "Borderline personality disorder",
        code("F60.3", "Borderline personality disorder"),
        "B",
        "BPD",
        [code("6D10", "Personality disorder"), code("6D11.5", "Borderline pattern")],
        pdNote + " The borderline pattern is an additional qualifier, not a standalone diagnosis.",
      ),
    ],
    histrionic: [
      pd(
        "Histrionic personality disorder",
        code("F60.4", "Histrionic personality disorder"),
        "B",
        "HPD",
      ),
    ],
    narcissistic: [
      pd(
        "Narcissistic personality disorder",
        code("F60.81", "Narcissistic personality disorder"),
        "B",
        "NPD",
      ),
    ],
    avoidant: [
      pd(
        "Avoidant personality disorder",
        code("F60.6", "Avoidant personality disorder"),
        "C",
        "AvPD",
      ),
    ],
    dependent: [
      pd(
        "Dependent personality disorder",
        code("F60.7", "Dependent personality disorder"),
        "C",
        "DPD",
      ),
    ],
    "obsessive-compulsive": [
      pd(
        "Obsessive-compulsive personality disorder",
        code("F60.5", "Obsessive-compulsive personality disorder"),
        "C",
        "OCPD",
      ),
    ],
    "trait-specified": [
      condition(
        "Personality disorder—trait specified",
        [],
        [code("6D10", "Personality disorder")],
        "DSM-5-TR Section III — Alternative Model for Personality Disorders (AMPD)",
        "The alternative model requires moderate or greater difficulty in personality functioning in at least two areas of identity, self-direction, empathy and intimacy, with one or more pathological personality traits, when a specific AMPD personality disorder is not met. The pattern must be relatively inflexible, pervasive and stable, not better accounted for by developmental stage, sociocultural context, another mental disorder, substance or medical condition.",
        {
          alternateName: ["PD-TS"],
          icd10Note:
            "No dedicated ICD-10-CM code for the Section III model; other specified and unspecified personality disorders are distinct Section II diagnoses.",
          icd11Note: pdNote,
        },
      ),
    ],
  },
  "anxiety-disorders": {
    "generalized-anxiety-disorder": [
      condition(
        "Generalized anxiety disorder",
        [code("F41.1", "Generalized anxiety disorder")],
        [code("6B00", "Generalised anxiety disorder")],
        anxiety,
        "Excessive, difficult-to-control worry about multiple activities or events occurs more days than not for at least six months, accompanied by the required associated symptoms. It causes clinically significant distress or impairment and is not attributable to substances, medical conditions or another mental disorder.",
        { alternateName: ["GAD"] },
      ),
    ],
    "panic-disorder": [
      condition(
        "Panic disorder",
        [code("F41.0", "Panic disorder [episodic paroxysmal anxiety]")],
        [code("6B01", "Panic disorder")],
        anxiety,
        "Recurrent unexpected panic attacks are required, with at least one followed by a month or more of persistent concern about further attacks or their consequences, or maladaptive behavioral change. The attacks cannot be attributed to substances, medical conditions or another mental disorder.",
      ),
    ],
    "social-anxiety-disorder": [
      condition(
        "Social anxiety disorder",
        [code("F40.10", "Social phobia, unspecified")],
        [code("6B04", "Social anxiety disorder")],
        anxiety,
        "Marked fear of social situations involving possible scrutiny leads to avoidance or intensely fearful endurance; the fear is disproportionate to the actual threat and sociocultural context. It typically persists at least six months, causes significant distress or impairment, and is not better accounted for by other disorders, substances or medical conditions.",
        { alternateName: ["Social phobia"] },
      ),
    ],
    agoraphobia: [
      condition(
        "Agoraphobia",
        [code("F40.00", "Agoraphobia, unspecified")],
        [code("6B02", "Agoraphobia")],
        anxiety,
        "Marked fear of at least two specified types of situations centers on difficulty escaping or obtaining help; situations are avoided, require a companion or are endured with intense fear. Fear is disproportionate, typically persists at least six months, causes significant distress or impairment, and is not better explained by another mental disorder; medical conditions do not adequately account for its excess.",
      ),
    ],
    "specific-phobias": [
      condition(
        "Specific phobia",
        [
          code("F40.218", "Other animal type phobia"),
          code("F40.228", "Other natural environment type phobia"),
          code("F40.230", "Fear of blood"),
          code("F40.231", "Fear of injections and transfusions"),
          code("F40.232", "Fear of other medical care"),
          code("F40.233", "Fear of injury"),
          code("F40.248", "Other situational type phobia"),
          code("F40.298", "Other specified phobia"),
        ],
        [code("6B03", "Specific phobia")],
        anxiety,
        "Marked fear of a specific object or situation nearly always produces immediate anxiety and avoidance or fearful endurance; fear is disproportionate to actual danger and context. It typically lasts at least six months, causes clinically significant distress or impairment, and is not better explained by another mental disorder.",
        {
          icd10Note:
            "The specific code depends on the phobia type; these are the DSM-5-TR type-based codes.",
        },
      ),
    ],
    "separation-anxiety-disorder": [
      condition(
        "Separation anxiety disorder",
        [code("F93.0", "Separation anxiety disorder of childhood")],
        [code("6B05", "Separation anxiety disorder")],
        anxiety,
        "Developmentally inappropriate, excessive separation fear must meet the required symptom threshold and persist at least four weeks in children and adolescents, and typically six months or more in adults. It causes clinically significant distress or impairment and is not better explained by another mental disorder.",
        {
          icd10Note:
            "Despite the historical ICD-10-CM label, DSM-5-TR permits diagnosis in adults.",
        },
      ),
    ],
    "selective-mutism": [
      condition(
        "Selective mutism",
        [code("F94.0", "Selective mutism")],
        [code("6B06", "Selective mutism")],
        anxiety,
        "Consistent failure to speak in particular expected situations despite speaking elsewhere lasts at least one month, beyond the initial month of school, and interferes with education, work or social communication. It is not due to unfamiliarity with the language, a communication disorder, or occurring exclusively during autism or a psychotic disorder.",
      ),
    ],
    "substance-medication-induced-anxiety": [
      condition(
        "Substance/medication-induced anxiety disorder",
        [
          code("F10.180", "Alcohol abuse with alcohol-induced anxiety disorder", true),
          code("F10.280", "Alcohol dependence with alcohol-induced anxiety disorder", true),
          code("F10.980", "Alcohol use, unspecified with alcohol-induced anxiety disorder", true),
        ],
        [code("6C40.71", "Alcohol-induced anxiety disorder", true)],
        anxiety,
        "Prominent anxiety or panic develops during or soon after intoxication, withdrawal or exposure to a medication capable of causing the symptoms. Symptoms cause significant distress or impairment, do not occur exclusively during delirium and are not better explained by an independent anxiety disorder.",
        {
          icd10Note:
            "Illustrative alcohol-specific codes only; coding depends on the causal substance and associated use disorder.",
          icd11Note: "Substance-specific diagnoses; alcohol is one example, not a universal code.",
        },
      ),
    ],
    "anxiety-due-to-medical-condition": [
      condition(
        "Anxiety disorder due to another medical condition",
        [code("F06.4", "Anxiety disorder due to known physiological condition")],
        [code("6E63", "Secondary anxiety syndrome")],
        anxiety,
        "Prominent anxiety or panic must be supported by clinical evidence that it is a direct physiological consequence of another medical condition. Symptoms cause significant distress or impairment, do not occur exclusively during delirium and are not better explained by another mental disorder.",
      ),
    ],
    "obsessive-compulsive-disorder": [
      condition(
        "Obsessive-compulsive disorder",
        [code("F42.9", "Obsessive-compulsive disorder, unspecified")],
        [code("6B20", "Obsessive-compulsive disorder")],
        "DSM-5-TR Section II — Obsessive-Compulsive and Related Disorders",
        "Obsessions, compulsions or both must be time-consuming (for example, more than one hour per day) or cause significant distress or impairment. They are not attributable to substances or medical conditions and are not better explained by another mental disorder.",
        { alternateName: ["OCD"] },
      ),
    ],
  },
  trauma: {
    "dissociative-identity-disorder": [
      condition(
        "Dissociative identity disorder",
        [code("F44.81", "Dissociative identity disorder")],
        [
          code("6B64", "Dissociative identity disorder"),
          code("6B65", "Partial dissociative identity disorder", true),
        ],
        dissociation,
        "DSM-5-TR requires disruption of identity involving at least two distinct states, recurrent memory gaps beyond ordinary forgetting, and significant distress or impairment. The presentation is not explained by substances, medical conditions, accepted cultural or religious practice, or ordinary childhood fantasy play.",
        {
          alternateName: ["DID"],
          icd11Note:
            "ICD-11 DID focuses on recurrent executive control by at least two states. Partial DID (6B65) is a related, distinct ICD-11 diagnosis, not an equivalent code.",
        },
      ),
    ],
    "depersonalization-derealization-disorder": [
      condition(
        "Depersonalization/derealization disorder",
        [code("F48.1", "Depersonalization-derealization syndrome")],
        [code("6B66", "Depersonalization-derealization disorder")],
        dissociation,
        "Persistent or recurrent depersonalization, derealization or both occur with intact reality testing and clinically significant distress or impairment. Symptoms are not attributable to substances or a medical condition or better explained by another mental disorder.",
        { alternateName: ["DPDR", "DDD"] },
      ),
    ],
    "post-traumatic-stress-disorder": [
      condition(
        "Posttraumatic stress disorder",
        [code("F43.10", "Post-traumatic stress disorder, unspecified")],
        [code("6B40", "Post traumatic stress disorder")],
        trauma,
        "After qualifying exposure to actual or threatened death, serious injury or sexual violence, the required trauma-related symptom clusters persist for more than one month. Symptoms cause significant distress or impairment and are not attributable to a substance or medical condition.",
        {
          alternateName: ["PTSD"],
          icd11Note: "ICD-11 uses a narrower set of core symptom clusters.",
        },
      ),
    ],
    "complex-ptsd": [
      condition(
        "Complex post traumatic stress disorder",
        [],
        [code("6B41", "Complex post traumatic stress disorder")],
        "No standalone DSM-5-TR diagnosis — ICD-11 disorder specifically associated with stress",
        "ICD-11 requires qualifying traumatic exposure and all core PTSD features, together with persistent disturbances in affect regulation, negative self-concept and interpersonal relationships. These symptoms cause significant functional impairment; prolonged or repeated trauma is common but is not independently required.",
        {
          alternateName: ["CPTSD"],
          icd10Note:
            "No dedicated ICD-10-CM code for complex PTSD; the DSM-5-TR PTSD diagnosis is not identical.",
        },
      ),
    ],
    "acute-stress-disorder": [
      condition(
        "Acute stress disorder",
        [code("F43.0", "Acute stress reaction")],
        [code("QE84", "Acute stress reaction", true)],
        trauma,
        "After qualifying trauma exposure, at least nine symptoms across intrusion, negative mood, dissociation, avoidance and arousal occur for three days to one month. The disturbance causes significant distress or impairment, is not attributable to substances or medical conditions and is not better explained by brief psychotic disorder.",
        {
          icd11Note:
            "ICD-11 acute stress reaction is a related non-disorder category, not an equivalent of DSM acute stress disorder.",
        },
      ),
    ],
    "adjustment-disorders": [
      condition(
        "Adjustment disorder",
        [
          code("F43.20", "Adjustment disorder, unspecified"),
          code("F43.21", "Adjustment disorder with depressed mood"),
          code("F43.22", "Adjustment disorder with anxiety"),
          code("F43.23", "Adjustment disorder with mixed anxiety and depressed mood"),
          code("F43.24", "Adjustment disorder with disturbance of conduct"),
          code("F43.25", "Adjustment disorder with mixed disturbance of emotions and conduct"),
        ],
        [code("6B43", "Adjustment disorder")],
        trauma,
        "Emotional or behavioral symptoms develop within three months of an identifiable stressor, with disproportionate distress in context or significant functional impairment. They are not another disorder or its exacerbation, normal bereavement or prolonged grief disorder. Symptoms do not continue more than six months after the stressor or its consequences end.",
        {
          icd10Note: "Code depends on the presentation.",
          icd11Note: "ICD-11 uses different symptom and timing requirements.",
        },
      ),
    ],
  },
  neurodevelopmental: {
    adhd: [
      condition(
        "Attention-deficit/hyperactivity disorder",
        [
          code("F90.0", "Attention-deficit hyperactivity disorder, predominantly inattentive type"),
          code("F90.1", "Attention-deficit hyperactivity disorder, predominantly hyperactive type"),
          code("F90.2", "Attention-deficit hyperactivity disorder, combined type"),
        ],
        [code("6A05", "Attention deficit hyperactivity disorder")],
        neuro,
        "A persistent pattern of developmentally inappropriate inattention and/or hyperactivity-impulsivity meets age-adjusted symptom counts for at least six months. Several symptoms were present before age 12, occur in at least two settings and interfere with functioning; symptoms are not better explained by another mental disorder or occur exclusively during a psychotic disorder.",
        {
          alternateName: ["ADHD"],
          icd10Note: "Codes depend on the current presentation.",
          icd11Note: "Presentation-specific subcategories are available.",
        },
      ),
    ],
    "autism-spectrum-disorder": [
      condition(
        "Autism spectrum disorder",
        [code("F84.0", "Autistic disorder")],
        [code("6A02", "Autism spectrum disorder")],
        neuro,
        "Persistent differences across all three social communication/interaction domains and at least two restricted or repetitive behavior domains originate in the early developmental period, even if they become evident later. They cause clinically significant impairment and are not explained solely by intellectual disability or global developmental delay.",
        {
          alternateName: ["ASD"],
          icd11Note: "Subcategories distinguish intellectual development and functional language.",
        },
      ),
    ],
    "tic-disorders-and-tourette-syndrome": [
      condition(
        "Tourette syndrome",
        [code("F95.2", "Tourette's disorder")],
        [code("8A05.00", "Tourette syndrome")],
        neuro,
        "Multiple motor tics and at least one vocal tic occur at some point, not necessarily together, with more than one year since the first tic began. Onset is before age 18 and tics are not attributable to a substance or another medical condition.",
      ),
      condition(
        "Persistent motor or vocal tic disorder",
        [code("F95.1", "Chronic motor or vocal tic disorder")],
        [
          code("8A05.01", "Chronic motor tic disorder"),
          code("8A05.02", "Chronic phonic tic disorder"),
        ],
        neuro,
        "Motor or vocal tics, but not both, persist for more than one year since onset before age 18. Tourette criteria have never been met, and tics are not attributable to a substance or medical condition.",
      ),
      condition(
        "Provisional tic disorder",
        [code("F95.0", "Transient tic disorder")],
        [code("8A05.03", "Transient motor tics", true)],
        neuro,
        "Motor and/or vocal tics have been present for less than one year since first onset before age 18. They are not attributable to a substance or medical condition, and criteria for Tourette or persistent tic disorder have never been met.",
        {
          icd11Note:
            "Transient motor tics are a related, narrower category; there is no identical single ICD-11 diagnosis.",
        },
      ),
    ],
    "specific-learning-disorders": [
      condition(
        "Specific learning disorder",
        [
          code("F81.0", "Specific reading disorder"),
          code("F81.81", "Disorder of written expression"),
          code("F81.2", "Mathematics disorder"),
        ],
        [
          code("6A03.0", "Developmental learning disorder with impairment in reading"),
          code("6A03.1", "Developmental learning disorder with impairment in written expression"),
          code("6A03.2", "Developmental learning disorder with impairment in mathematics"),
        ],
        neuro,
        "Difficulty acquiring or using academic skills persists for at least six months despite targeted support, with skills substantially below age expectations and significant interference with functioning. The difficulties begin during school years even if apparent later, and are not better explained by intellectual disability, sensory or neurological conditions, inadequate instruction, language proficiency or psychosocial adversity.",
        { alternateName: ["SLD"], icd10Note: "Code each affected academic skill domain." },
      ),
    ],
    "communication-and-motor-disorders": [
      condition(
        "Language disorder",
        [code("F80.2", "Mixed receptive-expressive language disorder")],
        [code("6A01.2", "Developmental language disorder")],
        neuro + " / Communication Disorders",
        "Persistent difficulty acquiring and using language causes abilities below age expectations and functional limitations, with onset in early development. The difficulties are not attributable to sensory or motor impairment or another medical or neurological condition, and are not better explained by intellectual disability or global developmental delay.",
      ),
      condition(
        "Childhood-onset fluency disorder",
        [code("F80.81", "Childhood onset fluency disorder")],
        [code("6A01.1", "Developmental speech fluency disorder")],
        neuro + " / Communication Disorders",
        "Persistent disturbances of speech fluency and timing are inappropriate for age and language skills, begin early in development and cause anxiety about speaking or limitations in participation. They are not attributable to speech-motor, sensory, neurological or other medical conditions or better explained by another mental disorder.",
        { alternateName: ["Stuttering"] },
      ),
      condition(
        "Developmental coordination disorder",
        [code("F82", "Specific developmental disorder of motor function")],
        [code("6A04", "Developmental motor coordination disorder")],
        neuro + " / Motor Disorders",
        "Acquisition and execution of coordinated motor skills are substantially below age expectations despite opportunities to learn, beginning early in development and significantly interfering with daily living, school, work or play. Difficulties are not better explained by intellectual disability or visual impairment and are not attributable to a neurological movement condition.",
        { alternateName: ["DCD"] },
      ),
    ],
  },
  "mood-disorders": {
    "major-depressive-disorder": [
      condition(
        "Major depressive disorder",
        [
          code("F32.9", "Major depressive disorder, single episode, unspecified"),
          code("F33.9", "Major depressive disorder, recurrent, unspecified"),
        ],
        [
          code("6A70", "Single episode depressive disorder"),
          code("6A71", "Recurrent depressive disorder"),
        ],
        depression,
        "At least five qualifying symptoms occur during the same two-week period, including depressed mood (which may be irritable in youth) or loss of interest or pleasure, representing a change from prior functioning with significant distress or impairment. Symptoms are not attributable to a substance or medical condition, are not better explained by a psychotic disorder, and there is no history of mania or hypomania except when attributable to substances or medical conditions.",
        {
          alternateName: ["MDD"],
          icd10Note:
            "Episode count, severity, psychotic features and remission determine the specific code; unspecified-severity examples are shown.",
        },
      ),
    ],
    "persistent-depressive-disorder": [
      condition(
        "Persistent depressive disorder",
        [code("F34.1", "Dysthymic disorder")],
        [code("6A72", "Dysthymic disorder")],
        depression,
        "Depressed mood occurs most of the day, more days than not, for at least two years (one year in children/adolescents, where mood may be irritable), with at least two associated symptoms and no symptom-free interval longer than two months. Symptoms cause significant distress or impairment, are not better explained by psychotic disorders, substances or medical conditions, and there is no history of mania, hypomania or cyclothymic disorder.",
        {
          alternateName: ["PDD", "Dysthymia"],
          icd11Note:
            "ICD-11 dysthymic disorder is narrower than DSM persistent depressive disorder.",
        },
      ),
    ],
    "bipolar-i-disorder": [
      condition(
        "Bipolar I disorder",
        [code("F31.9", "Bipolar disorder, unspecified")],
        [code("6A60", "Bipolar type I disorder")],
        bipolar,
        "At least one manic episode meets the required mood, increased activity/energy and associated symptom threshold for at least one week, or any duration if hospitalization is necessary, with marked impairment, hospitalization or psychotic features. Episodes are not attributable to a substance or medical condition and are not better explained by a psychotic disorder; a major depressive episode is not required.",
        {
          icd10Note:
            "The displayed code applies when the current or most recent episode is unspecified; specific codes depend on episode, severity, psychosis and remission.",
        },
      ),
    ],
    "bipolar-ii-disorder": [
      condition(
        "Bipolar II disorder",
        [code("F31.81", "Bipolar II disorder")],
        [code("6A61", "Bipolar type II disorder")],
        bipolar,
        "At least one hypomanic episode (four consecutive days or longer) and one major depressive episode (two weeks or longer) are required, with no manic episode. Hypomania involves observable change without marked impairment, hospitalization or psychosis; depression or mood alternation causes significant distress or impairment, and episodes are not better explained by substances, medical conditions or psychotic disorders.",
      ),
    ],
    "cyclothymic-disorder": [
      condition(
        "Cyclothymic disorder",
        [code("F34.0", "Cyclothymic disorder")],
        [code("6A62", "Cyclothymic disorder")],
        bipolar,
        "Numerous periods of subthreshold hypomanic and depressive symptoms persist for at least two years (one year in youth), present at least half the time without symptom-free intervals exceeding two months. Full manic, hypomanic or major depressive episodes have never been met; the disturbance causes significant distress or impairment and is not better explained by a psychotic disorder, substance or medical condition.",
      ),
    ],
    "premenstrual-dysphoric-disorder": [
      condition(
        "Premenstrual dysphoric disorder",
        [code("F32.81", "Premenstrual dysphoric disorder")],
        [code("GA34.41", "Premenstrual dysphoric disorder")],
        depression,
        "At least five symptoms, including a core affective symptom, occur in the final premenstrual week in most cycles over the previous year, improve shortly after menstruation begins and are minimal or absent afterward; prospective daily ratings over at least two symptomatic cycles confirm the pattern. Symptoms cause significant distress or interference, are not merely an exacerbation of another disorder and are not attributable to substances or medical conditions.",
        {
          alternateName: ["PMDD"],
          icd11Note:
            "Classified under diseases of the genitourinary system and cross-listed with depressive disorders.",
        },
      ),
    ],
  },
  "psychotic-disorders": {
    schizophrenia: [
      condition(
        "Schizophrenia",
        [code("F20.9", "Schizophrenia, unspecified")],
        [code("6A20", "Schizophrenia")],
        psychotic,
        "At least two qualifying symptoms (one must be delusions, hallucinations or disorganized speech) occur during an active phase of at least one month, or less if successfully treated, within at least six months of continuous disturbance with functional decline. Mood and other psychotic disorders, substances and medical conditions are excluded as better explanations; additional criteria apply when autism or a childhood communication disorder is present.",
        { icd11Note: "ICD-11 requires a shorter minimum symptom duration, generally one month." },
      ),
    ],
    "schizoaffective-disorder": [
      condition(
        "Schizoaffective disorder",
        [
          code("F25.0", "Schizoaffective disorder, bipolar type"),
          code("F25.1", "Schizoaffective disorder, depressive type"),
        ],
        [code("6A21", "Schizoaffective disorder")],
        psychotic,
        "An uninterrupted illness includes a major mood episode concurrent with the schizophrenia active-symptom criteria and at least two weeks of delusions or hallucinations without a major mood episode. Major mood episodes occupy most of the total illness course, and the disturbance is not attributable to a substance or medical condition.",
        {
          icd11Note:
            "ICD-11 uses different temporal relationships between mood and psychotic symptoms.",
        },
      ),
    ],
    "schizophreniform-disorder": [
      condition(
        "Schizophreniform disorder",
        [code("F20.81", "Schizophreniform disorder")],
        [],
        psychotic,
        "The schizophrenia active-symptom threshold is met for an illness lasting at least one month but less than six months. Functional decline is not required; schizoaffective, depressive or bipolar disorders with psychotic features, substances and medical conditions must be excluded.",
        {
          icd11Note:
            "No separate ICD-11 equivalent; schizophrenia (6A20) may apply when ICD-11 criteria are met.",
        },
      ),
    ],
    "brief-psychotic-disorder": [
      condition(
        "Brief psychotic disorder",
        [code("F23", "Brief psychotic disorder")],
        [code("6A23", "Acute and transient psychotic disorder", true)],
        psychotic,
        "At least one qualifying psychotic symptom (including delusions, hallucinations or disorganized speech) lasts at least one day but less than one month, followed by a full return to prior functioning. Symptoms are not culturally sanctioned or better explained by a mood or other psychotic disorder, substance or medical condition.",
        {
          icd11Note:
            "Acute and transient psychotic disorder is related but has different onset, symptom and duration requirements.",
        },
      ),
    ],
    "delusional-disorder": [
      condition(
        "Delusional disorder",
        [code("F22", "Delusional disorders")],
        [code("6A24", "Delusional disorder")],
        psychotic,
        "One or more delusions persist at least one month, without ever meeting the active-symptom criteria for schizophrenia; functioning is not markedly impaired apart from the impact of the delusion. Mood episodes, if present, are brief relative to the delusional periods, and substance, medical or other mental disorders do not better explain the symptoms.",
        { icd11Note: "ICD-11 typically requires delusions lasting at least three months." },
      ),
    ],
    "substance-medication-induced-psychotic-disorder": [
      condition(
        "Substance/medication-induced psychotic disorder",
        [
          code(
            "F19.950",
            "Other psychoactive substance use, unspecified with psychoactive substance-induced psychotic disorder with delusions",
            true,
          ),
          code(
            "F19.951",
            "Other psychoactive substance use, unspecified with psychoactive substance-induced psychotic disorder with hallucinations",
            true,
          ),
          code(
            "F19.959",
            "Other psychoactive substance use, unspecified with psychoactive substance-induced psychotic disorder, unspecified",
            true,
          ),
        ],
        [code("6C40.6", "Alcohol-induced psychotic disorder", true)],
        psychotic,
        "Delusions and/or hallucinations develop during or soon after intoxication, withdrawal or medication exposure capable of producing the symptoms. Symptoms cause significant distress or impairment, do not occur exclusively during delirium and are not better explained by an independent psychotic disorder.",
        {
          icd10Note:
            "Examples only; the code depends on the causal substance, associated use disorder and presentation.",
          icd11Note:
            "Alcohol-induced psychotic disorder is one substance-specific example, not a universal code.",
        },
      ),
    ],
  },
};

export function getClinicalClassification(hub: string, slug: string): ClinicalClassification {
  const conditions = clinicalClassifications[hub]?.[slug];
  return conditions
    ? { isDiagnosableCondition: true, conditions }
    : { isDiagnosableCondition: false };
}

export function buildMedicalConditions(
  classification: ClinicalClassification,
  url: string,
  description: string,
) {
  if (!classification.isDiagnosableCondition) return [];
  return classification.conditions.map((entry, index) => {
    const codes = [
      ...entry.icd10Code
        .filter((item) => !item.related)
        .map((item) => ({
          "@type": "MedicalCode",
          codeValue: item.code,
          codingSystem: "ICD-10-CM",
        })),
      ...entry.icd11Code
        .filter((item) => !item.related)
        .map((item) => ({ "@type": "MedicalCode", codeValue: item.code, codingSystem: "ICD-11" })),
    ];
    return {
      "@type": "MedicalCondition",
      "@id": url + "#clinical-condition-" + (index + 1),
      name: entry.name,
      ...(entry.alternateName?.length ? { alternateName: entry.alternateName } : {}),
      description: classification.conditions.length === 1 ? description : entry.generalThreshold,
      ...(codes.length ? { code: codes } : {}),
      associatedAnatomy: { "@type": "AnatomicalSystem", name: "Central nervous system" },
      url,
    };
  });
}
