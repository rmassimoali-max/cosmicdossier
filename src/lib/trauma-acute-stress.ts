import type { TraumaGuide } from "./trauma-guide-types";
import { traumaReferences, traumaRelated } from "./trauma-guide-types";

export const acuteStressGuide: TraumaGuide = {
  description:
    "Understand acute stress disorder, early reactions to trauma, diagnostic timing, and evidence-based early intervention.",
  sections: [
    {
      heading: "What is acute stress disorder?",
      paragraphs: [
        "Acute stress disorder (ASD) is a DSM-5-TR diagnosis describing a clinically significant pattern of symptoms during the first month following qualifying traumatic exposure. It is distinct from the ordinary use of the word stress. Someone can feel overwhelmed by deadlines, financial uncertainty, or relationship conflict without meeting the exposure or symptom requirements for ASD.",
        "In the immediate aftermath of danger, people may experience trembling, disrupted sleep, intrusive recollections, emotional numbness, confusion, or heightened vigilance. These reactions can be intense without necessarily indicating a psychiatric disorder. Their presence does not predict an inevitable course toward PTSD. Many people recover substantially as safety returns and practical and interpersonal support becomes available.",
        "ASD requires exposure to actual or threatened death, serious injury, or sexual violence through the qualifying routes described in DSM-5-TR. These include direct exposure, witnessing an event in person, learning of qualifying trauma involving a close person, and repeated or extreme exposure to aversive details under specified circumstances. Ordinary media exposure does not generally qualify unless work-related. A clinician assesses the details rather than assuming that every frightening experience meets the criterion.",
      ],
    },
    {
      heading: "The diagnostic window: three days to one month",
      paragraphs: [
        "DSM-5-TR requires symptoms to last from three days to one month after traumatic exposure. Symptoms may begin immediately, but the minimum duration distinguishes ASD from very brief reactions. Distress during the first hours or days can still warrant urgent support; the diagnostic clock is not a reason to delay care.",
        "When symptoms continue beyond one month, clinicians may assess for PTSD or another condition. ASD does not automatically become PTSD on day 31. PTSD has its own symptom-cluster requirements, and some people with persistent distress will meet criteria for other conditions instead.",
        "The distinction also matters across classification systems. ICD-11 describes acute stress reaction as a possible transient response to exceptional stress and classifies it outside the mental disorders chapter. It is not simply another name for DSM-5-TR acute stress disorder. Clinical documentation should identify which classification framework is being used.",
      ],
    },
    {
      heading: "Five symptom domains and the diagnostic threshold",
      paragraphs: [
        "DSM-5-TR requires nine or more of fourteen specified symptoms drawn from five domains. Unlike PTSD, ASD does not require a particular minimum number within each domain. The overall pattern must cause clinically significant distress or impairment, and alternative explanations must be considered.",
        "Intrusion symptoms include involuntary distressing memories, trauma-related dreams, dissociative reactions such as flashbacks, and intense or prolonged psychological distress or marked physiological reactions to reminders. Intrusions may interrupt ordinary tasks even when the person is not deliberately thinking about the event.",
        "Negative mood is represented by a persistent inability to experience positive emotions. A person may understand intellectually that they are safe or surrounded by supportive people while finding it difficult to feel relief, happiness, or affection. This is not evidence of ingratitude or a permanent change in personality.",
        "Dissociative symptoms include an altered sense of reality involving oneself or one's surroundings and difficulty remembering an important aspect of the traumatic event. Dissociation is not mandatory for ASD. Memory difficulties can also arise from injury, intoxication, medication, or other causes, which must be considered before attributing them to psychological processes.",
        "Avoidance includes efforts to avoid distressing memories, thoughts, or feelings about the event and efforts to avoid external reminders. A temporary preference not to discuss an experience may be understandable. Clinical assessment considers the broader pattern, its consequences, and whether the avoided situation is actually dangerous.",
        "Arousal symptoms include sleep disturbance, irritability or angry outbursts, hypervigilance, concentration difficulties, and exaggerated startle. These symptoms may reflect heightened readiness to respond to possible danger. They are not specific to ASD and must be interpreted alongside exposure, timing, and other symptoms.",
      ],
    },
    {
      heading: "Why the immediate aftermath can feel disorienting",
      paragraphs: [
        "During danger, interacting neural and hormonal systems help mobilize attention, energy, and protective behavior. The sympathetic nervous system and stress hormone systems contribute to these responses, while memory and regulatory networks help interpret context. These processes vary considerably between individuals and situations.",
        "After danger has passed, reminders may continue to evoke bodily activation. A person may startle at an unexpected noise, repeatedly check whether a door is locked, or have trouble concentrating on an ordinary conversation. Others experience emotional distance or a sense that events are unfolding in slow motion. These reactions are not reliable indicators of a specific diagnosis by themselves.",
        "Sleep loss, pain, disrupted routines, uncertainty, and practical consequences of the event can compound distress. Someone recovering from an accident may be managing medical appointments and transportation problems as well as intrusive memories. Effective early support therefore addresses the person's circumstances, not only their symptoms.",
      ],
    },
    {
      heading: "Differential diagnosis and medical considerations",
      paragraphs: [
        "PTSD shares intrusion, avoidance, mood, and arousal features with ASD but requires symptoms lasting more than one month under DSM-5-TR. ASD uses a different symptom-count structure. A person does not need to have had ASD in order to develop PTSD later.",
        "Adjustment disorders can follow identifiable stressors that do not meet the trauma exposure requirement. They may also be considered after qualifying trauma when the symptom pattern is better explained by adjustment disorder than by another condition. The distinction depends on the full clinical presentation, not simply how upsetting the event was.",
        "Panic attacks may occur during or after trauma. Panic disorder, however, involves recurrent unexpected attacks and persistent concern or behavioral change related to recurrence. Dissociation can also occur in panic and other conditions. Neither an isolated panic attack nor a brief experience of unreality establishes ASD.",
        "Head injury, medication effects, intoxication, withdrawal, and other medical or neurological conditions can produce confusion, sleep disturbance, memory problems, or altered awareness. New severe confusion, loss of consciousness, or concerning symptoms following physical injury require medical evaluation. ASD symptoms must not be attributable to a substance or medical condition and must not be better explained by brief psychotic disorder.",
      ],
    },
    {
      heading: "Early support and evidence-based intervention",
      paragraphs: [
        "Early care begins with immediate safety, medical needs, practical assistance, and access to supportive people. Psychological first aid emphasizes humane, practical support rather than requiring a detailed account of the traumatic event. It is a support framework, not a guaranteed method of preventing PTSD.",
        "People with mild or improving symptoms may benefit from active monitoring, information about common reactions, and planned follow-up. NICE recommends considering active monitoring for subthreshold PTSD symptoms within the first month. Monitoring should not mean abandoning someone to manage severe distress alone.",
        "For adults with acute stress disorder or clinically important PTSD symptoms within the first month, NICE recommends individual trauma-focused cognitive behavioral therapy. The VA/DoD guideline also supports trauma-focused CBT for people diagnosed with ASD to reduce the risk of PTSD. Treatment may address distressing memories, avoidance, and trauma-related interpretations in a structured, collaborative manner.",
        "Routine single-session psychological debriefing that requires people to recount and emotionally process the event is not recommended for preventing PTSD. This differs from voluntarily discussing an experience with a trusted person or receiving individualized evidence-based therapy. Support should respect choice, readiness, and cultural context.",
        "There is insufficient evidence to recommend routine medication as a preventive treatment for PTSD after trauma. A qualified prescriber may address particular symptoms or co-occurring conditions when clinically appropriate. Medication decisions require individual evaluation rather than a standard prescription for everyone exposed to trauma.",
      ],
    },
    {
      heading: "Recovery, follow-up, and when to seek help",
      paragraphs: [
        "Recovery is not necessarily steady. A difficult night, an unexpected reminder, or a stressful appointment can temporarily increase symptoms without meaning that recovery has failed. Useful indicators include the ability to rest, attend to daily needs, reconnect with supportive people, and participate in ordinary activities with increasing flexibility.",
        "Seek professional support when symptoms are severe, interfere with functioning, or are not improving. A clinician can assess current safety, symptom duration, medical factors, and available resources. Follow-up is particularly important when danger continues or practical circumstances remain unstable.",
        "There is no need to wait three days or one month to ask for assistance. Immediate danger, serious injury, or inability to remain safe warrants urgent help. Cosmic Dossier's assessments are educational and cannot determine whether someone meets ASD or PTSD criteria.",
      ],
    },
    {
      heading: "Practical support in the first weeks",
      paragraphs: [
        "Support in the early aftermath can be concrete rather than focused on recounting the event. Assistance with transportation, medical appointments, temporary housing, childcare, or contacting trusted people may reduce additional demands. A person can choose how much to disclose and to whom. Repeated requests to describe what happened are not necessary for offering compassionate assistance.",
        "Follow-up can help identify changes in sleep, concentration, avoidance, and daily functioning. A clinician may recommend active monitoring when symptoms are improving, or targeted intervention when distress is substantial. New symptoms or worsening functioning deserve attention even if the initial assessment did not establish acute stress disorder. The aim is to respond to clinical needs rather than predict a person's entire recovery from their earliest reactions.",
      ],
    },
  ],
  comparisons: [
    {
      heading: "Everyday adaptation versus clinical threshold",
      columns: ["Domain", "Possible early adaptation", "Clinical assessment considerations"],
      rows: [
        [
          "Intrusion",
          "Occasional upsetting recollections",
          "Repeated intrusive symptoms and broader symptom burden",
        ],
        [
          "Mood",
          "Temporary emotional shock",
          "Persistent inability to experience positive emotions",
        ],
        [
          "Arousal",
          "Brief vigilance or sleep disruption",
          "Persistent arousal symptoms affecting functioning",
        ],
        [
          "Avoidance",
          "Choosing when to discuss the event",
          "Avoidance that restricts daily activities",
        ],
        [
          "Overall pattern",
          "Distress that gradually settles",
          "Qualifying exposure, nine or more symptoms, three days to one month, and significant distress or impairment",
        ],
      ],
    },
    {
      heading: "Understanding the diagnostic timeline",
      columns: ["Presentation", "Timing or defining feature", "Clinical distinction"],
      rows: [
        [
          "Immediate stress reaction",
          "Hours or early days after danger",
          "May warrant support without meeting ASD duration requirements",
        ],
        [
          "Acute stress disorder",
          "Three days to one month",
          "DSM-5-TR exposure and symptom-count requirements",
        ],
        ["PTSD", "More than one month", "Separate symptom-cluster requirements"],
        [
          "Adjustment disorders",
          "Response to an identifiable stressor",
          "Different exposure and diagnostic requirements",
        ],
      ],
    },
  ],
  faq: [
    {
      question: "Does acute stress disorder always become PTSD?",
      answer: "No. Many people recover, and PTSD can also develop without a prior ASD diagnosis.",
    },
    {
      question: "Can ASD be diagnosed immediately after trauma?",
      answer:
        "DSM-5-TR requires symptoms lasting at least three days. Support and medical care can begin immediately.",
    },
    {
      question: "Is dissociation required for ASD?",
      answer:
        "No. Nine or more specified symptoms across the five domains are required, but no individual domain is mandatory.",
    },
    {
      question: "Should everyone talk through the event immediately?",
      answer:
        "No. Voluntary support is appropriate, but routine compulsory psychological debriefing is not recommended for PTSD prevention.",
    },
    {
      question: "What treatment is recommended for ASD?",
      answer:
        "Individual trauma-focused CBT is supported by major guidelines. Treatment and follow-up should reflect individual needs and safety.",
    },
  ],
  references: [
    traumaReferences.va,
    traumaReferences.nice,
    traumaReferences.who,
    {
      label: "VA National Center for PTSD: Acute Stress Disorder",
      href: "https://www.ptsd.va.gov/professional/treat/essentials/acute_stress_disorder.asp",
    },
  ],
  related: [
    ...traumaRelated["acute-stress-disorder"],
    { label: "Adjustment Disorders", href: "/trauma/adjustment-disorders" },
    { label: "Dissociation", href: "/trauma/dissociation-and-dissociative-responses" },
  ],
};
