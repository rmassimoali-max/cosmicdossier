import { CompleteDossierLink } from "@/components/cosmic/CompleteDossierLink";
import { notifyDossierAccessChanged } from "@/lib/unlock";
import { getCurrentAccount } from "@/lib/auth.functions";
import { evolutionarySignInPath } from "@/lib/sign-in-destination";
import { useCallback, useEffect, useRef, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { loadStripe } from "@stripe/stripe-js";
import { EmbeddedCheckout, EmbeddedCheckoutProvider } from "@stripe/react-stripe-js";
import {
  beginEvolutionary,
  saveEvolutionary,
  finishEvolutionary,
  evolutionaryReport,
  startEvolutionaryCheckout,
  confirmEvolutionaryCheckout,
} from "@/lib/assessments/evolutionary/assessment.functions";
import { EvolutionaryResults } from "./EvolutionaryResults";
import { EvolutionaryEducation } from "./EvolutionaryEducation";
import { EvolutionaryPreview } from "./EvolutionaryPreview";

type Session = Awaited<ReturnType<typeof beginEvolutionary>>;
type Report = Awaited<ReturnType<typeof evolutionaryReport>>;
type Answers = Record<string, number>;
export function EvolutionaryAssessment() {
  const getAccount = useServerFn(getCurrentAccount);
  const begin = useServerFn(beginEvolutionary);
  const save = useServerFn(saveEvolutionary);
  const finish = useServerFn(finishEvolutionary);
  const read = useServerFn(evolutionaryReport);
  const checkout = useServerFn(startEvolutionaryCheckout);
  const confirm = useServerFn(confirmEvolutionaryCheckout);
  const [accountStatus, setAccountStatus] = useState<
    "checking" | "signed-in" | "signed-out" | "error"
  >("checking");
  const [accountCheck, setAccountCheck] = useState(0);
  const [session, setSession] = useState<Session | null>(null);
  const [report, setReport] = useState<Report>(null);
  const [answers, setAnswers] = useState<Answers>({});
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [status, setStatus] = useState("");
  const [payment, setPayment] = useState<{
    sessionId: string;
    clientSecret: string;
    stripe: ReturnType<typeof loadStripe>;
  } | null>(null);
  const lock = useRef(false);
  const latest = useRef<Session | null>(null);
  const values = useRef<Answers>({});
  const dirty = useRef(false);
  const autosaveFailed = useRef(false);
  const accept = useCallback((s: Session) => {
    latest.current = s;
    setSession(s);
  }, []);
  const run = useCallback(async (action: () => Promise<void>) => {
    if (lock.current) return;
    lock.current = true;
    setBusy(true);
    setError("");
    try {
      await action();
    } catch {
      setError(
        "Unable to complete this request. Please check your connection or sign in again, then retry.",
      );
    } finally {
      lock.current = false;
      setBusy(false);
    }
  }, []);
  const persist = useCallback(
    async (pageIndex?: number) => {
      const s = latest.current;
      if (!s || s.attempt.submitted) throw new Error("No active attempt.");
      const snapshot = values.current;
      const attempt = await save({
        data: {
          revision: s.attempt.revision,
          pageIndex: pageIndex ?? s.attempt.pageIndex,
          responses: snapshot,
        },
      });
      accept({ ...s, attempt });
      autosaveFailed.current = false;
      dirty.current = values.current !== snapshot;
      setStatus(dirty.current ? "Unsaved changes" : "Saved to account");
      return attempt;
    },
    [save, accept],
  );
  useEffect(() => {
    if (!session || session.attempt.submitted || !dirty.current || busy || autosaveFailed.current)
      return;
    const timer = setTimeout(() => {
      void run(async () => {
        try {
          await persist();
        } catch (error) {
          autosaveFailed.current = true;
          setStatus("Not saved. Retry using Save progress.");
          throw error;
        }
      });
    }, 1200);
    return () => clearTimeout(timer);
  }, [answers, session, busy, persist, run]);
  useEffect(() => {
    let active = true;
    void getAccount()
      .then(({ accountId }) => {
        if (active) setAccountStatus(accountId ? "signed-in" : "signed-out");
      })
      .catch(() => {
        if (active) setAccountStatus("error");
      });
    return () => {
      active = false;
    };
  }, [getAccount, accountCheck]);
  const start = () =>
    accountStatus === "signed-in" &&
    run(async () => {
      const s = await begin();
      values.current = s.attempt.responses;
      setAnswers(values.current);
      dirty.current = false;
      accept(s);
      if (s.attempt.submitted) setReport(await read());
    });
  const choose = (id: string, value: number) => {
    if (lock.current) return;
    values.current = { ...values.current, [id]: value };
    setAnswers(values.current);
    dirty.current = true;
    autosaveFailed.current = false;
    setStatus("Unsaved changes");
  };
  const page = session?.attempt.pageIndex ?? 0;
  const questions = session?.questions.slice(page * 10, page * 10 + 10) ?? [];
  const complete = questions.length === 10 && questions.every((q) => answers[q.id] !== undefined);
  const move = (index: number) =>
    run(async () => {
      await persist(index);
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  const submit = () =>
    run(async () => {
      const a = await persist();
      let result: Report;
      try {
        result = await finish({ data: { revision: a.revision } });
      } catch {
        const recovered = await begin();
        accept(recovered);
        if (!recovered.attempt.submitted) throw new Error("Submission not confirmed.");
        result = await read();
      }
      const current = latest.current;
      if (current && result) {
        accept({ ...current, attempt: { ...current.attempt, submitted: true } });
        dirty.current = false;
      }
      if (!result) throw new Error("Report unavailable.");
      setReport(result);
      if (result.paid) notifyDossierAccessChanged(true);
      window.scrollTo(0, 0);
    });
  const unlock = () =>
    run(async () => {
      const p = await checkout();
      if (p.alreadyPaid) {
        setReport(await read());
        notifyDossierAccessChanged(true);
        return;
      }
      setPayment({
        sessionId: p.sessionId,
        clientSecret: p.clientSecret,
        stripe: loadStripe(p.publishableKey),
      });
    });
  const verify = () =>
    run(async () => {
      if (!payment) return;
      const result = await confirm({ data: { sessionId: payment.sessionId } });
      if (!result?.paid) throw new Error("Payment not verified.");
      setReport(result);
      setPayment(null);
      notifyDossierAccessChanged(true);
    });
  return (
    <main className="mx-auto max-w-4xl px-5 py-24">
      <h1 className="font-display text-4xl text-gold">
        Evolutionary Personality &amp; Clinical Distress Inventory
      </h1>
      <p className="mt-4 text-muted-foreground">
        120 questions · 15 personality styles · 4 distress domains · 3 evolutionary polarities
      </p>
      <p className="mt-3 text-sm text-muted-foreground">
        Original educational items and hypothetical reference parameters, not validated clinical
        norms. This inventory is not a diagnosis.
      </p>
      {report ? (
        <section className="mt-6 space-y-5">
          <EvolutionaryResults report={report} />
          {report.verificationUnavailable && (
            <div role="status" className="panel space-y-3 p-4">
              <p>
                Payment verification is temporarily unavailable. Your assessment is saved. Do not
                purchase again.
              </p>
              <button disabled={busy} onClick={() => void run(async () => setReport(await read()))}>
                Retry payment verification
              </button>
            </div>
          )}
          {!report.paid && !report.verificationUnavailable && !payment && <EvolutionaryPreview />}
          {!report.paid && !report.verificationUnavailable && (
            <button
              disabled={busy}
              onClick={() => void unlock()}
              className="rounded-full bg-primary px-6 py-3 text-primary-foreground"
            >
              Unlock full report ($4.00)
            </button>
          )}
          {!report.paid && !report.verificationUnavailable && !busy && !payment && (
            <CompleteDossierLink />
          )}
          {payment && (
            <>
              <EmbeddedCheckoutProvider
                stripe={payment.stripe}
                options={{ clientSecret: payment.clientSecret, onComplete: () => void verify() }}
              >
                <EmbeddedCheckout />
              </EmbeddedCheckoutProvider>
              <button disabled={busy} onClick={() => void verify()}>
                Verify completed payment
              </button>
            </>
          )}
        </section>
      ) : !session || session.attempt.submitted ? (
        <section className="panel mt-6 space-y-4 p-6">
          <p>
            Complete the inventory for free. Your primary style and response-quality preview are
            free; the detailed report is an optional one-time purchase.
          </p>
          <p>
            A free account is required to begin the inventory and save your progress. Responses may
            contain sensitive personal information. Once unlocked, your scored summary is
            automatically included in your primary unlocked dossier. Raw answers are not copied into
            the dossier.
          </p>
          {accountStatus === "signed-in" ? (
            <button
              disabled={busy}
              onClick={() => void start()}
              className="rounded-full bg-primary px-6 py-3 text-primary-foreground"
            >
              {busy ? "Opening assessment…" : "Begin / Resume free assessment"}
            </button>
          ) : (
            <div className="space-y-3">
              <a
                href={evolutionarySignInPath}
                className="inline-block rounded-full bg-primary px-6 py-3 text-primary-foreground"
              >
                Sign in or create a free account to begin
              </a>
              {accountStatus === "checking" && (
                <p role="status" className="text-sm text-muted-foreground">
                  Checking your account…
                </p>
              )}
              {accountStatus === "error" && (
                <div role="alert" className="space-y-2 text-sm text-destructive">
                  <p>Unable to check your account. Please try again or sign in.</p>
                  <button
                    type="button"
                    className="text-primary underline"
                    onClick={() => {
                      setAccountStatus("checking");
                      setAccountCheck((check) => check + 1);
                    }}
                  >
                    Retry account check
                  </button>
                </div>
              )}
            </div>
          )}
          {error && (
            <div role="alert" className="space-y-2 text-sm text-destructive">
              <p>{error}</p>
              <a href={evolutionarySignInPath} className="block text-primary underline">
                Sign in again
              </a>
            </div>
          )}
          <EvolutionaryPreview />
        </section>
      ) : (
        <section className="mt-6">
          <p>
            Page {page + 1} of 12 · {Object.keys(answers).length} of 120 answered
          </p>
          <progress
            aria-label="Assessment progress"
            className="w-full"
            max={120}
            value={Object.keys(answers).length}
          />
          <p role="status" className="text-sm text-muted-foreground">
            {busy ? "Working…" : status}
          </p>
          <p className="my-4 text-sm">
            Answer according to the wording of each statement, including any stated timeframe.
          </p>
          {questions.map((q, i) => (
            <fieldset key={q.id} disabled={busy} className="panel my-4 p-5">
              <legend className="px-2 font-medium">
                {page * 10 + i + 1}. {q.text}
              </legend>
              <div className="grid gap-2 sm:grid-cols-5">
                {session.options.map((o) => (
                  <label
                    key={o.value}
                    className="flex cursor-pointer items-center gap-2 rounded-lg border border-border p-3 text-sm"
                  >
                    <input
                      type="radio"
                      name={q.id}
                      checked={answers[q.id] === o.value}
                      onChange={() => choose(q.id, o.value)}
                    />
                    {o.label}
                  </label>
                ))}
              </div>
            </fieldset>
          ))}
          <div className="flex flex-wrap gap-4">
            <button disabled={busy || page === 0} onClick={() => void move(page - 1)}>
              Previous
            </button>
            <button
              disabled={busy}
              onClick={() =>
                void run(async () => {
                  await persist();
                })
              }
            >
              Save progress
            </button>
            {page < 11 ? (
              <button
                disabled={busy || !complete}
                onClick={() => void move(page + 1)}
                className="rounded-full bg-primary px-5 py-2 text-primary-foreground"
              >
                Next page
              </button>
            ) : (
              <button
                disabled={busy || !complete || Object.keys(answers).length !== 120}
                onClick={() => void submit()}
                className="rounded-full bg-primary px-5 py-2 text-primary-foreground"
              >
                Submit assessment
              </button>
            )}
          </div>
        </section>
      )}
      {!report && (!session || session.attempt.submitted) && <EvolutionaryEducation />}
      {error && (report || (session && !session.attempt.submitted)) && (
        <p role="alert" className="mt-4 text-destructive">
          {error}
        </p>
      )}
    </main>
  );
}
