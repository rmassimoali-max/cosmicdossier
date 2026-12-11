import { getCurrentAccount } from "@/lib/auth.functions";
import { useServerFn } from "@tanstack/react-start";
import { setSession, useSession } from "@/lib/session";
import type { evolutionaryReport } from "@/lib/assessments/evolutionary/assessment.functions";
import {
  scaleInterpretations,
  polarityInterpretations,
} from "@/utils/evolutionaryInventoryInterpretations";
import type { ScoredScaleId } from "@/utils/scoreEvolutionaryInventory";

type Report = NonNullable<Awaited<ReturnType<typeof evolutionaryReport>>>;
const labels: Record<ScoredScaleId, string> = {
  aloof: "Aloof / Detached",
  reticent: "Reticent / Apprehensive",
  pessimistic: "Pessimistic / Brooding",
  accommodating: "Accommodating / Deferential",
  expressive: "Expressive / Approval-Seeking",
  ebullient: "Ebullient / High-Drive",
  self_assured: "Self-Assured / Status-Focused",
  autonomous: "Autonomous / Rule-Challenging",
  dominant: "Dominant / Combative",
  conscientious: "Conscientious / Order-Driven",
  oppositional: "Oppositional / Resentful",
  self_sacrificing: "Self-Sacrificing / Martyr",
  unconventional: "Unconventional / Perceptual",
  volatile: "Volatile / Dysregulated",
  vigilant: "Vigilant / Guarded",
  anxiety: "Somatic & Generalized Anxiety",
  depression: "Depressive & Anhedonic Distress",
  trauma_stress: "Post-Traumatic & Hyperarousal Stress",
  impulsive_coping: "Impulsive & Compulsive Coping",
};
const axes = {
  pleasure_pain: ["Pain", "Pleasure"],
  active_passive: ["Passive", "Active"],
  self_other: ["Other", "Self"],
} as const;
const bandLabel = (band: string) => (band === "Normative" ? "Reference range" : band);
export function EvolutionaryResults({ report }: { report: Report }) {
  const { preview, full } = report;
  const session = useSession();
  const getAccount = useServerFn(getCurrentAccount);
  const styles = preview.primaryStyles;
  const ranked = full ? [...full.personality].sort((a, b) => b.t - a.t) : [];
  const prominent = ranked.filter((s) => s.t >= 70);
  const elevated = ranked.filter((s) => s.t >= 60);
  const has = (id: ScoredScaleId) => elevated.some((s) => s.id === id);
  const flagged = Object.values(preview.validity.flags).some(Boolean);
  const distress = full?.distress.filter((s) => s.t >= 60) ?? [];
  const strongestAxis = full
    ? [...full.polarities].sort((a, b) => Math.abs(b.difference) - Math.abs(a.difference))[0]
    : undefined;
  return (
    <article className="evolutionary-report space-y-6 print:text-black">
      <style>{`@media print {
        body:has(.evolutionary-report) { background: white !important; color: #172238 !important; }
        body:has(.evolutionary-report) header:not(.evolutionary-report header),
        body:has(.evolutionary-report) nav,
        body:has(.evolutionary-report) footer:not(.evolutionary-report footer) { display: none !important; }
        body:has(.evolutionary-report) [data-html2canvas-ignore="true"] { display: none !important; }
        body:has(.evolutionary-report) main:has(.evolutionary-report) { padding-top: 0 !important; padding-bottom: 0 !important; }
        body:has(.evolutionary-report) main:has(.evolutionary-report) > h1,
        body:has(.evolutionary-report) main:has(.evolutionary-report) > p { display: none !important; }
        .evolutionary-brand { display: block !important; break-inside: avoid; }
        .evolutionary-brand-banner { background: #0B0D14 !important; print-color-adjust: exact; -webkit-print-color-adjust: exact; }
        .evolutionary-report { color: #172238 !important; print-color-adjust: exact; -webkit-print-color-adjust: exact; }
        .evolutionary-report .panel { background: white !important; box-shadow: none !important; border: 1px solid #b9bec7 !important; }
        .evolutionary-report .text-gold { color: #76551d !important; }
        .evolutionary-report .text-muted-foreground { color: #465064 !important; }
        .evolutionary-report .bg-muted { background: #e1e5eb !important; }
        .evolutionary-report .bg-primary { background: #9b7637 !important; }
        .evolutionary-report .bg-foreground { background: #172238 !important; }
        .evolutionary-report h2, .evolutionary-report h3 { break-after: avoid; }
        .evolutionary-report .space-y-1, .evolutionary-report .space-y-2,
        .evolutionary-report .border-b, .evolutionary-report .text-center { break-inside: avoid; }
        .evolutionary-report button { display: none !important; }
      }`}</style>
      <div className="evolutionary-brand hidden">
        <div className="evolutionary-brand-banner rounded-lg bg-[#0B0D14] p-4">
          <img
            src="/brand/full-signature.svg"
            alt="Cosmic Dossier: The architecture of who you are."
            className="mx-auto h-32 w-full object-contain"
          />
        </div>
        <h1 className="mt-4 font-display text-3xl text-gold">
          Evolutionary Personality &amp; Clinical Distress Inventory
        </h1>
        <p className="mt-2 text-sm">
          120 questions · 15 personality styles · 4 distress domains · 3 evolutionary polarities
        </p>
        <p className="mt-2 text-sm">Educational self-discovery report · Not a clinical diagnosis</p>
      </div>
      <header className="panel space-y-3 p-6">
        <p className="text-sm uppercase tracking-widest text-gold">Your personality dossier</p>
        <h2 className="font-display text-3xl text-gold">
          {styles.length === 1
            ? labels[styles[0]!]
            : styles.length === 15
              ? "No single leading style"
              : "Shared leading styles"}
        </h2>
        {styles.length > 1 && styles.length < 15 && (
          <p>{styles.map((id) => labels[id]).join(" · ")}</p>
        )}
        {styles.length === 1 && (
          <p>
            {scaleInterpretations[styles[0]!].strengths}.{" "}
            {scaleInterpretations[styles[0]!].blindSpots}
          </p>
        )}
        <p className="text-sm text-muted-foreground">
          Leading means highest relative score, not necessarily an elevated pattern.
        </p>
        <p className="text-sm">{preview.referenceNotice}</p>
      </header>
      <section className="panel space-y-2 p-6">
        <h2 className="font-display text-xl text-gold">Response quality</h2>
        <p>{preview.validity.status}</p>
        <p>
          Pair differences: {preview.validity.inconsistency} / 24 · Impression management:{" "}
          {preview.validity.impression} / 40 · Unusual endorsements: {preview.validity.infrequency}{" "}
          / 6
        </p>
        <p className="text-sm text-muted-foreground">
          These exploratory indicators cannot establish dishonesty, invalidity or clinical
          reliability.
        </p>
      </section>
      {preview.showSupport && (
        <aside className="rounded-lg border border-border p-5" aria-label="Support resources">
          <h2 className="font-display text-xl text-gold">Support is available</h2>
          <p>
            Your responses suggest recent distress worth discussing with a qualified professional.
            This score does not establish a crisis or diagnosis. If you need immediate emotional
            support in the US, call or text{" "}
            <a className="underline" href="tel:988">
              988
            </a>{" "}
            or visit{" "}
            <a className="underline" href="https://988lifeline.org/">
              988 Lifeline
            </a>
            . If you are in immediate danger, call emergency services. Outside the US, contact your
            local crisis service.
          </p>
        </aside>
      )}
      {!full ? (
        <section className="panel space-y-3 p-6">
          <h2 className="font-display text-2xl text-gold">Explore your complete profile</h2>
          <p>
            Unlock 15 personality scores, four recent distress scores, three polarity contrasts and
            detailed interpretations for a one-time $4 purchase.
          </p>
        </section>
      ) : (
        <>
          <button
            className="rounded-full border border-border px-5 py-2 print:hidden"
            onClick={() => window.print()}
          >
            Print / Save as PDF
          </button>
          <section className="panel space-y-3 p-6 print:hidden">
            <h2 className="font-display text-xl text-gold">My Dossier</h2>
            <p className="text-sm text-muted-foreground">
              Optional: temporarily add your scored summary to the primary dossier in this browser
              tab. Raw answers are not copied. The summary and derived dossier narrative are not
              saved to persistent browser storage. After refreshing or closing the tab, add your
              results again from your purchased report at no additional cost. Anyone with access to
              the open tab or exported PDFs may read them. Signing out removes the temporary
              summary.
            </p>
            <button
              type="button"
              className="rounded-full border border-border px-5 py-2"
              onClick={async () => {
                if (
                  !window.confirm(
                    "Temporarily add these sensitive scores to the primary dossier in this tab?",
                  )
                )
                  return;
                const account = await getAccount().catch(() => null);
                if (!account?.accountId || account.accountId !== report.accountId) {
                  window.alert(
                    "Account verification failed. Reopen your assessment before adding it to your dossier.",
                  );
                  return;
                }
                const accountId = account.accountId;
                setSession((s) => ({
                  ...s,
                  p1: {
                    ...s.p1,
                    evolutionary: {
                      accountId,
                      personality: Object.fromEntries(full.personality.map((v) => [v.id, v.t])),
                      distress: Object.fromEntries(full.distress.map((v) => [v.id, v.t])),
                      polarities: Object.fromEntries(
                        full.polarities.map((v) => [v.id, v.difference]),
                      ),
                      flagged,
                    },
                  },
                }));
              }}
            >
              Add to My Dossier
            </button>
            {session.p1.evolutionary && (
              <>
                <p role="status" className="text-sm">
                  An evolutionary summary is temporarily included in this tab's primary dossier.
                </p>
                <button
                  type="button"
                  className="rounded-full border border-border px-5 py-2"
                  onClick={() =>
                    setSession((s) => ({ ...s, p1: { ...s.p1, evolutionary: undefined } }))
                  }
                >
                  Remove from My Dossier
                </button>
              </>
            )}
          </section>
          <section className="panel space-y-4 p-6">
            <h2 className="font-display text-2xl text-gold">Personality profile</h2>
            <p className="text-sm">
              Provisional T-scores · reference range 45 to below 60 · attainable range approximately
              29.8 to 77.4.
            </p>
            {full.personality.map((s) => (
              <div key={s.id} className="space-y-1">
                <div className="flex flex-wrap justify-between gap-2">
                  <span>{labels[s.id]}</span>
                  <span>
                    {s.t.toFixed(1)} · {bandLabel(s.band)}
                  </span>
                </div>
                <div
                  role="meter"
                  aria-label={labels[s.id]}
                  aria-valuemin={20}
                  aria-valuemax={85}
                  aria-valuenow={s.t}
                  className="h-2 rounded-full bg-muted"
                >
                  <div
                    className="h-2 rounded-full bg-primary"
                    style={{ width: ((s.t - 20) / 65) * 100 + "%" }}
                  />
                </div>
              </div>
            ))}
          </section>
          <section className="panel space-y-4 p-6">
            <h2 className="font-display text-2xl text-gold">Recent distress</h2>
            <p className="text-sm">
              Self-reported experiences over the past two weeks, not diagnostic screening
              thresholds.
            </p>
            <div className="grid gap-4 sm:grid-cols-2">
              {full.distress.map((s) => (
                <div key={s.id} className="rounded-lg border border-border p-4 text-center">
                  <svg
                    viewBox="0 0 120 75"
                    className="mx-auto w-36"
                    role="img"
                    aria-label={labels[s.id] + ": " + s.t.toFixed(1)}
                  >
                    <path
                      d="M10 65 A50 50 0 0 1 110 65"
                      fill="none"
                      stroke="currentColor"
                      opacity=".15"
                      strokeWidth="8"
                    />
                    <path
                      d="M10 65 A50 50 0 0 1 110 65"
                      fill="none"
                      stroke="currentColor"
                      className="text-gold"
                      strokeWidth="8"
                      pathLength="100"
                      strokeDasharray={((s.t - 20) / 65) * 100 + " 100"}
                    />
                    <text x="60" y="60" textAnchor="middle" fill="currentColor" fontSize="22">
                      {s.t.toFixed(1)}
                    </text>
                  </svg>
                  <h3>{labels[s.id]}</h3>
                  <p className="text-sm">
                    {s.t < 45
                      ? "Low relative distress"
                      : s.t < 60
                        ? "Reference range"
                        : s.t < 70
                          ? "Elevated relative distress"
                          : "Prominent relative distress"}
                  </p>
                  <p className="mt-2 text-sm">{scaleInterpretations[s.id].blindSpots}</p>
                </div>
              ))}
            </div>
          </section>
          <section className="panel space-y-5 p-6">
            <h2 className="font-display text-2xl text-gold">Evolutionary polarities</h2>
            {full.polarities.map((p) => (
              <div key={p.id} className="space-y-2">
                <div className="flex justify-between">
                  <span>
                    {axes[p.id][0]} · {p.negativeMean.toFixed(1)}
                  </span>
                  <span>
                    {axes[p.id][1]} · {p.positiveMean.toFixed(1)}
                  </span>
                </div>
                <div className="relative h-3 rounded-full bg-muted">
                  <div className="absolute left-1/2 h-3 w-px bg-foreground" />
                  <div
                    className="absolute top-0 h-3 w-3 -translate-x-1/2 rounded-full bg-primary"
                    style={{ left: 50 + (p.difference / 130) * 100 + "%" }}
                  />
                </div>
                <p>Difference: {p.difference.toFixed(1)}</p>
                <p>
                  {Math.abs(p.difference) < 0.01
                    ? polarityInterpretations[p.id].balance
                    : p.difference > 0
                      ? polarityInterpretations[p.id].positive
                      : polarityInterpretations[p.id].negative}
                </p>
                <p className="text-sm text-muted-foreground">
                  {polarityInterpretations[p.id].example}
                </p>
              </div>
            ))}
          </section>
          <section className="panel space-y-3 p-6">
            <h2 className="font-display text-2xl text-gold">Integrated reflection</h2>
            {flagged && (
              <p>
                Response-quality indicators suggest caution. Treat the following as tentative
                reflection prompts rather than firm conclusions.
              </p>
            )}
            <h3 className="font-medium text-gold">Personality configuration</h3>
            <p>
              {prominent.length
                ? "The most prominent reference patterns are " +
                  prominent.map((s) => labels[s.id]).join(", ") +
                  "."
                : elevated.length
                  ? "Relatively elevated patterns include " +
                    elevated.map((s) => labels[s.id]).join(", ") +
                    "."
                  : "No personality pattern reaches the exploratory elevated band."}{" "}
              These are relative descriptions, not personality disorder classifications.
            </p>
            <h3 className="font-medium text-gold">Interpersonal tendencies</h3>
            <p>
              {has("aloof") && has("reticent")
                ? "Detachment and apprehension together invite reflection on whether solitude reflects preference, anticipated rejection, or both. Wanting distance and wanting connection can coexist."
                : has("reticent")
                  ? "Apprehension may make social uncertainty especially salient."
                  : has("accommodating") || has("self_sacrificing")
                    ? "Accommodation may support cooperation while making it harder to express personal needs."
                    : "Consider how your highest relative styles influence closeness, boundaries and communication."}{" "}
              This inventory does not measure attachment classification.
            </p>
            <h3 className="font-medium text-gold">Protective strategies</h3>
            <p>
              {has("vigilant") && has("pessimistic")
                ? "Guardedness and anticipation of setbacks may support preparation, but could also make ambiguous situations feel more threatening. Check whether expectations are supported by current evidence."
                : has("vigilant")
                  ? "Attention to possible risks may help protect boundaries; consider when additional evidence would change your interpretation."
                  : has("conscientious")
                    ? "Structure and preparation may help manage uncertainty; consider when flexibility would be useful."
                    : "Reflect on which habits help you manage uncertainty and when those habits become costly."}
            </p>
            <h3 className="font-medium text-gold">Motivational orientation</h3>
            {strongestAxis && (
              <p>
                {Math.abs(strongestAxis.difference) < 0.01
                  ? "The paired orientations are similar in this profile."
                  : "The largest relative polarity contrast favors " +
                    axes[strongestAxis.id][strongestAxis.difference > 0 ? 1 : 0] +
                    ". " +
                    (strongestAxis.difference > 0
                      ? polarityInterpretations[strongestAxis.id].positive
                      : polarityInterpretations[strongestAxis.id].negative)}{" "}
                Similar means do not establish flexibility or health.
              </p>
            )}
            <h3 className="font-medium text-gold">Recent experiences</h3>
            <p>
              {distress.length
                ? "Recent relative distress is elevated in " +
                  distress.map((s) => labels[s.id]).join(", ") +
                  ". Consider whether recent circumstances influence how enduring tendencies are expressed."
                : "No recent distress domain reaches the exploratory elevated band; this does not rule out difficulties."}{" "}
              These scores describe the past two weeks and cannot establish a diagnosis or causal
              relationship.
            </p>
            <h3 className="font-medium text-gold">Adaptive capacities and growth</h3>
            <p>
              {ranked
                .slice(0, 3)
                .map((s) => labels[s.id] + ": " + scaleInterpretations[s.id].strengths)
                .join("; ")}
              . Choose one relevant tendency and observe when it helps, when it costs you something,
              and what a small alternative response might look like.
            </p>
          </section>
          <section className="panel space-y-5 p-6">
            <h2 className="font-display text-2xl text-gold">Detailed style interpretations</h2>
            {ranked.map((s) => (
              <div key={s.id} className="border-b border-border pb-4">
                <h3 className="font-medium text-gold">
                  {labels[s.id]} · {s.t.toFixed(1)}
                </h3>
                <p>Potential adaptive qualities: {scaleInterpretations[s.id].strengths}.</p>
                <p>Potential difficulties: {scaleInterpretations[s.id].blindSpots}</p>
                <p>Reflection example: {scaleInterpretations[s.id].example}</p>
              </div>
            ))}
          </section>
        </>
      )}
      <footer className="text-sm text-muted-foreground">
        Conceptualized around evolutionary personality polarity theory using public-domain IPIP and
        DSM-5 trait constructs. Not affiliated with or endorsed by Pearson Assessments. Educational
        self-discovery tool, not a clinical diagnosis. Items are original, not validated IPIP
        scales; reference parameters are hypothetical.
      </footer>
    </article>
  );
}
