import { validateRelationalScores } from "@/lib/tests/relational-apperception";
import { RELATIONAL_DISCLAIMER } from "@/data/assessments/relationalApperception8";

const colors = {
  hypervigilant: "#BA7A80",
  autonomous: "#C5A66A",
  caretaking: "#9D8FBF",
  grounded: "#7BA99A",
};

export function RelationalApperceptionResults({ scores }: { scores: Record<string, number> }) {
  const profile = validateRelationalScores(scores);

  return (
    <div className="space-y-6">
      <section className="panel p-6 text-center sm:p-8">
        <p className="tracking-cosmic text-xs text-primary">DOMINANT NARRATIVE PATTERN</p>
        <h2 className="mt-3 font-display text-3xl text-gold sm:text-4xl">{profile.label}</h2>
        <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-foreground/85">
          {profile.summary}
        </p>
      </section>

      <section className="panel space-y-5 p-6">
        <h3 className="font-display text-2xl text-gold">Relational Apperception Breakdown</h3>
        <p className="text-sm text-muted-foreground">
          Distribution of your sixteen narrative selections across four interpersonal lenses.
        </p>

        {profile.ranked.map((lens) => (
          <div key={lens.key} className="space-y-2">
            <div className="flex flex-wrap items-baseline justify-between gap-2 text-sm">
              <span>{lens.label}</span>
              <span className="text-primary">
                {lens.count}/16 · {lens.percentage}%
              </span>
            </div>
            <div
              role="meter"
              aria-label={lens.label}
              aria-valuemin={0}
              aria-valuemax={16}
              aria-valuenow={lens.count}
              className="h-2 overflow-hidden rounded-full bg-muted"
            >
              <div
                className="h-full rounded-full"
                style={{
                  width: `${lens.percentage}%`,
                  backgroundColor: colors[lens.key],
                }}
              />
            </div>
          </div>
        ))}

        <div className="space-y-4 border-t border-border pt-5">
          {[...profile.primary, ...profile.secondary].map((lens) => (
            <div key={lens.key}>
              <p className="tracking-cosmic text-xs text-primary">
                {profile.primary.some((entry) => entry.key === lens.key)
                  ? "PRIMARY NARRATIVE LENS"
                  : "SECONDARY NARRATIVE LENS"}
              </p>
              <h4 className="mt-1 font-display text-xl text-gold">{lens.name}</h4>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {lens.interpretation}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="panel space-y-5 p-6">
        <h3 className="font-display text-2xl text-gold">Narrative Agency Index</h3>

        <div className="flex flex-col items-center gap-6 sm:flex-row">
          <svg
            viewBox="0 0 120 120"
            className="h-32 w-32 shrink-0"
            role="img"
            aria-label={`Narrative agency: ${profile.agencyIndex}%`}
          >
            <circle
              cx="60"
              cy="60"
              r="48"
              fill="none"
              stroke="currentColor"
              strokeOpacity="0.12"
              strokeWidth="8"
            />
            <circle
              cx="60"
              cy="60"
              r="48"
              fill="none"
              stroke={colors.grounded}
              strokeWidth="8"
              pathLength="100"
              strokeDasharray={`${profile.agencyIndex} 100`}
              transform="rotate(-90 60 60)"
            />
            <text x="60" y="64" textAnchor="middle" fill="currentColor" fontSize="20">
              {profile.agencyIndex}%
            </text>
            <text x="60" y="81" textAnchor="middle" fill="currentColor" fontSize="10" opacity="0.7">
              {profile.resolution.grounded} of 8
            </text>
          </svg>

          <div className="space-y-3 text-sm leading-relaxed text-muted-foreground">
            <p>
              {profile.resolution.grounded} of your eight expected resolutions emphasize mutual
              agency, direct communication and reciprocal boundaries.
            </p>
            <p>
              {profile.caretakingResolutions} emphasize caretaking, while{" "}
              {profile.protectiveResolutions} emphasize anticipated rejection or self-protective
              distance.
            </p>
            <p className="text-xs">
              This index describes your selected story endings, rather than measuring your overall
              capacity for healthy relationships.
            </p>
          </div>
        </div>
      </section>

      <section className="panel space-y-5 p-6">
        <h3 className="font-display text-2xl text-gold">Tension vs. Resolution Shift</h3>

        <p className="text-sm text-muted-foreground">
          Compare how you interpret interpersonal tension with how you anticipate its resolution.
        </p>

        {(["tension", "resolution"] as const).map((stage) => (
          <div key={stage} className="space-y-2">
            <p className="text-sm text-foreground">
              {stage === "tension" ? "Initial interpretation" : "Expected resolution"}
            </p>
            <div className="flex h-7 overflow-hidden rounded-md bg-muted">
              {profile.ranked.map((lens) =>
                lens[stage] > 0 ? (
                  <div
                    key={lens.key}
                    title={`${lens.label}: ${lens[stage]}/8`}
                    className="flex items-center justify-center text-xs font-semibold text-[#141727]"
                    style={{
                      width: `${(lens[stage] / 8) * 100}%`,
                      backgroundColor: colors[lens.key],
                    }}
                  >
                    {lens[stage]}
                  </div>
                ) : null,
              )}
            </div>
          </div>
        ))}

        <div className="space-y-3">
          {profile.ranked.map((lens) => (
            <div
              key={lens.key}
              className="flex flex-wrap items-center justify-between gap-2 text-xs"
            >
              <span className="flex items-center gap-2">
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ backgroundColor: colors[lens.key] }}
                />
                {lens.label}
              </span>
              <span className="text-muted-foreground">
                {lens.tension}/8 → {lens.resolution}/8
              </span>
            </div>
          ))}
        </div>

        <p className="border-t border-border pt-4 text-sm leading-relaxed text-muted-foreground">
          {profile.shiftSummary}
        </p>
      </section>

      <p className="px-2 text-center text-xs leading-relaxed text-muted-foreground">
        {RELATIONAL_DISCLAIMER}
      </p>
    </div>
  );
}
