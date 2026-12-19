import type { TraumaGuide } from "./trauma-guide-types";
import { traumaReferences, traumaRelated } from "./trauma-guide-types";

export const didGuide: TraumaGuide = {
  description:
    "Understand dissociative identity disorder, DSM-5-TR and ICD-11 criteria, partial DID, structural dissociation theory, differential diagnosis and phased treatment.",
  sections: [
    {
      heading: "What is dissociative identity disorder?",
      paragraphs: [
        "Dissociative identity disorder (DID) involves disruptions in the continuity of identity, memory and the sense of directing one's own actions. The term identity state (sometimes called an alter or part) describes a distinct pattern of experience and agency within one person. Changes may be subtle: a person might struggle to account for conversations, find unfamiliar work they completed, or experience thoughts and actions as not fully their own.",
        "DID is commonly understood in a developmental trauma framework: when overwhelming experiences occur while capacities for integrating memory and selfhood are developing, dissociation may help a child function amid distress. Severe, repeated childhood adversity is frequently reported in clinical samples. This is an explanatory framework, not a universal proof of cause; an individual diagnosis does not establish that a particular event occurred, and trauma history is not itself a DID criterion.",
        "Popular portrayals involving dramatic switches or dangerous alternate personalities are misleading. DID does not imply violence, deception or extraordinary abilities. People can have meaningful relationships, work and recover functioning with appropriate support. Respect a person's preferred language for their experiences without assuming a diagnosis.",
      ],
    },
    {
      heading: "DSM-5-TR and ICD-11: diagnostic context",
      paragraphs: [
        "DSM-5-TR places DID in the dissociative disorders chapter, separate from trauma- and stressor-related disorders. The core features are two or more distinct identity states with substantial discontinuity in self-experience and agency, and recurrent gaps in recall of everyday activities, significant personal information or traumatic events beyond typical forgetting. Changes in emotion, perception, behavior or memory may be reported by the person or observed.",
        "The symptoms must cause meaningful distress or impairment, and cannot arise solely from substances, a medical condition or a culturally accepted religious practice. In children, imaginary companions or ordinary fantasy play do not establish DID. There is no required number of named alters, dramatic switch or minimum duration in the DSM criteria.",
        "ICD-11 DID (6B64) similarly requires identity discontinuity, but emphasizes recurrent executive control of consciousness and functioning by at least two distinct states. Amnesia is common in ICD-11 DID and can be substantial; unlike DSM-5-TR it is not an independent mandatory feature in the ICD-11 definition.",
        "ICD-11 partial dissociative identity disorder (6B65) describes a different pattern in which one state generally manages daily life while other states intrude on experience or action. Limited, occasional episodes of executive control can occur, but recurrent takeover by the other states is not characteristic. Partial DID is not a standalone DSM-5-TR diagnosis or simply a numerical severity level of DID. Both ICD-11 diagnoses require clinical significance and exclusion of better explanations.",
      ],
    },
    {
      heading: "Structural dissociation theory: ANP and EP",
      paragraphs: [
        "The theory of structural dissociation, developed by Onno van der Hart, Ellert Nijenhuis and Kathy Steele, proposes that trauma can disrupt integration of systems supporting everyday life and defensive responses. An Apparently Normal Part (ANP) is theorized to focus on daily responsibilities while tending to avoid traumatic material; an Emotional Part (EP) is theorized to be more organized around trauma-related defense and affect. These labels do not imply that one state is normal or another is defective.",
        "Primary structural dissociation proposes one ANP and one EP, often illustrated in the theory using PTSD. Secondary structural dissociation proposes one ANP and multiple EPs, used to conceptualize some more complex trauma-related presentations. Tertiary structural dissociation proposes multiple ANPs as well as multiple EPs and is associated with DID in the authors' model.",
        "These levels are theoretical formulations, not DSM-5-TR or ICD-11 categories, a validated severity scale, or a way to count identities. They do not establish a necessary progression from PTSD through CPTSD to DID. Many clinicians use other formulations, and evidence for specific theoretical mechanisms remains debated. No part label or memory gap can establish the existence of a hidden trauma.",
      ],
    },
    {
      heading: "How clinicians differentiate overlapping experiences",
      paragraphs: [
        "Assessment considers the person's developmental and medical history, patterns of recall, identity and agency across time, trauma-specific symptoms, mental state and substances or medications. A clinician may use a structured dissociation interview where appropriate. A screening questionnaire may guide further inquiry but cannot diagnose DID.",
        "Identity uncertainty, internal dialogue, unusual perceptual experiences and temporary detachment can occur in many conditions. Voices can occur in dissociative and psychotic disorders; their location or content alone is not reliable for distinguishing them. DID, other mental disorders and medical conditions can coexist. Careful, non-leading assessment avoids pressure to name states or recover presumed memories.",
      ],
    },
    {
      heading: "Phase-oriented treatment and recovery",
      paragraphs: [
        "The International Society for the Study of Trauma and Dissociation (ISSTD) adult guidelines describe a flexible three-phase approach to psychotherapy for DID. It is a specialist consensus-informed model supported mainly by clinical and observational studies; controlled comparative evidence remains limited. Treatment should be individualized, consent-based and delivered by clinicians familiar with complex dissociation.",
        "Phase 1 — safety and stabilization: establish a reliable therapeutic relationship, address immediate risk, support daily functioning, strengthen emotion regulation and develop communication and cooperation across states. Practical safety and medical needs matter as much as psychotherapy.",
        "Phase 2 — trauma processing: when appropriate and tolerable, collaboratively work with traumatic memories and their emotional impact at a pace that maintains safety and continuity. This does not mean searching for hidden memories or attempting intensive trauma work alone; returning to stabilization as needed is part of the approach.",
        "Phase 3 — integration and rehabilitation: build continuity of memory, greater cooperation and agency, and support relationships, work and life goals. Integration refers broadly to improved coordination and functioning; some people pursue fusion of identity states while others aim for stable cooperative functioning. Treatment goals are discussed collaboratively, not imposed. Medication may address co-occurring symptoms but there is no established medication that specifically resolves DID.",
      ],
    },
  ],
  comparisons: [
    {
      heading: "Differential diagnosis: DID, trauma, personality and everyday parts",
      columns: ["Presentation", "Core clinical focus", "Important distinction"],
      rows: [
        [
          "DID",
          "Disrupted identity and agency with dissociative discontinuities; recurrent amnesia is required by DSM-5-TR.",
          "Distinct states may take executive control; memory and agency changes are assessed over time.",
        ],
        [
          "Complex PTSD (CPTSD)",
          "ICD-11 PTSD symptoms plus persistent regulation, self-concept and relationship difficulties.",
          "Dissociation can accompany CPTSD, but multiple identity states and recurrent amnesia are not required.",
        ],
        [
          "Borderline personality disorder (BPD)",
          "Pervasive instability in relationships, self-image, affect and impulse regulation.",
          "Identity disturbance and stress-related dissociation can overlap with DID; state-dependent discontinuities and memory gaps require separate assessment.",
        ],
        [
          "Schizotypal / psychotic spectrum",
          "Schizotypal interpersonal and cognitive-perceptual differences, or psychotic symptoms such as delusions, hallucinations or disorganization.",
          "Perceptual experiences and voices overlap; clinicians evaluate identity continuity, recall, beliefs, insight and course rather than a single symptom.",
        ],
        [
          "IFS / everyday ego states",
          "Ordinary shifts in roles, feelings and motivations; IFS uses parts language as a therapeutic formulation.",
          "These experiences do not inherently entail dissociative barriers, pathological amnesia or identity discontinuity. Parts language alone does not imply DID.",
        ],
      ],
    },
    {
      heading: "Structural dissociation: proposed levels",
      columns: ["Theoretical level", "Proposed organization", "Clinical illustration in the model"],
      rows: [
        ["Primary", "One ANP and one EP", "Some PTSD presentations"],
        ["Secondary", "One ANP and multiple EPs", "Some complex trauma presentations"],
        ["Tertiary", "Multiple ANPs and multiple EPs", "DID in the theory"],
      ],
    },
  ],
  faq: [
    {
      question: "Does having different sides of myself mean I have DID?",
      answer:
        "No. Ordinary changes in mood, role and perspective and therapeutic parts language do not establish identity discontinuity or dissociative amnesia.",
    },
    {
      question: "Does DID always require a known trauma history?",
      answer:
        "No. Trauma is a frequent association and developmental explanation, but diagnostic requirements concern the person's symptoms, functioning and exclusions. A specific trauma must never be inferred from symptoms alone.",
    },
    {
      question: "Is partial DID the same as DID?",
      answer:
        "ICD-11 distinguishes partial DID from DID based in part on the pattern of executive control and intrusions. DSM-5-TR does not have a standalone partial DID category.",
    },
    {
      question: "Can someone with DID recover?",
      answer:
        "People can improve stability, continuity, functioning and quality of life with appropriate specialist care. Outcomes and goals vary, and there is no universal timetable.",
    },
  ],
  references: [
    traumaReferences.who,
    {
      label: "Merck Manual Professional: Dissociative identity disorder (DSM-5-TR overview)",
      href: "https://www.merckmanuals.com/professional/psychiatric-disorders/dissociative-disorders/dissociative-identity-disorder",
    },
    {
      label: "ISSTD: Guidelines for treating dissociative identity disorder in adults (2011)",
      href: "https://www.isst-d.org/publications-resources/resources-for-professionals/adult-treatment-guidelines/",
    },
    {
      label:
        "Steele, van der Hart & Nijenhuis (2005): Phase-oriented treatment of structural dissociation",
      href: "https://doi.org/10.1300/J229v06n03_02",
    },
  ],
  related: traumaRelated["dissociative-identity-disorder"],
};
