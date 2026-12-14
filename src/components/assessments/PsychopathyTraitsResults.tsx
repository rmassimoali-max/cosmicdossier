import {
  PSYCHOPATHY_DISCLAIMER,
  psychopathyTraitsFromScores,
} from "@/lib/tests/psychopathy-traits";

type Props = {
  scores: Record<string, number>;
};

export function PsychopathyTraitsResults({ scores }: Props) {
  const profile = psychopathyTraitsFromScores(scores);

  const factors = [
    {
      ...profile.primary,
      color: "bg-rose-600",
      accent: "text-rose-400",
    },
    {
      ...profile.secondary,
      color: "bg-amber-500",
      accent: "text-amber-400",
    },
  ];

  const sections = [
    {
      title: "Core Pattern Read",
      text: profile.summary,
    },
    {
      title: "Contextual Strengths",
      text: profile.strengths,
    },
    {
      title: "Relational & Behavioral Watch-Outs",
      text: profile.watchOuts,
    },
    {
      title: "Dossier Cross-Read Prompt",
      text: profile.crossRead,
    },
  ];

  return (
    <section className="space-y-6">
      <div className="rounded-xl border border-rose-500/25 bg-rose-950/10 p-5">
        <p className="text-xs uppercase tracking-widest text-rose-400">Trait Signature</p>
        <h2 className="mt-2 text-2xl font-semibold">{profile.profileLabel}</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Descriptive trait expression, not a clinical classification.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {factors.map((factor) => (
          <div key={factor.key} className="rounded-xl border border-border p-5">
            <h3 className="text-sm font-medium">{factor.label}</h3>
            <div className="mt-3 flex items-baseline justify-between">
              <span className={`text-3xl font-semibold ${factor.accent}`}>
                {factor.percentage.toFixed(1)}
                <span className="text-sm text-muted-foreground"> / 100</span>
              </span>
              <span className="text-xs text-muted-foreground">{factor.tier}</span>
            </div>
            <div
              className="mt-3 h-2 overflow-hidden rounded-full bg-muted"
              role="meter"
              aria-label={factor.label}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={factor.percentage}
            >
              <div
                className={`h-full rounded-full ${factor.color}`}
                style={{ width: `${factor.percentage}%` }}
              />
            </div>
          </div>
        ))}
      </div>

      <div className="space-y-4">
        <h3 className="text-lg font-semibold">Four Trait Dimensions</h3>

        {profile.subscales.map((entry) => {
          const primary = entry.key === "coolness" || entry.key === "instrumentality";

          return (
            <div key={entry.key} className="rounded-xl border border-border p-4">
              <div className="flex items-start justify-between gap-4">
                <h4 className="text-sm font-medium">{entry.label}</h4>
                <span className="shrink-0 text-sm font-semibold">
                  {entry.percentage.toFixed(1)}
                </span>
              </div>
              <div
                className="mt-3 h-1.5 overflow-hidden rounded-full bg-muted"
                role="meter"
                aria-label={entry.label}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={entry.percentage}
              >
                <div
                  className={`h-full rounded-full ${primary ? "bg-rose-600" : "bg-amber-500"}`}
                  style={{ width: `${entry.percentage}%` }}
                />
              </div>
              <p className="mt-2 text-xs text-muted-foreground">{entry.tier}</p>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {entry.interpretation}
              </p>
            </div>
          );
        })}
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {sections.map((section) => (
          <div key={section.title} className="rounded-xl border border-border p-5">
            <h3 className="font-semibold">{section.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{section.text}</p>
          </div>
        ))}
      </div>

      <p className="text-xs leading-relaxed text-muted-foreground">
        {PSYCHOPATHY_DISCLAIMER} Scores are descriptive response indices, not population
        percentiles.
      </p>
    </section>
  );
}
