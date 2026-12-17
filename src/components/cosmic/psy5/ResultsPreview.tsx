const previews = [
  { file: "domains", label: "Five core domains" },
  { file: "response-validity", label: "Response consistency checks" },
  { file: "anxiousness", label: "Anxiousness" },
  { file: "affective-lability", label: "Affective Lability" },
  { file: "relationship-insecurity", label: "Relationship Insecurity" },
  { file: "emotional-detachment", label: "Emotional Detachment" },
  { file: "callousness", label: "Callousness" },
  { file: "manipulativeness", label: "Manipulativeness" },
  { file: "norm-violation", label: "Norm Violation" },
  { file: "cognitive-problems", label: "Cognitive Problems" },
  { file: "fantasy-proneness", label: "Fantasy Proneness" },
];

export function ResultsPreview() {
  return (
    <section
      aria-labelledby="psy5-preview-title"
      className="space-y-4 rounded-xl border border-border p-4 sm:p-6"
    >
      <h2 id="psy5-preview-title" className="font-display text-2xl text-gold">
        Inside Your Comprehensive Personality &amp; Trait Profile
      </h2>
      <p className="text-sm text-muted-foreground">
        Explore example results, including five core domains, response consistency checks, and
        individual trait interpretations across behavioral, cognitive, and emotional patterns.
      </p>
      <figure className="space-y-2">
        <a href="/images/previews/psy5/domains.webp" target="_blank" rel="noopener noreferrer">
          <img
            src="/images/previews/psy5/domains.webp"
            alt="Example PSY-5 report showing five color-coded domain scores"
            width={1088}
            height={524}
            loading="lazy"
            decoding="async"
            className="h-auto w-full rounded-lg border border-border"
          />
        </a>
        <figcaption className="text-xs text-muted-foreground">
          Example five-domain overview. Select the image to enlarge.
        </figcaption>
      </figure>
      <details className="rounded-lg border border-border p-4">
        <summary className="cursor-pointer font-medium text-primary">
          Explore 10 more report previews
        </summary>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {previews.slice(1).map(({ file, label }) => (
            <figure key={file} className="space-y-2">
              <a
                href={`/images/previews/psy5/${file}.webp`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <img
                  src={`/images/previews/psy5/${file}.webp`}
                  alt={`Example report: ${label}`}
                  loading="lazy"
                  decoding="async"
                  className="h-auto w-full rounded-lg border border-border"
                />
              </a>
              <figcaption className="text-sm text-muted-foreground">{label}</figcaption>
            </figure>
          ))}
        </div>
      </details>
      <p className="text-xs text-muted-foreground">
        Illustrative, anonymized results. Your scores will vary. This educational inventory is not
        diagnostic.
      </p>
    </section>
  );
}
