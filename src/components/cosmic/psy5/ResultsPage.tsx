import type { scoreAssessment, Domain } from "@/lib/assessments/comprehensive-psy5/scoringEngine";
import { scalesData } from "@/lib/assessments/comprehensive-psy5/scalesData";
import { attribution, disclaimer } from "./AssessmentPage";

type Result = ReturnType<typeof scoreAssessment>;
const domains: Record<Domain, { name: string; color: string }> = {
  NEGE: { name: "Negative Emotionality", color: "#c084fc" },
  INTR: { name: "Introversion", color: "#60a5fa" },
  AGGR: { name: "Aggressiveness", color: "#fb7185" },
  DISC: { name: "Disconstraint", color: "#fbbf24" },
  PSYC: { name: "Psychoticism", color: "#2dd4bf" },
};
export type Reliability = Record<
  string,
  { communityAlpha: number; patientAlpha: number; communityN: number; patientN: number }
>;
function TraitBar({
  name,
  percentage,
  color,
}: {
  name: string;
  percentage: number;
  color: string;
}) {
  return (
    <div className="my-3">
      <div
        role="meter"
        aria-label={name}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={percentage}
        className="relative h-4 overflow-hidden rounded-full border border-border bg-muted"
      >
        <div
          className="h-full rounded-full"
          style={{ width: Math.max(0, Math.min(100, percentage)) + "%", backgroundColor: color }}
        />
        {[25, 50, 75].map((value) => (
          <span
            key={value}
            className="absolute inset-y-0 border-l border-current opacity-40"
            style={{ left: value + "%" }}
          />
        ))}
      </div>
      <div className="grid grid-cols-4 text-center text-xs text-muted-foreground">
        <span>Low</span>
        <span>Average</span>
        <span>Elevated</span>
        <span>High</span>
      </div>
      <div className="flex justify-between text-xs text-muted-foreground">
        <span>0% · 1</span>
        <span>100% · 5</span>
      </div>
    </div>
  );
}
export function ResultsPage({
  result,
  reliability,
  synthetic = false,
}: {
  result: Result;
  reliability?: Reliability;
  synthetic?: boolean;
}) {
  return (
    <main className="psy5-report mx-auto max-w-5xl px-5 py-24">
      <style>{`@media print {
      @page { margin: 15mm; }
      body { background: white !important; color: black !important; }
      body:has(.psy5-report) *:not(.psy5-report):not(.psy5-report *):not(:has(.psy5-report)),
      .psy5-no-print { display: none !important; }
      body:has(.psy5-report) :has(.psy5-report) { overflow: visible !important; }
      .psy5-report h3, .psy5-report h4 { break-after: avoid; }
      .psy5-footer { break-inside: avoid; }
      .psy5-report .psy5-trait { padding: 14px !important; margin-top: 10px !important; }
      .psy5-report { padding: 0 !important; max-width: none !important; color: black !important; }
      .psy5-report * { color: black !important; text-shadow: none !important; box-shadow: none !important; }
      .psy5-report .panel { background: white !important; border: 1px solid #aaa !important; }
      .psy5-trait, .psy5-validity, .psy5-domain { break-inside: avoid; }
      .psy5-report [role=meter] { print-color-adjust: exact; -webkit-print-color-adjust: exact; }
      .psy5-report h2 { break-after: avoid; color: #705325 !important; }
      .psy5-brand { display: block !important; break-inside: avoid; background: #0B0D14 !important; print-color-adjust: exact; -webkit-print-color-adjust: exact; }
      .psy5-footer { border-color: #C8A45D !important; }
      .psy5-report [role=meter] { border-color: #aaa !important; }
    }`}</style>
      <div className="psy5-brand mb-6 hidden rounded-lg bg-[#0B0D14] p-4">
        <img
          src="/brand/full-signature.svg"
          alt="Cosmic Dossier: The architecture of who you are."
          className="mx-auto h-40 w-full object-contain"
        />
      </div>
      {synthetic && (
        <p role="note" className="mb-4 rounded border-2 border-current p-3 text-center font-bold">
          SYNTHETIC TEST DATA — NOT A REAL ASSESSMENT
        </p>
      )}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="font-display text-4xl text-gold">
          Your Comprehensive Personality &amp; Trait Profile
        </h1>
        <button
          className="psy5-no-print rounded-full bg-primary px-5 py-3 text-primary-foreground"
          onClick={() => window.print()}
        >
          Print / Save PDF
        </button>
      </div>
      <section className="psy5-validity panel mt-8 p-6" aria-labelledby="psy5-validity">
        <h2 id="psy5-validity" className="text-xl font-semibold">
          Response validity
        </h2>
        <p className="mt-2 text-2xl font-semibold">{result.validity.status}</p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr>
                <th>Check</th>
                <th>Observed</th>
                <th>Flag threshold</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {result.validity.metrics.map((metric) => (
                <tr key={metric.id} className="border-t border-border">
                  <th scope="row" className="py-3 pr-3 font-medium">
                    {metric.name}
                  </th>
                  <td>{Number(metric.value.toFixed(2))}</td>
                  <td>
                    {metric.id === "V4" ? "<" : "≥"} {metric.threshold}
                  </td>
                  <td>{metric.flagged ? "Flagged" : "Pass"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
      <section className="mt-8" aria-labelledby="psy5-domains">
        <h2 id="psy5-domains" className="font-display text-2xl">
          Five core domains
        </h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {result.domains.map((domain) => (
            <article key={domain.domain} className="psy5-domain panel p-5">
              <h3 className="font-semibold">
                {domains[domain.domain].name} ({domain.domain})
              </h3>
              <p className="mt-2 text-3xl font-semibold tabular-nums">
                {domain.percentage.toFixed(1)}%
              </p>
              <p>
                {domain.mean.toFixed(2)} / 5 · {domain.displayTier}
              </p>
              <TraitBar
                name={domains[domain.domain].name}
                percentage={domain.percentage}
                color={domains[domain.domain].color}
              />
            </article>
          ))}
        </div>
      </section>
      <section className="mt-10" aria-labelledby="psy5-scales">
        <h2 id="psy5-scales" className="font-display text-2xl">
          33 individual trait scales
        </h2>
        {result.domains.map((domain) => (
          <section key={domain.domain} className="mt-8">
            <h3 className="text-xl font-semibold" style={{ color: domains[domain.domain].color }}>
              {domains[domain.domain].name}
            </h3>
            {result.scales
              .filter((scale) => scale.domain === domain.domain)
              .map((scale) => {
                const definition = scalesData[scale.name as keyof typeof scalesData];
                const tier = scale.exampleTier as "low" | "moderate" | "high";
                const examples = definition.examples[tier];
                const coefficients = reliability?.[scale.name];
                return (
                  <article key={scale.name} className="psy5-trait panel mt-4 p-5 sm:p-6">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h4 className="text-lg font-semibold">{scale.name}</h4>
                      <p className="font-semibold tabular-nums">
                        {scale.percentage.toFixed(1)}% · {scale.displayTier}
                      </p>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Raw sum: {scale.rawSum} / {scale.itemCount * 5} · Mean:{" "}
                      {scale.mean.toFixed(2)} / 5 · {scale.itemCount} items
                    </p>
                    <TraitBar
                      name={scale.name}
                      percentage={scale.percentage}
                      color={domains[scale.domain].color}
                    />
                    <p className="mt-4">{definition.construct}.</p>
                    {coefficients && (
                      <p className="mt-2 text-sm text-muted-foreground">
                        Internal consistency (Cronbach’s α): community{" "}
                        {coefficients.communityAlpha.toFixed(2)} (n = {coefficients.communityN});
                        patient {coefficients.patientAlpha.toFixed(2)} (n = {coefficients.patientN}
                        ).
                      </p>
                    )}
                    <h5 className="mt-4 font-medium capitalize">
                      {tier} score: possible everyday patterns
                    </h5>
                    <dl className="mt-2 space-y-2 text-sm">
                      <div>
                        <dt className="inline font-semibold">Behavioral: </dt>
                        <dd className="inline">You may {examples.behavioral}.</dd>
                      </div>
                      <div>
                        <dt className="inline font-semibold">Cognitive: </dt>
                        <dd className="inline">You may {examples.cognitive}.</dd>
                      </div>
                      <div>
                        <dt className="inline font-semibold">Emotional: </dt>
                        <dd className="inline">You may {examples.emotional}.</dd>
                      </div>
                    </dl>
                  </article>
                );
              })}
          </section>
        ))}
      </section>
      <footer className="psy5-footer mt-10 space-y-3 border-t border-border pt-6 text-sm text-muted-foreground">
        <p className="font-semibold">Cosmic Dossier · cosmicdossier.com</p>
        <p>{attribution}</p>
        <p>{disclaimer}</p>
      </footer>
    </main>
  );
}
