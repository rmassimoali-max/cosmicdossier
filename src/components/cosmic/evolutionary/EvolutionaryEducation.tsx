// Public educational material only. Keep the item bank and scoring keys server-side.
export const evolutionaryFaq = [
  {
    question: "What does the Evolutionary Personality & Clinical Distress Inventory measure?",
    answer:
      "It explores 15 personality styles, four recent distress domains and three theoretical evolutionary polarities using 120 original self-report statements. It also includes response-quality checks. The results describe endorsed tendencies, not clinical diagnoses.",
  },
  {
    question: "How are personality styles different from personality disorders?",
    answer:
      "A style is a dimensional pattern of preferences, motives and coping responses that may vary in intensity. A personality disorder requires a professional assessment of enduring patterns, functioning, impairment and alternative explanations. A high style score does not establish a disorder.",
  },
  {
    question: "How are scores calculated?",
    answer:
      "Responses use a five-point agreement scale. Keyed responses are summed within each personality or distress scale, then transformed using hypothetical reference parameters. The polarity summaries compare groups of style scores. These are descriptive comparisons, not validated population norms or diagnostic thresholds.",
  },
  {
    question: "Can this inventory diagnose anxiety, depression or trauma-related conditions?",
    answer:
      "No. The distress items are educational screening-style reflections on recent experiences. They cannot establish or rule out a condition, determine its cause, or replace a licensed clinician's evaluation.",
  },
  {
    question: "What is free, and what does the optional report include?",
    answer:
      "Completing the inventory and viewing the primary style and response-quality preview are free. The optional $4 detailed report includes the full personality and distress profile, polarity comparisons and interpretive reflections. Sign in to save your progress and access your report.",
  },
] as const;

const styles = [
  ["Aloof / Detached", "Preference for solitude, independence and limited emotional engagement."],
  [
    "Reticent / Apprehensive",
    "Sensitivity to possible rejection and hesitation around social risk.",
  ],
  ["Pessimistic / Brooding", "Anticipation of setbacks and sustained attention to disappointment."],
  [
    "Accommodating / Deferential",
    "Cooperation, reliance on approval and difficulty asserting needs.",
  ],
  ["Expressive / Approval-Seeking", "Emotional expression, recognition and social engagement."],
  [
    "Ebullient / High-Drive",
    "Enthusiasm, activity, initiative and a tendency toward a rapid pace.",
  ],
  ["Self-Assured / Status-Focused", "Self-advocacy, ambition and sensitivity to recognition."],
  [
    "Autonomous / Rule-Challenging",
    "Independence and willingness to question conventions or constraints.",
  ],
  ["Dominant / Combative", "Assertiveness, control and direct confrontation of conflict."],
  ["Conscientious / Order-Driven", "Planning, precision and preference for structured standards."],
  [
    "Oppositional / Resentful",
    "Sensitivity to demands and resistance when expectations feel unfair.",
  ],
  ["Self-Sacrificing", "Prioritizing others' needs, sometimes at a personal cost."],
  ["Unconventional / Perceptual", "Unusual interpretations, associations and perspectives."],
  ["Volatile / Dysregulated", "Rapid shifts in emotional and interpersonal responses."],
  ["Vigilant / Guarded", "Protective caution, distrust and attention to possible threats."],
] as const;

const distress = [
  ["Somatic & Generalized Anxiety", "Worry, tension and bodily experiences of anxiety."],
  ["Depressive & Anhedonic Distress", "Low mood and reduced interest or pleasure."],
  [
    "Post-Traumatic & Hyperarousal Stress",
    "Distressing reminders, vigilance and heightened arousal.",
  ],
  ["Impulsive & Compulsive Coping", "Difficulty regulating urges and repeated coping behaviors."],
] as const;

