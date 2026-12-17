type Preview = {
  file: string;
  caption: string;
  alt: string;
  width: number;
  height: number;
};

const profile: Preview = {
  file: "personality-profile.webp",
  caption: "Example personality style scores and interpretive bands (selected scales).",
  alt: "Sample personality profile with gold horizontal bars and provisional score bands",
  width: 874,
  height: 583,
};

const reportPreviews: Preview[] = [
  {
    file: "leading-styles.webp",
    caption: "Leading personality styles",
    alt: "Example report identifying shared leading styles",
    width: 889,
    height: 429,
  },
  {
    file: "response-quality.webp",
    caption: "Exploratory response-quality indicators",
    alt: "Sample response-quality summary with pair differences, impression management and unusual endorsements",
    width: 893,
    height: 206,
  },
  {
    file: "recent-distress.webp",
    caption: "Four recent-distress domains",
    alt: "Sample self-reported recent-distress scores and interpretive descriptions",
    width: 888,
    height: 611,
  },
  {
    file: "evolutionary-polarities.webp",
    caption: "Three evolutionary polarities",
    alt: "Sample pain and pleasure, passive and active, and other and self contrasts",
    width: 878,
    height: 571,
  },
];

const dossierPreviews: Preview[] = [
  {
    file: "dossier-personality-profile-part-1.webp",
    caption: "Integrated Dossier personality style profile, part 1",
    alt: "Example of the evolutionary personality scores in an integrated Dossier",
    width: 1124,
    height: 585,
  },
  {
    file: "dossier-personality-profile-part-2.webp",
    caption: "Integrated Dossier personality style profile, part 2",
    alt: "Continued example of evolutionary personality score bars in an integrated Dossier",
    width: 1123,
    height: 610,
  },
  {
    file: "dossier-polarities-and-distress.webp",
    caption: "Integrated Dossier motivational polarities and recent distress",
    alt: "Example motivational contrasts and recent-distress score bars in an integrated Dossier",
    width: 1122,
    height: 608,
  },
];

function PreviewImage({ preview }: { preview: Preview }) {
  const src = `/images/previews/evolutionary/${preview.file}`;
  return (
    <figure className="min-w-0 space-y-2">
      <a
        href={src}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Enlarge preview: ${preview.caption} (opens in a new tab)`}
        className="block rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
      >
        <img
          src={src}
          alt={preview.alt}
          width={preview.width}
          height={preview.height}
          loading="lazy"
          decoding="async"
          className="h-auto w-full rounded-lg border border-border"
        />
      </a>
      <figcaption className="text-sm text-muted-foreground">{preview.caption}</figcaption>
    </figure>
  );
}

export function EvolutionaryPreview() {
  return (
    <section
      aria-labelledby="evolutionary-preview-title"
      className="space-y-4 rounded-xl border border-border p-4 sm:p-6"
    >
      <h2 id="evolutionary-preview-title" className="font-display text-2xl text-gold">
        Inside Your Evolutionary Personality Report
      </h2>
      <p className="text-sm leading-relaxed text-muted-foreground">
        Preview the detailed report: 15 personality styles, four recent-distress domains and three
        motivational polarities, with exploratory response-quality indicators.
      </p>

      <PreviewImage preview={profile} />
      <p className="text-xs text-muted-foreground">Select any screenshot to enlarge it.</p>

      <details className="rounded-lg border border-border p-4">
        <summary className="cursor-pointer font-medium text-primary">
          Explore 4 more report previews
        </summary>
        <div className="mt-4 grid gap-5">
          {reportPreviews.map((preview) => (
            <PreviewImage key={preview.file} preview={preview} />
          ))}
        </div>
      </details>

      <details className="rounded-lg border border-border p-4">
        <summary className="cursor-pointer font-medium text-primary">
          See results in the integrated Dossier (3 previews)
        </summary>
        <div className="mt-4 grid gap-5">
          <p className="text-sm text-muted-foreground">
            These examples show how supported results can appear in an unlocked full Dossier, which
            is a separate product unless included in your Complete Dossier Pass.
          </p>
          {dossierPreviews.map((preview) => (
            <PreviewImage key={preview.file} preview={preview} />
          ))}
        </div>
      </details>

      <p className="text-xs leading-relaxed text-muted-foreground">
        Anonymized example results. Scores use hypothetical reference parameters, not validated
        population norms or clinical thresholds. This educational inventory is not a diagnosis. Your
        results will vary.
      </p>
    </section>
  );
}
