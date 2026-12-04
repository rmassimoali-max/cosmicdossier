import { useState } from "react";
import { THERAPY_ARTICLES } from "@/lib/therapyArticles";

const guides = [
  [
    "family-systems-therapy",
    "Explores recurring interaction patterns within relationships and families.",
    "Evidence varies by systemic model and population."
  ],
  [
    "internal-family-systems-ifs-therapy",
    "Explores protective inner parts and their emotional roles.",
    "Emerging evidence; not an established first-line PTSD protocol."
  ],
  [
    "emotionally-focused-therapy-eft",
    "Explores attachment needs and recurring couple conflict cycles.",
    "Research-supported couples approach; not a universal fit."
  ],
  [
    "interpersonal-therapy-ipt",
    "Examines interpersonal difficulties, role transitions, and grief.",
    "Established for depression; evidence depends on indication."
  ],
  [
    "gestalt-therapy",
    "Uses present-moment awareness and experiential exploration of emotions.",
    "Evidence varies; not a first-line PTSD or anxiety protocol."
  ],
  [
    "person-centered-therapy-rogerian",
    "Explores self-understanding through empathy and a supportive therapeutic relationship.",
    "Humanistic framework; evidence varies by presenting concern."
  ],
  [
    "existential-therapy",
    "Explores meaning, freedom, responsibility, and identity.",
    "Evidence varies by intervention and population."
  ],
  [
    "cognitive-behavioral-therapy-cbt",
    "Examines links between thoughts, behavior, and distress using structured exercises.",
    "Disorder-specific CBT is guideline-supported for many anxiety disorders."
  ],
  [
    "dialectical-behavior-therapy-dbt",
    "Develops skills for emotion regulation, distress tolerance, and relationships.",
    "Established evidence for specific populations, including borderline personality disorder."
  ],
  [
    "acceptance-and-commitment-therapy-act",
    "Explores psychological flexibility and values-guided action alongside difficult feelings.",
    "Research-supported across several concerns; evidence varies by condition."
  ],
  [
    "exposure-therapy",
    "Uses planned, supported contact with feared or avoided situations or reminders.",
    "Guideline-supported for specific anxiety disorders; prolonged exposure is an established PTSD protocol."
  ],
  [
    "psychodynamic-therapy",
    "Explores recurring emotional and relational patterns and underlying conflicts.",
    "Evidence varies by condition and specific psychodynamic model."
  ],
  [
    "jungian-therapy",
    "Explores identity, symbolism, and personal meaning.",
    "Exploratory framework with limited controlled evidence."
  ],
  [
    "emdr-therapy",
    "Uses a structured protocol to process distressing trauma memories.",
    "Guideline-supported first-line PTSD treatment."
  ],
  [
    "somatic-experiencing-therapy",
    "Explores bodily sensations and responses associated with stress.",
    "Emerging evidence; not an established first-line PTSD protocol."
  ],
  [
    "cognitive-processing-therapy",
    "Examines trauma-related beliefs and their effects on emotions and behavior.",
    "Guideline-supported first-line PTSD treatment."
  ],
  [
    "schema-therapy",
    "Explores longstanding schemas and coping patterns through cognitive and experiential work.",
    "Evidence supports some personality disorder applications; not a first-line PTSD protocol."
  ]
] as const;

const focuses = [
  "Trauma memories, intrusive reminders, or feeling stuck after overwhelming events",
  "Persistent worry, panic, phobias, or avoidance loops",
  "Longstanding relationship patterns, shame, or recurring emotional triggers",
  "Couple conflict, pursue-withdraw cycles, or communication breakdowns",
  "Identity, meaning, purpose, or feeling disconnected from yourself",
  "Body-based tension, overwhelm, or nervous system activation"
] as const;

const styles = [
  "Structured & skills-based (clear protocols, exercises, and practical tools)",
  "Exploratory & insight-oriented (root patterns, relationships, and personal meaning)",
  "Experiential & body- or emotion-focused (imagery, chairwork, or somatic awareness)"
] as const;

// Editorial reading groups: unfiltered, structured, exploratory, experiential.
const groups = [
  [
    [
      15,
      13,
      10
    ],
    [
      15,
      10,
      13
    ],
    [
      1,
      15
    ],
    [
      13,
      14,
      1
    ]
  ],
  [
    [
      7,
      10,
      9
    ],
    [
      7,
      10,
      9
    ],
    [
      11,
      9
    ],
    [
      9,
      4
    ]
  ],
  [
    [
      16,
      11,
      8
    ],
    [
      8,
      16,
      3
    ],
    [
      11,
      0,
      3
    ],
    [
      16,
      1,
      4
    ]
  ],
  [
    [
      2,
      0,
      3
    ],
    [
      0,
      3
    ],
    [
      0,
      3
    ],
    [
      2,
      0
    ]
  ],
  [
    [
      6,
      5,
      9
    ],
    [
      9,
      7
    ],
    [
      6,
      12,
      5
    ],
    [
      4,
      5,
      1
    ]
  ],
  [
    [
      14,
      8,
      4
    ],
    [
      8,
      9
    ],
    [
      11,
      5
    ],
    [
      14,
      4,
      9
    ]
  ]
] as const;

