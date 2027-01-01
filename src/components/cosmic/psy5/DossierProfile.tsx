import {
  PSY5_CAPTION,
  PSY5_DOMAIN_LABELS,
  PSY5_TITLE,
  psy5FacetDescription,
  psy5ScoreLabel,
  psy5ValidityNote,
  type Psy5Summary,
} from "@/lib/assessments/comprehensive-psy5/dossier-summary";

export function Psy5DossierProfile({ summary }: { summary: Psy5Summary }) {
  return (
    <section className="panel space-y-4 p-6 print:break-inside-avoid">
      <h4 className="font-display text-2xl text-gold">{PSY5_TITLE}</h4>
      <p className="text-sm text-muted-foreground">{PSY5_CAPTION}</p>
      <p className="text-xs text-muted-foreground">
        Normalized response scores, not percentiles. Higher Disinhibition / Constraint scores
        indicate greater disinhibition.
      </p>
      <div className="space-y-3 print:break-inside-avoid">
        {summary.domains.map((score) => (
          <div key={score.domain} className="space-y-1 print:break-inside-avoid">
            <div className="flex flex-wrap justify-between gap-x-3 text-sm">
              <span>{PSY5_DOMAIN_LABELS[score.domain]}</span>
              <span className="tabular-nums">{psy5ScoreLabel(score)}</span>
            </div>
            <div
              role="meter"
              aria-label={PSY5_DOMAIN_LABELS[score.domain]}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={score.percentage}
              aria-valuetext={psy5ScoreLabel(score)}
              className="h-2 overflow-hidden rounded-full bg-muted print:[print-color-adjust:exact]"
            >
              <div
                className="h-full rounded-full bg-[#C8A45D]"
                style={{ width: score.percentage + "%" }}
              />
            </div>
          </div>
        ))}
      </div>
      <div className="print:break-inside-avoid">
        <h5 className="mb-2 font-display text-xl text-gold">Top Facet Highlights</h5>
        {summary.facets.length ? (
          <ul className="list-disc space-y-2 pl-5 text-sm text-muted-foreground">
            {summary.facets.map((facet) => (
              <li key={facet.name} className="print:break-inside-avoid">
                <strong className="text-foreground">
                  {facet.name} ({psy5ScoreLabel(facet)})
                </strong>
                {summary.flaggedChecks.length ? null : ` — ${psy5FacetDescription(facet)}`}
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-sm text-muted-foreground">
            No individual facets reached the Elevated or High bands.
          </p>
        )}
        <p className="mt-3 text-xs text-muted-foreground">{psy5ValidityNote(summary)}</p>
      </div>
    </section>
  );
}
