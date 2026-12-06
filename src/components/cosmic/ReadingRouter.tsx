import { useState } from "react";

export type ReadingOption = {
  label: string;
  guides: readonly [ReadingGuide, ReadingGuide, ReadingGuide?];
};

type ReadingGuide = { title: string; href: string; summary: string; upcoming?: boolean };

export function ReadingRouter({
  id,
  title,
  prompt,
  options,
}: {
  id: string;
  title: string;
  prompt: string;
  options: readonly ReadingOption[];
}) {
  const [focus, setFocus] = useState<number | null>(null);
  const selected = focus === null ? undefined : options[focus];

  return (
    <section
      aria-labelledby={id}
      className="panel my-8 space-y-6 rounded-lg border border-primary/20 p-5 sm:p-7"
    >
      <header>
        <p className="tracking-cosmic text-xs text-primary/80">INTERACTIVE READING ROUTER</p>
        <h2 id={id} className="mt-2 font-display text-2xl text-gold">
          {title}
        </h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Choose a topic to compare educational guides, not to identify a diagnosis.
        </p>
      </header>
      <fieldset className="min-w-0 space-y-3">
        <legend className="font-medium text-gold">{prompt}</legend>
        <div className="grid gap-2">
          {options.map((option, index) => (
            <button
              key={option.label}
              type="button"
              aria-pressed={focus === index}
              onClick={() => setFocus(index)}
              className={`rounded-lg px-4 py-3 text-left border text-sm transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary ${focus === index ? "border-primary bg-primary/10 text-gold" : "border-primary/20 hover:border-primary/60"}`}
            >
              {option.label}
            </button>
          ))}
        </div>
      </fieldset>
      <div aria-live="polite">
        {selected && (
          <div className="space-y-4">
            <p className="tracking-cosmic text-xs text-primary/80">
              RELATED GUIDES FOR FURTHER READING
            </p>
            <div className="grid gap-3 sm:grid-cols-2">
              {selected.guides.map(
                (guide) =>
                  guide && (
                    <div
                      key={guide.href}
                      className="min-w-0 space-y-3 rounded-lg border border-primary/30 bg-primary/5 p-4 sm:p-5"
                    >
                      <h3 className="font-display text-xl text-gold">{guide.title}</h3>
                      <p className="text-sm leading-relaxed">{guide.summary}</p>
                      {guide.upcoming ? (
                        <p className="text-xs text-muted-foreground">Guide in development</p>
                      ) : (
                        <a
                          href={guide.href}
                          className="inline-flex rounded-lg border border-primary/50 bg-primary/10 px-4 py-3 text-sm font-medium text-gold hover:bg-primary/20"
                          aria-label={`Read guide: ${guide.title}`}
                        >
                          Read guide →
                        </a>
                      )}
                    </div>
                  ),
              )}
            </div>
          </div>
        )}
      </div>
      {selected && (
        <button
          type="button"
          onClick={() => setFocus(null)}
          className="rounded-lg border border-primary/20 px-4 py-2 text-sm text-primary hover:border-primary/60"
        >
          Reset / Explore Another Focus
        </button>
      )}
      <footer className="border-t border-primary/20 pt-3 text-xs leading-relaxed text-muted-foreground">
        Educational reading router only—not a symptom checker, clinical assessment, or diagnosis. A
        licensed clinician can evaluate symptoms and recommend care. In the US, call or text 988 for
        crisis support, text HOME to 741741 through Crisis Text Line, or call 911 for an immediate
        medical emergency.
      </footer>
    </section>
  );
}
