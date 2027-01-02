import { Bar } from "@/components/cosmic/ui";
import {
  machiavellianStrategyFromScores,
  strategySummary,
  STRATEGY_DISCLAIMER,
} from "@/lib/tests/machiavellian-strategy";

export function MachiavellianStrategyResults({ scores }: { scores: Record<string, number> }) {
  const profile = machiavellianStrategyFromScores(scores);
  return (
    <section
      className="panel space-y-6 p-6 sm:p-8"
      aria-label="Machiavellian Strategy results"
      data-assessment-category="Dark Traits"
    >
      <div className="rounded-lg border border-primary/20 bg-primary/5 p-5">
        <p className="assessment-label tracking-cosmic text-xs">PRIMARY STRATEGIC ORIENTATION</p>
        <h2 className="assessment-label mt-2 font-display text-3xl">{profile.primaryLabel}</h2>
        {profile.primary.length > 1 && (
          <p className="mt-1 text-xs text-muted-foreground">Shared highest score (tie)</p>
        )}
        <p className="assessment-label mt-5 tracking-cosmic text-xs">SECONDARY TACTICAL STYLE</p>
        <p className="assessment-label mt-2 font-display text-xl">{profile.secondaryLabel}</p>
        {profile.secondary.length > 1 && (
          <p className="text-xs text-muted-foreground">Shared secondary score (tie)</p>
        )}
        <p className="assessment-label mt-5 tracking-cosmic text-xs">
          MACHIAVELLIAN STRATEGY INDEX
        </p>
        <p className="assessment-label mt-2 font-display text-3xl">
          {profile.overallMean.toFixed(2)}/5.00 · {profile.overallPercentage.toFixed(0)}%
        </p>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          {strategySummary(profile)}
        </p>
      </div>
      <div className="space-y-5">
        <h3 className="assessment-label font-display text-xl">Strategic orientation breakdown</h3>
        {profile.ranked.map((entry) => (
          <div key={entry.key} className="space-y-2" data-strategy-dimension={entry.key}>
            <Bar
              label={entry.label}
              value={entry.percentage}
              max={100}
              caption={`${entry.mean.toFixed(2)}/5.00 · ${entry.percentage.toFixed(0)}%`}
              tone="primary"
            />
            <p className="assessment-label text-xs">{entry.band.label} endorsement</p>
            <p className="text-sm leading-relaxed text-muted-foreground">{entry.band.text}</p>
          </div>
        ))}
      </div>
      <p className="text-xs italic leading-relaxed text-muted-foreground">{STRATEGY_DISCLAIMER}</p>
    </section>
  );
}
