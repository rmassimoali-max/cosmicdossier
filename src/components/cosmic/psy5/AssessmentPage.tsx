import { CompleteDossierLink } from "@/components/cosmic/CompleteDossierLink";
import { notifyDossierAccessChanged } from "@/lib/unlock";
import { useEffect, useRef, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { loadStripe } from "@stripe/stripe-js";
import { EmbeddedCheckout, EmbeddedCheckoutProvider } from "@stripe/react-stripe-js";
import {
  assessmentAvailability,
  assessmentStatus,
  startAssessmentCheckout,
  confirmAssessmentCheckout,
  beginAssessment,
  getAssessmentQuestions,
  saveAssessment,
  finishAssessment,
} from "@/lib/assessments/comprehensive-psy5/assessment.functions";
import type { Attempt } from "@/lib/assessments/comprehensive-psy5/storage.server";
import type {
  Responses,
  scoreAssessment,
} from "@/lib/assessments/comprehensive-psy5/scoringEngine";

import {
  domains,
  scoreAssessment as scoreFixture,
  type Item,
  type Pair,
} from "@/lib/assessments/comprehensive-psy5/scoringEngine";

export const attribution =
  "Scientific Attribution: This assessment utilizes items from the public-domain International Personality Item Pool (IPIP) CAT-PD-SF v1.1 (Simms et al., 2011; Goldberg, 1999; Goldberg et al., 2006), organized within the Personality Psychopathology Five (PSY-5) dimensional trait framework (Harkness & McNulty, 1994).";
export const disclaimer =
  "Disclaimer: This inventory measures dimensional personality traits for educational and self-reflection purposes only and is not a clinical, psychiatric, or medical diagnostic instrument.";
const options = [
  "Very Inaccurate",
  "Moderately Inaccurate",
  "Neither Accurate nor Inaccurate",
  "Moderately Accurate",
  "Very Accurate",
];
type Result = ReturnType<typeof scoreAssessment>;
type Question = { id: string; text: string };
const backupKey = (a: Attempt) => "cosmic:psy5:" + a.user_id + ":" + a.id;
function backup(a: Attempt, responses: Responses) {
  try {
    localStorage.setItem(backupKey(a), JSON.stringify({ revision: a.revision, responses }));
  } catch {
    /* storage unavailable */
  }
}
function clearBackup(a: Attempt) {
  try {
    localStorage.removeItem(backupKey(a));
  } catch {
    /* storage unavailable */
  }
}
function restore(a: Attempt): Responses {
  try {
    const raw = localStorage.getItem(backupKey(a));
    if (raw) {
      const saved = JSON.parse(raw) as { revision: number; responses: Responses };
      if (
        saved.revision === a.revision &&
        saved.responses &&
        Object.entries(saved.responses).every(
          ([id, v]) =>
            /^(cat_pd_[0-9]{3}|validity_v1_0[1-4])$/.test(id) &&
            Number.isInteger(v) &&
            v >= 1 &&
            v <= 5,
        )
      )
        return saved.responses;
    }
  } catch {
    /* invalid backup */
  }
  return a.responses;
}
export function AssessmentPage({
  onResult,
}: {
  onResult: (result: Result, synthetic?: boolean) => void;
}) {
  const availability = useServerFn(assessmentAvailability);
  const status = useServerFn(assessmentStatus);
  const checkout = useServerFn(startAssessmentCheckout);
  const confirm = useServerFn(confirmAssessmentCheckout);
  const begin = useServerFn(beginAssessment);
  const questions = useServerFn(getAssessmentQuestions);
  const save = useServerFn(saveAssessment);
  const finish = useServerFn(finishAssessment);
  const [available, setAvailable] = useState(false);
  const [paid, setPaid] = useState(false);
  const [signedIn, setSignedIn] = useState(false);
  const [checking, setChecking] = useState(true);
  const [attempt, setAttempt] = useState<Attempt | null>(null);
  const [responses, setResponses] = useState<Responses>({});
  const [items, setItems] = useState<Question[]>([]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [saveStatus, setSaveStatus] = useState("");
  const [payment, setPayment] = useState<{
    sessionId: string;
    clientSecret: string;
    stripe: ReturnType<typeof loadStripe>;
  } | null>(null);
  const latest = useRef<Attempt | null>(null);
  const answers = useRef<Responses>({});
  const lock = useRef(false);
  const dirty = useRef(false);
  const accept = (a: Attempt, values = a.responses) => {
    latest.current = a;
    answers.current = values;
    setAttempt(a);
    setResponses(values);
  };
  const openAttempt = async (a: Attempt) => {
    if (a.result) {
      clearBackup(a);
      onResult(a.result);
      return;
    }
    const restored = restore(a);
    accept(a, restored);
    dirty.current = JSON.stringify(restored) !== JSON.stringify(a.responses);
    setItems(await questions({ data: { id: a.id, pageIndex: a.page_index } }));
  };
  useEffect(() => {
    let active = true;
    void availability()
      .then(async (result) => {
        if (!active) return;
        setAvailable(result.available);
        if (!result.available) return;
        try {
          const state = await status();
          if (!active) return;
          setSignedIn(true);
          setPaid(state.paid);
          if (state.paid && state.attempt?.result) {
            clearBackup(state.attempt);
            onResult(state.attempt.result);
          }
        } catch {
          /* signed-out visitors may view the landing page */
        }
      })
      .catch(() => {
        if (active) setError("Assessment unavailable.");
      })
      .finally(() => {
        if (active) setChecking(false);
      });
    return () => {
      active = false;
    };
  }, [availability, status, onResult]);
  async function persist(pageIndex?: number) {
    const a = latest.current;
    if (!a || lock.current) return false;
    lock.current = true;
    const snapshot = answers.current;
    try {
      const updated = await save({
        data: {
          id: a.id,
          revision: a.revision,
          pageIndex: pageIndex ?? a.page_index,
          responses: snapshot,
        },
      });
      latest.current = updated;
      setAttempt(updated);
      dirty.current = answers.current !== snapshot;
      if (dirty.current) backup(updated, answers.current);
      else clearBackup(updated);
      setSaveStatus(dirty.current ? "Saving…" : "Saved");
      return true;
    } catch {
      setSaveStatus("Not saved. Retry before continuing.");
      return false;
    } finally {
      lock.current = false;
    }
  }
  useEffect(() => {
    if (!attempt || !dirty.current || busy) return;
    const timer = setTimeout(() => {
      void persist();
    }, 1200);
    return () => clearTimeout(timer);
  }, [responses, attempt, busy]);
  async function run(action: () => Promise<void>) {
    if (busy || lock.current) return;
    setBusy(true);
    setError("");
    try {
      await action();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Please try again.");
    } finally {
      setBusy(false);
    }
  }
  const startPayment = () =>
    run(async () => {
      const result = await checkout();
      if (result.alreadyPaid) {
        setPaid(true);
        notifyDossierAccessChanged(true);
        return;
      }
      setPayment({
        sessionId: result.sessionId,
        clientSecret: result.clientSecret,
        stripe: loadStripe(result.publishableKey),
      });
    });
  const complete = () =>
    run(async () => {
      if (!payment) return;
      await confirm({ data: { sessionId: payment.sessionId } });
      setPayment(null);
      setPaid(true);
      notifyDossierAccessChanged(true);
    });
  const choose = (id: string, value: number) => {
    if (busy) return;
    const next = { ...answers.current, [id]: value };
    answers.current = next;
    setResponses(next);
    dirty.current = true;
    setSaveStatus("Saving…");
    if (latest.current) backup(latest.current, next);
  };
  const completePage = items.length > 0 && items.every((item) => responses[item.id] !== undefined);
  const navigate = (index: number) =>
    run(async () => {
      if (!(await persist(index))) throw new Error("Save failed. Please retry.");
      const a = latest.current!;
      setItems(await questions({ data: { id: a.id, pageIndex: index } }));
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  const submit = () =>
    run(async () => {
      if (!(await persist())) throw new Error("Save failed. Please retry.");
      const a = latest.current!;
      const result = await finish({ data: { id: a.id, revision: a.revision } });
      clearBackup(a);
      onResult(result);
    });
  return (
    <main className="mx-auto max-w-4xl px-5 py-24">
      <h1 className="font-display text-4xl text-gold">
        Comprehensive 5-Domain Personality &amp; Trait Inventory (216-Item Full Version)
      </h1>
      {import.meta.env.DEV && (
        <button
          type="button"
          className="my-4 rounded border border-border px-4 py-2"
          onClick={() => {
            const items: Item[] = Object.values(domains).flatMap((group) =>
              Object.entries(group).flatMap(([scale, count]) =>
                Array.from({ length: count }, (_, i): Item => ({
                  id: scale + "-" + i,
                  scale,
                  key: "+",
                })),
              ),
            );
            const pairs: Pair[] = Array.from({ length: 8 }, (_, i) => ({
              a: items[i * 2]!.id,
              b: items[i * 2 + 1]!.id,
              reverseA: false,
              reverseB: false,
            }));
            for (let i = 0; i < 4; i++) items.push({ id: "fixture-validity-" + i, validity: true });
            const values = Object.fromEntries(
              items.map((item, i) => [
                item.id,
                "validity" in item ? 1 : 1 + ((Math.floor(i / 6) + (i % 2)) % 5),
              ]),
            );
            onResult(scoreFixture(items, pairs, values, 1000, 601000), true);
          }}
        >
          DEV ONLY: Preview synthetic PSY-5 report
        </button>
      )}
      {checking ? (
        <p role="status" className="mt-6 text-muted-foreground">
          Loading assessment…
        </p>
      ) : !attempt ? (
        <section className="panel mt-6 p-6 space-y-5">
          <p>
            An in-depth, scientifically grounded 33-scale psychological trait profile modeled on the
            PSY-5 framework.
          </p>
          <p>
            216 trait questions, four response validity checks, five domains and a detailed
            printable profile.
          </p>
          <div aria-label="Sample trait result">
            <p>Sample: Affective Lability · 65% · Elevated</p>
            <progress className="w-full" max={100} value={65} />
          </div>
          <p className="text-sm text-muted-foreground">{attribution}</p>
          <p className="text-sm text-muted-foreground">{disclaimer}</p>
          {paid ? (
            <button
              disabled={busy || !available}
              onClick={() => void run(async () => openAttempt(await begin()))}
              className="rounded-full bg-primary px-6 py-3 text-primary-foreground"
            >
              Begin / Resume Assessment
            </button>
          ) : (
            <button
              disabled={busy || !available}
              onClick={() => void startPayment()}
              className="rounded-full bg-primary px-6 py-3 text-primary-foreground"
            >
              Unlock Full Assessment ($4.00)
            </button>
          )}
          {!paid && !busy && !payment && <CompleteDossierLink />}
          {!paid && !signedIn && (
            <a className="block text-primary" href="/sign-in">
              Sign in / Create account
            </a>
          )}
          {payment && (
            <EmbeddedCheckoutProvider
              stripe={payment.stripe}
              options={{ clientSecret: payment.clientSecret, onComplete: () => void complete() }}
            >
              <EmbeddedCheckout />
            </EmbeddedCheckoutProvider>
          )}
        </section>
      ) : (
        <section className="mt-6">
          <p>
            Page {attempt.page_index + 1} of 12 · {Object.keys(responses).length} of 220 answered
          </p>
          <progress className="w-full" max={220} value={Object.keys(responses).length} />
          <p role="status" className="text-sm text-muted-foreground">
            {saveStatus}
          </p>
          {items.map((item, index) => (
            <fieldset key={item.id} disabled={busy} className="panel my-4 p-5">
              <legend className="px-2 font-medium">
                {index + 1}. {item.text}
              </legend>
              <div className="grid gap-2 sm:grid-cols-5">
                {options.map((label, i) => (
                  <label
                    key={label}
                    className="flex cursor-pointer items-center gap-2 rounded-lg border border-border p-3 text-sm"
                  >
                    <input
                      type="radio"
                      name={item.id}
                      checked={responses[item.id] === i + 1}
                      onChange={() => choose(item.id, i + 1)}
                    />
                    {label}
                  </label>
                ))}
              </div>
            </fieldset>
          ))}
          <div className="flex flex-wrap gap-3">
            <button
              disabled={busy || attempt.page_index === 0}
              onClick={() => void navigate(attempt.page_index - 1)}
            >
              Previous
            </button>
            <button
              disabled={busy}
              onClick={() =>
                void run(async () => {
                  if (!(await persist())) throw new Error("Save failed.");
                })
              }
            >
              Save progress
            </button>
            {attempt.page_index < 11 ? (
              <button
                disabled={busy || !completePage}
                onClick={() => void navigate(attempt.page_index + 1)}
                className="rounded-full bg-primary px-5 py-2 text-primary-foreground"
              >
                Next page
              </button>
            ) : (
              <button
                disabled={busy || !completePage || Object.keys(responses).length !== 220}
                onClick={() => void submit()}
                className="rounded-full bg-primary px-5 py-2 text-primary-foreground"
              >
                Submit assessment
              </button>
            )}
          </div>
        </section>
      )}
      {error && (
        <p role="alert" className="mt-4 text-destructive">
          {error}
        </p>
      )}
    </main>
  );
}