function optionClass(selected: boolean, pill = false) {
  return `${pill ? "rounded-full px-4 py-2" : "rounded-lg px-4 py-3 text-left"} border text-sm transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary ${selected ? "border-primary bg-primary/10 text-gold" : "border-primary/20 hover:border-primary/60"}`;
}

export function TherapyFocusWidget() {
  const [focus, setFocus] = useState<number | null>(null);
  const [style, setStyle] = useState<number | null>(null);
  const matches = focus === null ? [] : (groups[focus]?.[style === null ? 0 : style + 1] ?? []);

  return (
    <section
      aria-labelledby="therapy-focus-title"
      className="panel my-8 space-y-6 rounded-lg border border-primary/20 p-5 sm:p-7"
    >
      <header>
        <p className="tracking-cosmic text-xs text-primary/80">INTERACTIVE DIRECTORY FILTER</p>
        <h2 id="therapy-focus-title" className="mt-2 font-display text-2xl text-gold">
          Explore Approaches by Focus
        </h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Select an area of focus and preferred style of work to find relevant therapy guides in our library.
        </p>
      </header>
      <fieldset className="min-w-0 space-y-3">
        <legend className="font-medium text-gold">
          1. What area are you most interested in exploring?
        </legend>
        <div className="grid gap-2">
          {focuses.map((item, index) => (
            <button key={item} type="button" aria-pressed={focus === index}
              onClick={() => { setFocus(index); setStyle(null); }}
              className={optionClass(focus === index)}>
              {item}
            </button>
          ))}
        </div>
      </fieldset>
      {focus !== null && (
        <fieldset className="min-w-0 space-y-3">
          <legend className="font-medium text-gold">
            2. What style of therapeutic work appeals to you? (Optional)
          </legend>
          <div className="flex flex-wrap gap-2">
            {styles.map((item, index) => (
              <button key={item} type="button" aria-pressed={style === index}
                onClick={() => setStyle(style === index ? null : index)}
                className={optionClass(style === index, true)}>
                {item}
              </button>
            ))}
          </div>
          <p className="text-xs text-muted-foreground">
            Select again to clear the style filter. Style preferences do not establish clinical suitability.
          </p>
        </fieldset>
      )}
      <div aria-live="polite">
        {focus !== null && (
          <div className="space-y-4">
            <p className="tracking-cosmic text-xs text-primary/80">RELATED GUIDES FOR FURTHER READING</p>
            <div className="grid gap-3 sm:grid-cols-2">
              {matches.map((index) => {
                const [slug, summary, evidence] = guides[index];
                const article = THERAPY_ARTICLES.find((item) => item.slug === slug);
                if (!article) return null;
                return (
                  <div key={slug} className="min-w-0 space-y-3 rounded-lg border border-primary/30 bg-primary/5 p-4 sm:p-5">
                    <h3 className="font-display text-xl text-gold">{article.title}</h3>
                    <p className="text-sm leading-relaxed">{summary}</p>
                    <p className="text-xs leading-relaxed text-muted-foreground">
                      <strong className="text-gold">Evidence Context:</strong> {evidence}
                    </p>
                    <a href={`/articles/${article.slug}`} className="inline-flex rounded-lg border border-primary/50 bg-primary/10 px-4 py-3 text-sm font-medium text-gold hover:bg-primary/20" aria-label={`Read guide: ${article.title}`}>
                      Read guide →
                    </a>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
      {focus !== null && (
        <button type="button" onClick={() => { setFocus(null); setStyle(null); }}
          className="rounded-lg border border-primary/20 px-4 py-2 text-sm text-primary hover:border-primary/60">
          Reset / Explore Another Focus
        </button>
      )}
      <footer className="border-t border-primary/20 pt-3 text-xs leading-relaxed text-muted-foreground">
        Educational navigation tool only—not clinical triage, diagnosis, or a treatment recommendation. A licensed clinician can assess your needs and recommend appropriate care. In the US, call or text 988 for crisis support, text HOME to 741741 through Crisis Text Line, or call 911 for an immediate emergency.
      </footer>
    </section>
  );
}
