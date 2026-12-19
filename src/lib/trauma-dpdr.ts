import type { TraumaGuide } from "./trauma-guide-types";
import { traumaReferences, traumaRelated } from "./trauma-guide-types";

export const dpdrGuide: TraumaGuide = {
  description:
    "Explore depersonalization and derealization disorder, intact reality testing, triggers, diagnostic thresholds, differential diagnosis, grounding and treatment evidence.",
  sections: [
    {
      heading: "Depersonalization and derealization in everyday language",
      paragraphs: [
        "Depersonalization is a feeling of detachment from your own experience. Your voice may sound unfamiliar, your hands may not feel like your hands, or actions may seem automatic, as if you were watching your life through glass. You may know what you feel intellectually yet struggle to experience the emotion as your own.",
        "Derealization is a feeling of detachment from your surroundings. A familiar room may seem dreamlike, foggy, unusually flat, distant or artificial; people may look familiar while feeling strangely unreal. The two experiences can occur independently or together.",
        "These are subjective dissociative experiences, not simply a preference for solitude or emotional numbness. Brief episodes are relatively common under stress or panic and do not necessarily establish a disorder. DPDR can be highly distressing even when others see nothing unusual.",
      ],
    },
    {
      heading: "What makes DPDR a disorder? Diagnostic threshold and reality testing",
      paragraphs: [
        "Depersonalization/derealization disorder is classified among dissociative disorders in DSM-5-TR and ICD-11 (6B66). It requires persistent or recurring depersonalization, derealization or both that cause significant distress or interfere with functioning. There is no fixed minimum episode duration in these definitions.",
        "Intact reality testing is the key distinction: the person recognizes the experience as a feeling of unreality rather than a literal transformation of their body or the external world. 'It feels as if this room is not real' is different from being convinced that the room has actually stopped existing. The sense of unreality can still feel intense and frightening.",
        "Insight can also be retained or fluctuate in some psychotic conditions, and DPDR symptoms may coexist with psychosis. Reality testing is therefore evaluated in context, not a single-question diagnosis. Effects of substances, medications or medical conditions, and other disorders that better explain the symptoms must be considered before diagnosing DPDR.",
      ],
    },
    {
      heading: "Triggers, overlaps and possible maintenance patterns",
      paragraphs: [
        "Episodes may occur after severe stress, panic attacks, developmental or later trauma, sensory overload, fatigue or disrupted sleep. Cannabis and some other psychoactive substances can precipitate experiences of detachment. A trigger is not proof of a particular disorder; some people have no clearly identifiable trigger or trauma history.",
        "For some people, the initial feeling becomes frightening, prompting repeated checking of their perceptions: 'Do I feel real yet?' Heightened attention, catastrophic interpretations, avoidance and anxiety may then sustain a cycle of distress. This is a cognitive-behavioral explanation, not a universal mechanism or evidence that someone is choosing the symptoms.",
        "Assessment may also need to consider seizures, migraine, medication effects, head injury, other neurological conditions and sleep-related problems. New, abrupt or atypical symptoms warrant medical evaluation, especially if accompanied by confusion, loss of consciousness, severe headache or neurological changes; seek urgent medical care for acute warning signs.",
      ],
    },
    {
      heading: "How clinicians distinguish DPDR from related experiences",
      paragraphs: [
        "Clinicians evaluate the timing, context, persistence and functional effects of symptoms, alongside reality testing, memory continuity and associated anxiety or trauma symptoms. Panic-related detachment may occur mainly during attacks; PTSD-related detachment may be embedded in a full trauma-specific syndrome. Either pattern can overlap with independent persistent DPDR.",
        "Schizoid personality disorder involves an enduring interpersonal and emotional pattern, not a necessary sense that one's body or surroundings are unreal. Schizotypal presentations involve longstanding cognitive-perceptual and interpersonal features; perceptual anomalies alone do not establish either diagnosis. Symptoms can coexist, and the comparison below is educational rather than a self-diagnostic checklist.",
      ],
    },
    {
      heading: "Grounding, psychotherapy and practical support",
      paragraphs: [
        "A clinician may first explain the experience, assess contributing conditions and develop a personalized plan. Cognitive behavioral approaches adapted for DPDR can address catastrophic interpretations, repeated checking, avoidance and anxiety. Initial studies are promising, but a fully established disorder-specific evidence base remains limited. A 2024 systematic review found relatively few high-quality treatment studies.",
        "Acceptance-based strategies may help a person acknowledge the sensation without repeatedly trying to prove that they or their surroundings are real. Gradually returning attention to valued, safe activities can reduce the struggle with symptoms. Acceptance is not resignation or a substitute for medical assessment. Evidence specifically for acceptance-based treatment of DPDR remains developing.",
        "Gentle grounding or somatic awareness may help some people reconnect to the immediate environment: notice the pressure of your feet on the floor, describe a neutral object nearby, or orient to familiar sounds. If internal body focus or a sensory exercise increases distress, stop or shift attention outward. These are optional coping supports, not a guaranteed treatment or a requirement to endure distress.",
        "Sleep, regular routines, and discussing substance use or medication effects with a qualified clinician may be relevant. Do not abruptly discontinue prescribed medicines based on this guide. Therapy should consider co-occurring panic, depression, PTSD and other conditions. There is currently no medication with clearly established efficacy specifically for DPDR; medications may be considered for other clinically indicated symptoms.",
      ],
    },
  ],
  comparisons: [
    {
      heading: "Differential comparison: detachment and altered experience",
      columns: ["Presentation", "Typical clinical focus", "Distinction from DPDR"],
      rows: [
        [
          "DPDR",
          "Persistent or recurring subjective detachment from self or surroundings; significant distress or impairment.",
          "Recognition that unreality is a feeling, with other causes excluded.",
        ],
        [
          "Panic disorder",
          "Recurrent unexpected panic attacks and persistent concern or behavioral change.",
          "DP/DR may occur during acute panic; persistent symptoms outside attacks require assessment.",
        ],
        [
          "Schizoid personality disorder",
          "Enduring interpersonal detachment and restricted emotional expression.",
          "Social distance is not necessarily an altered sense of self or surroundings.",
        ],
        [
          "Schizotypal / psychotic spectrum",
          "Unusual beliefs, perceptual experiences and interpersonal differences, or psychotic syndromes.",
          "Evaluate belief conviction, reality testing, broader symptoms and course rather than equating unusual perception with DPDR.",
        ],
        [
          "Trauma-related dissociation",
          "Detachment or disruptions in awareness, memory or self-experience associated with trauma.",
          "A PTSD dissociative specifier requires full PTSD; trauma exposure alone is insufficient, and DPDR can occur without known trauma.",
        ],
        [
          "DID",
          "Identity and agency discontinuities, often involving amnesia.",
          "DPDR alone does not require distinct identity states or recurrent amnesia.",
        ],
      ],
    },
  ],
  faq: [
    {
      question: "Is DPDR psychosis?",
      answer:
        "No. In DPDR the person retains reality testing during the experiences. Other disorders may coexist and insight varies, so new or unusual symptoms still deserve professional assessment.",
    },
    {
      question: "Can panic or cannabis cause depersonalization or derealization?",
      answer:
        "Yes, these experiences can occur with panic or substance effects. A separate diagnosis requires persistent or recurrent clinically significant symptoms not better explained by those effects or another condition.",
    },
    {
      question: "Does DPDR mean I have DID?",
      answer:
        "No. Detachment from self or surroundings alone is not evidence of separate identity states or dissociative amnesia.",
    },
    {
      question: "Can DPDR improve?",
      answer:
        "Yes, symptoms can improve with appropriate assessment, support and individualized treatment. Some people experience a recurrent or chronic course; no single technique guarantees recovery.",
    },
  ],
  references: [
    traumaReferences.who,
    {
      label: "Merck Manual Professional: Depersonalization/derealization disorder",
      href: "https://www.merckmanuals.com/professional/psychiatric-disorders/dissociative-disorders/depersonalization-derealization-disorder",
    },
    {
      label: "Wang and colleagues (2024): Systematic review of DPDR treatment",
      href: "https://pubmed.ncbi.nlm.nih.gov/37431255/",
    },
    {
      label:
        "CBT adapted for depersonalization-derealization disorder: feasibility randomized trial",
      href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12801544/",
    },
  ],
  related: traumaRelated["depersonalization-derealization-disorder"],
};
