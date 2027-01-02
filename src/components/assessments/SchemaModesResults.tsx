import { Bar } from "@/components/cosmic/ui";
import { SCHEMA_MODES_TEST, schemaModesFromScores } from "@/lib/tests/schema-modes";

export function SchemaModesResults({ scores }: { scores: Record<string, number> }) {
  const profile = schemaModesFromScores(scores);
  return (
    <section className="panel space-y-6 p-6 sm:p-8" aria-label="Schema Modes results">
      <div className="rounded-lg border border-primary/20 bg-primary/5 p-5">
        <p className="tracking-cosmic text-xs text-primary">PRIMARY ACTIVATED MODE</p>
        <h2 className="mt-2 font-display text-3xl text-gold">{profile.primaryLabel}</h2>
        {profile.primary.length > 1 && (
          <p className="mt-1 text-xs text-muted-foreground">Shared highest score (tie)</p>
        )}
        <p className="mt-5 tracking-cosmic text-xs text-primary">SECONDARY COPING MODE</p>
        <p className="mt-2 font-display text-xl text-gold">{profile.secondaryLabel}</p>
        {profile.secondary.length > 1 && (
          <p className="text-xs text-muted-foreground">Shared coping score (tie)</p>
        )}
        <p className="mt-1 text-xs text-muted-foreground">
          Highest remaining protective coping mode (Detached Protector or Overcompensator).
        </p>
        <p className="mt-5 tracking-cosmic text-xs text-primary">HEALTHY ADULT BALANCE RATIO</p>
        <p className="mt-2 font-display text-3xl text-gold">{profile.balanceRatio.toFixed(2)}:1</p>
        <p className="mt-1 text-sm text-muted-foreground">
          Healthy Adult mean {profile.healthy.mean.toFixed(2)} / 6.00 compared with the other five
          modes' average {profile.nonHealthyMean.toFixed(2)} / 6.00. A ratio of 1:1 indicates equal
          frequency, not a clinical threshold.
        </p>
      </div>
      <div className="space-y-5">
        <h3 className="font-display text-xl text-gold">Mode breakdown</h3>
        {profile.ranked.map((mode) => (
          <div key={mode.key} className="space-y-2" data-schema-mode={mode.key}>
            <Bar
              label={mode.label}
              value={mode.percentage}
              max={100}
              caption={`${mode.raw}/36 · ${mode.mean.toFixed(2)}/6.00 · ${mode.percentage.toFixed(0)}%`}
              tone="primary"
            />
            <p className="text-xs text-primary">{mode.band.label}</p>
            <p className="text-sm leading-relaxed text-muted-foreground">{mode.band.text}</p>
          </div>
        ))}
      </div>
      <p className="text-sm leading-relaxed text-muted-foreground">
        The primary mode is the highest relative non-Healthy score, even when every score is low.
        Modes can coexist and shift with context.
      </p>
      <p className="text-xs leading-relaxed text-muted-foreground">
        {SCHEMA_MODES_TEST.disclaimer}
      </p>
    </section>
  );
}
