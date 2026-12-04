import { useState } from "react";

const lenses = [
  {
    option: "Navigating a major life transition, purpose, or identity shift",
    name: "Erik Erikson (Psychosocial Stages)",
    slug: "erikson-stages-of-psychosocial-development",
    why: "Erikson's framework explores recurring developmental tensions around identity, purpose, and relationships across the lifespan.",
    question: "Which values or roles are you reconsidering during this transition?",
    assessment: "resilience",
    assessmentName: "Resilience",
  },
  {
    option: "Balancing closeness and independence without losing myself",
    name: "Margaret Mahler (Separation-Individuation)",
    slug: "mahler-separation-individuation-theory",
    why: "Mahler's historical framework offers a lens for reflecting on autonomy and emotional connection, without assuming that adult patterns reveal specific childhood experiences.",
    question: "What would staying connected while honoring your own needs look like?",
    assessment: "attachment-style",
    assessmentName: "Attachment Style",
  },
  {
    option: "How my self-awareness, values, and perspective-taking mature",
    name: "Jane Loevinger (Ego Development)",
    slug: "loevinger-stages-of-ego-development",
    why: "Loevinger's framework explores how people make meaning, consider different perspectives, and reflect on their values.",
    question: "When have you recently revised a belief after considering another perspective?",
    assessment: "big-five",
    assessmentName: "Big Five",
  },
  {
    option: "Why my view of myself or others swings between extremes under stress",
    name: "Otto Kernberg (Personality Organization)",
    slug: "kernberg-levels-of-personality-organization",
    why: "Kernberg's clinical framework offers concepts for exploring identity integration and defenses, without assigning you a level of personality organization.",
    question:
      "Can you recall a situation where both positive and negative qualities of someone were true at once?",
    assessment: "emotional-intelligence",
    assessmentName: "Emotional Intelligence",
  },
  {
    option: "What protective strategy (love, admiration, or safety) drives my relationships",
    name: "Elinor Greenberg (Personality Adaptations)",
    slug: "elinor-greenberg-personality-adaptations",
    why: "Greenberg's clinical framework invites reflection on protective interpersonal strategies and the needs they may serve, rather than labeling you with an adaptation.",
    question: "What need are you hoping to protect when a relationship feels uncertain?",
    assessment: "attachment-style",
    assessmentName: "Attachment Style",
  },
] as const;

const instincts = [
  {
    label: "Seek reassurance or closeness",
    reflection:
      "Your selected instinct offers a starting point for exploring how connection helps you respond to uncertainty.",
    question:
      "What reassurance would feel meaningful, and what could you do to support yourself while waiting for it?",
  },
  {
    label: "Withdraw and protect my space",
    reflection:
      "Your selected instinct invites reflection on how distance and boundaries help you manage stress.",
    question:
      "How can you distinguish restorative space from withdrawal that leaves your needs unresolved?",
  },
  {
    label: "Focus on achievement, status, or doing things right",
    reflection:
      "Your selected instinct invites exploration of how accomplishment, standards, and recognition relate to your sense of stability.",
    question:
      "What would feeling secure enough look like if you did not need to achieve or prove anything in that moment?",
  },
  {
    label: "Analyze what went wrong or blame myself",
    reflection:
      "Your selected instinct offers a chance to distinguish constructive reflection from harsh self-judgment.",
    question:
      "What alternative explanation could you consider that acknowledges your responsibility without assuming all the blame?",
  },
] as const;

export function FrameworkFinderWidget() {
  const [lensIndex, setLensIndex] = useState<number | null>(null);
  const [instinctIndex, setInstinctIndex] = useState<number | null>(null);
  const lens = lensIndex === null ? undefined : lenses[lensIndex];
  const instinct = instinctIndex === null ? undefined : instincts[instinctIndex];

  function reset() {
    setLensIndex(null);
    setInstinctIndex(null);
  }

  return (
    <section
      aria-labelledby="framework-finder-title"
      className="panel my-8 space-y-6 rounded-lg border border-primary/20 p-5 sm:p-7"
    >
      <header>
        <p className="tracking-cosmic text-xs text-primary/80">INTERACTIVE SELF-REFLECTION</p>
        <h3 id="framework-finder-title" className="mt-2 font-display text-2xl text-gold">
          Find Your Framework
        </h3>
        <p className="mt-2 text-sm text-muted-foreground">
          Choose a question and a stress response to discover a useful lens for further reading.
        </p>
      </header>
      <fieldset className="space-y-3">
        <legend className="font-medium text-gold">
          1. What are you trying to understand right now?
        </legend>
        <div className="grid gap-2">
          {lenses.map((item, index) => (
            <button
              key={item.slug}
              type="button"
              aria-pressed={lensIndex === index}
              onClick={() => {
                setLensIndex(index);
                setInstinctIndex(null);
              }}
              className={`rounded-lg border px-4 py-3 text-left text-sm transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary ${lensIndex === index ? "border-primary bg-primary/10 text-gold" : "border-primary/20 hover:border-primary/60"}`}
            >
              {item.option}
            </button>
          ))}
        </div>
      </fieldset>
      {lens && (
        <fieldset className="space-y-3">
          <legend className="font-medium text-gold">
            2. Under stress, what is your default instinct?
          </legend>
          <div className="flex flex-wrap gap-2">
            {instincts.map((item, index) => (
              <button
                key={item.label}
                type="button"
                aria-pressed={instinctIndex === index}
                onClick={() => setInstinctIndex(index)}
                className={`rounded-full border px-4 py-2 text-sm transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary ${instinctIndex === index ? "border-primary bg-primary/10 text-gold" : "border-primary/20 hover:border-primary/60"}`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </fieldset>
      )}
      <div aria-live="polite">
        {lens && instinct && (
          <div className="space-y-4 rounded-lg border border-primary/30 bg-primary/5 p-4 sm:p-5">
            <div>
              <p className="tracking-cosmic text-xs text-primary/80">
                RECOMMENDED FRAMEWORK & WHY IT FITS
              </p>
              <h4 className="mt-2 font-display text-xl text-gold">{lens.name}</h4>
              <p className="mt-2 text-sm leading-relaxed">
                {lens.why} {instinct.reflection}
              </p>
            </div>
            <div>
              <h5 className="font-medium text-gold">Two reflection questions</h5>
              <ol className="mt-2 list-decimal space-y-2 pl-5 text-sm">
                <li>{lens.question}</li>
                <li>{instinct.question}</li>
              </ol>
            </div>
            <div className="flex flex-col items-start gap-3">
              <a
                href={`/articles/${lens.slug}`}
                className="inline-flex rounded-lg border border-primary/50 bg-primary/10 px-4 py-3 text-sm font-medium text-gold hover:bg-primary/20"
              >
                Explore this framework →
              </a>
              <a href={`/tests/${lens.assessment}`} className="text-sm text-primary underline">
                Companion assessment: {lens.assessmentName}
              </a>
            </div>
          </div>
        )}
      </div>
      {lens && (
        <button
          type="button"
          onClick={reset}
          className="rounded-lg border border-primary/20 px-4 py-2 text-sm text-primary hover:border-primary/60"
        >
          Reset / Try Another Lens
        </button>
      )}
      <footer className="border-t border-primary/20 pt-3 text-xs text-muted-foreground">
        Educational self-reflection tool only—not a clinical assessment or diagnostic test.
      </footer>
    </section>
  );
}
