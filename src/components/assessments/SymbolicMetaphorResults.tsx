import { validateSymbolicScores } from "@/lib/tests/symbolic-metaphor";
import { SYMBOLIC_DISCLAIMER } from "@/data/assessments/symbolicMetaphor12";

const colors: Record<string, string> = {
  architect: "#C5A66A",
  seeker: "#A28ACB",
  sentinel: "#709B8D",
  wayfarer: "#789BB9",
};

export function SymbolicMetaphorResults({ scores }: { scores: Record<string, number> }) {
  const profile = validateSymbolicScores(scores);

  return (
    <section className="space-y-6">
      <div className="rounded-2xl border border-[#C5A66A]/30 bg-gradient-to-br from-[#171B30] to-[#21182E] p-6 sm:p-8">
        <p className="text-center font-mono text-xs uppercase tracking-widest text-[#C5A66A]">
          Your Archetypal Signature
        </p>
        <h2 className="mt-3 text-center font-display text-3xl text-[#E9DCC4] sm:text-4xl">
          {profile.label}
        </h2>

        <div className="mt-5 space-y-2 text-center text-sm text-[#C9C0D2]">
          <p>
            {profile.primary.length > 1 ? "Shared primary" : "Primary"}:{" "}
            {profile.primary.map((orientation) => orientation.name).join(" / ")}
          </p>
          {profile.secondary.length > 0 ? (
            <p>Secondary: {profile.secondary.map((orientation) => orientation.name).join(" / ")}</p>
          ) : null}
        </div>

        <p className="mt-6 text-sm leading-relaxed text-[#DDD5E6]">{profile.summary}</p>
      </div>

      <div className="rounded-2xl border border-border bg-card/50 p-6">
        <h3 className="font-display text-2xl text-foreground">Archetypal Distribution</h3>

        <div className="mt-6 space-y-5">
          {profile.ranked.map((orientation) => (
            <div key={orientation.key} className="space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
                <span className="text-foreground">{orientation.name}</span>
                <span className="font-mono text-muted-foreground">
                  {orientation.count}/12 · {((orientation.count / 12) * 100).toFixed(1)}%
                </span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-muted">
                <div
                  className="h-full rounded-full"
                  style={{
                    width: `${(orientation.count / 12) * 100}%`,
                    backgroundColor: colors[orientation.key],
                  }}
                />
              </div>
              <p className="text-xs text-muted-foreground">{orientation.label}</p>
            </div>
          ))}
        </div>

        <p className="mt-6 text-xs leading-relaxed text-muted-foreground">
          Percentages represent the proportion of your twelve selections, not population
          percentiles. Rounded percentages may not total exactly 100%.
        </p>
      </div>

      {[...profile.primary, ...profile.secondary].map((orientation) => (
        <article
          key={orientation.key}
          className="rounded-2xl border border-border bg-card/50 p-6 sm:p-8"
        >
          <p
            className="font-mono text-xs uppercase tracking-widest"
            style={{ color: colors[orientation.key] }}
          >
            {profile.primary.some((entry) => entry.key === orientation.key)
              ? "Primary Orientation"
              : "Secondary Orientation"}
          </p>

          <h3 className="mt-2 font-display text-2xl text-foreground">{orientation.name}</h3>

          <div className="mt-6 space-y-6">
            {[
              ["Core Symbolic Gravity", orientation.gravity],
              ["Defensive Instinct Under Pressure", orientation.defense],
              ["Shadow Blind Spot", orientation.shadow],
            ].map(([label, text]) => (
              <div key={label}>
                <h4 className="font-display text-lg text-primary">{label}</h4>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
              </div>
            ))}
          </div>
        </article>
      ))}

      <p className="text-xs leading-relaxed text-muted-foreground">{SYMBOLIC_DISCLAIMER}</p>
    </section>
  );
}