export function EvolutionaryEducation() {
  return (
    <div className="mt-8 space-y-6 text-sm leading-relaxed text-muted-foreground">
      <section className="panel space-y-4 p-6 sm:p-8">
        <h2 className="font-display text-2xl text-gold">What It Measures</h2>
        <p>
          The Evolutionary Personality &amp; Clinical Distress Inventory combines theoretical
          personality-style dimensions with reflections on recent emotional distress. Personality
          patterns describe relatively enduring ways of responding to needs, opportunities and
          challenges; distress responses describe experiences in a stated timeframe. Keeping these
          perspectives separate helps distinguish a habitual tendency from a difficult period in
          life.
        </p>
        <p>
          The evolutionary perspective is a conceptual lens for examining motivation, agency and
          interpersonal focus, not a claim that a questionnaire can establish the evolutionary
          origin of a trait. The inventory uses 75 personality-style items, 25 distress items and 20
          response-quality items. It is an original educational instrument, not a clinical screening
          test with established sensitivity or specificity.
        </p>
      </section>
      <section className="panel space-y-5 p-6 sm:p-8">
        <h2 className="font-display text-2xl text-gold">
          The Personality Styles &amp; Distress Domains
        </h2>
        <p>
          These 15 overlapping styles describe patterns of engagement, self-regulation and
          relationships. A person can endorse several at once; none is a diagnosis or a moral
          judgment.
        </p>
        <dl className="grid gap-4 sm:grid-cols-2">
          {styles.map(([label, meaning]) => (
            <div key={label} className="rounded-lg border border-border p-3">
              <dt className="font-medium text-foreground">{label}</dt>
              <dd className="mt-1">{meaning}</dd>
            </div>
          ))}
        </dl>
        <h3 className="font-display text-xl text-gold">Four recent distress domains</h3>
        <dl className="space-y-3">
          {distress.map(([label, meaning]) => (
            <div key={label}>
              <dt className="font-medium text-foreground">{label}</dt>
              <dd>{meaning}</dd>
            </div>
          ))}
        </dl>
        <p>
          The three theoretical evolutionary polarities compare pleasure versus pain orientation,
          active versus passive agency, and self versus other focus. Both ends can serve different
          purposes in different contexts; a polarity score is not a ranking of psychological health.
        </p>
      </section>
      <section className="panel space-y-4 p-6 sm:p-8">
        <h2 className="font-display text-2xl text-gold">Methodology &amp; Scoring</h2>
        <p>
          Five-point responses are directionally keyed and summed within each style or distress
          scale. Scores are transformed against hypothetical reference means and standard deviations
          to produce descriptive, T-like scores and bands. The highest style or tied styles appear
          in the free preview. The detailed report shows the separate scale and polarity profiles.
        </p>
        <p>
          Unlike a categorical label, dimensional scoring describes degrees of endorsement across
          multiple traits. Response-quality checks look for potentially inconsistent or unusual
          response patterns and possible impression management; they are not lie detectors or proof
          of accuracy. The reference parameters and interpretation bands have not been established
          through population norming or clinical validation.
        </p>
        <p>
          Compare the broader inventory with the{" "}
          <a href="/tests/dimensional-personality-style" className="text-primary underline">
            free Dimensional Personality Style assessment
          </a>{" "}
          for a separate five-domain perspective. Our{" "}
          <a href="/articles/clinical-personality-disorders" className="text-primary underline">
            clinical personality disorders library
          </a>{" "}
          explains why trait endorsements alone cannot establish personality pathology.
        </p>
        <p className="rounded-md border border-border bg-background/40 p-3 text-xs">
          Educational self-reflection only. This original inventory is not a validated clinical
          instrument, diagnosis, or substitute for individualized professional assessment. If
          distress persists or interferes with everyday functioning, consider a qualified mental
          health professional.
        </p>
      </section>
      <section className="panel space-y-4 p-6 sm:p-8">
        <h2 className="font-display text-2xl text-gold">Frequently Asked Questions</h2>
        {evolutionaryFaq.map(({ question, answer }) => (
          <details key={question} className="border-b border-border pb-3">
            <summary className="cursor-pointer font-medium text-foreground">{question}</summary>
            <p className="mt-2">{answer}</p>
          </details>
        ))}
      </section>
    </div>
  );
}
