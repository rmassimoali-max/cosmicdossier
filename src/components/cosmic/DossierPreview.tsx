import { ArchetypeResultArtwork } from "./ResultCard";

type Preview = {
  file: string;
  title: string;
  alt: string;
  width: number;
  height: number;
};

const overview: Preview = {
  file: "profile-overview.webp",
  title: "Your profile at a glance",
  alt: "Example report summary with personal profile, astrological signs, personality type and attachment style",
  width: 1018,
  height: 396,
};

const individual: Preview[] = [
  {
    file: "personality-synthesis.webp",
    title: "Integrated personality synthesis",
    alt: "Example cross-assessment narrative and personality pattern tags",
    width: 1005,
    height: 439,
  },
  overview,
  {
    file: "natal-chart.webp",
    title: "Natal chart and planetary placements",
    alt: "Example natal chart with Sun, Moon, Rising and planetary placement details",
    width: 1019,
    height: 496,
  },
  {
    file: "chart-patterns.webp",
    title: "Chart patterns and balance",
    alt: "Example element balance, modalities, dominant planets, chart shape and aspects",
    width: 1012,
    height: 544,
  },
];

const relationship: Preview[] = [
  {
    file: "synastry-synthesis.webp",
    title: "Relationship synthesis",
    alt: "Example synastry report titled Resonance With Real Friction",
    width: 1022,
    height: 405,
  },
  {
    file: "relationship-dynamics.webp",
    title: "Attachment, communication and emotional dynamics",
    alt: "Example relationship analysis with overall, attachment, communication and emotional sections",
    width: 1026,
    height: 474,
  },
  {
    file: "relationship-strengths.webp",
    title: "Conflict, intimacy, strengths and friction",
    alt: "Example relationship analysis with conflict, intimacy, strengths and friction points",
    width: 1027,
    height: 521,
  },
];

function PreviewImage({ preview }: { preview: Preview }) {
  const src = `/images/previews/dossier/${preview.file}`;
  return (
    <figure className="min-w-0 space-y-2">
      <a
        href={src}
        target="_blank"
        rel="noopener noreferrer"
        className="block rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
        aria-label={`Enlarge example: ${preview.title} (opens in a new tab)`}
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
      <figcaption className="text-sm text-muted-foreground">{preview.title}</figcaption>
    </figure>
  );
}

export function DossierPreview() {
  return (
    <section aria-labelledby="sample-dossier" className="panel space-y-6 p-4 sm:p-7">
      <header className="space-y-3">
        <h2 id="sample-dossier" className="font-display text-3xl text-gold">
          Inside a Complete Cosmic Dossier
        </h2>
        <p className="max-w-3xl text-sm leading-relaxed text-muted-foreground">
          See how assessment results and optional symbolic astrology can come together in your
          personal report, with an integrated interpretation, shareable archetype, and an optional
          two-profile relationship comparison.
        </p>
      </header>

      <PreviewImage preview={individual[0]!} />
      <p className="text-xs text-muted-foreground">
        Select any screenshot to view it at full size.
      </p>

      <div className="grid gap-3 sm:grid-cols-2">
        <a
          href="/samples/dossier/sample-individual-dossier.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-lg border border-primary/40 p-4 transition-colors hover:border-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
        >
          <span className="block font-medium text-primary">View sample individual dossier ↗</span>
          <span className="mt-1 block text-xs text-muted-foreground">
            PDF · 18 pages · opens in a new tab
          </span>
        </a>
        <a
          href="/samples/dossier/sample-dossier-with-synastry.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-lg border border-primary/40 p-4 transition-colors hover:border-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
        >
          <span className="block font-medium text-primary">
            View sample dossier with synastry ↗
          </span>
          <span className="mt-1 block text-xs text-muted-foreground">
            PDF · 21 pages · opens in a new tab
          </span>
        </a>
      </div>

      <details className="rounded-lg border border-border p-4">
        <summary className="cursor-pointer font-medium text-primary">
          Explore the individual dossier (4 more previews)
        </summary>
        <div className="mt-4 grid items-start gap-5 sm:grid-cols-2">
          {individual.slice(1).map((preview) => (
            <PreviewImage key={preview.file} preview={preview} />
          ))}
          <figure className="min-w-0 space-y-2">
            <ArchetypeResultArtwork
              dossier={{
                headline: "The Interior Pattern-Reader Observer",
                synthesis:
                  "A reflective profile that looks for underlying patterns before entering the conversation.",
                dominantTraits: ["Independent reflection", "Pattern recognition", "Curiosity"],
              }}
            />
            <figcaption className="text-sm text-muted-foreground">
              Shareable archetype (illustrative live preview)
            </figcaption>
          </figure>
        </div>
      </details>

      <details className="rounded-lg border border-border p-4">
        <summary className="cursor-pointer font-medium text-primary">
          Explore synastry and relationship analysis (3 previews)
        </summary>
        <div className="mt-4 grid gap-5">
          {relationship.map((preview) => (
            <PreviewImage key={preview.file} preview={preview} />
          ))}
        </div>
      </details>
      <p className="text-xs leading-relaxed text-muted-foreground">
        Illustrative reports with anonymized profile details and a fictional relationship pairing.
        Your report depends on the information and assessments you provide. These are educational
        examples, not diagnoses or predictions of relationship outcomes.
      </p>
    </section>
  );
}
