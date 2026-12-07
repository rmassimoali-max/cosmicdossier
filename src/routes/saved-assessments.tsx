import { createFileRoute, Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useEffect, useState } from "react";
import { deleteSavedAssessment, listSavedAssessments } from "@/lib/saved-assessments.functions";
import { getCurrentAccount } from "@/lib/auth.functions";
import { canGenerateDossier, setSession, useSession } from "@/lib/session";
import { testBySlug } from "@/lib/tests";
import { saveAssessmentSchema } from "@/lib/saved-assessments-validation";

export const Route = createFileRoute("/saved-assessments")({
  head: () => ({
    meta: [
      { title: "Saved Assessments | Cosmic Dossier" },
      { name: "robots", content: "noindex, nofollow, noarchive" },
    ],
  }),
  component: SavedAssessmentsPage,
});

type SavedAssessment = Awaited<ReturnType<typeof listSavedAssessments>>[number];

function darkTriadSource(item: SavedAssessment) {
  if (item.assessment_slug !== "dark-triad") return undefined;
  return item.display_label === "Dark Triad (SD3 · 27 items)"
    ? "Short Dark Triad (SD3) · 27 items"
    : "Legacy Dark Triad · inventory not confirmed";
}

function SavedAssessmentsPage() {
  const session = useSession();
  const [viewId, setViewId] = useState<string | null>(null);
  const [addedId, setAddedId] = useState<string | null>(null);
  const load = useServerFn(listSavedAssessments);
  const remove = useServerFn(deleteSavedAssessment);
  const getAccount = useServerFn(getCurrentAccount);
  const [items, setItems] = useState<SavedAssessment[]>([]);
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");
  const [error, setError] = useState("");
  const [needsSignIn, setNeedsSignIn] = useState(false);
  const [busyId, setBusyId] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    void load()
      .then((rows) => {
        if (!active) return;
        setItems(rows);
        const target = rows.find((row) => window.location.hash === `#saved-${row.id}`);
        if (target) setViewId(target.id);
        setStatus("ready");
      })
      .catch(async () => {
        if (!active) return;
        try {
          const account = await getAccount();
          if (active) setNeedsSignIn(!account.email);
        } catch {
          if (active) setNeedsSignIn(false);
        }
        if (active) setStatus("error");
      });
    return () => {
      active = false;
    };
  }, [load, getAccount]);

  const restore = (item: SavedAssessment) => {
    const test = testBySlug(item.assessment_slug);
    if (!test?.dossierPatch || item.result_version !== 1) {
      setError("This saved result is not compatible with the current dossier.");
      return;
    }
    // Re-derive from the scores, rather than trusting a stored arbitrary patch.
    const validated = saveAssessmentSchema.safeParse({
      assessmentSlug: item.assessment_slug,
      scores: item.scores,
    });
    if (!validated.success) {
      setError("This saved result contains incompatible scores.");
      return;
    }
    const patch = test.dossierPatch(validated.data.scores);
    setSession((session) => ({
      ...session,
      p1: {
        ...session.p1,
        ...patch,
        assessmentResults: {
          ...session.p1.assessmentResults,
          ...patch.assessmentResults,
        },
        assessmentSources: {
          ...session.p1.assessmentSources,
          [item.assessment_slug]: darkTriadSource(item) ?? item.source_label ?? test.name,
        },
      },
      dossier: undefined,
    }));
    setError("");
    setAddedId(item.id);
  };

  const deleteItem = async (item: SavedAssessment) => {
    if (
      !window.confirm(
        `Delete saved result "${item.display_label ?? item.assessment_slug}"? This cannot be undone.`,
      )
    ) {
      return;
    }
    setError("");
    setBusyId(item.id);
    try {
      const result = await remove({ data: { id: item.id } });
      if (!result.deleted) throw new Error("Result was not deleted.");
      setItems((current) => current.filter((row) => row.id !== item.id));
    } catch {
      setError("Couldn't delete this result. Please try again.");
    } finally {
      setBusyId(null);
    }
  };

  return (
    <main className="mx-auto min-h-screen max-w-4xl px-6 py-24">
      <Link to="/dashboard" className="text-sm text-primary hover:text-gold">
        ← My Dashboard
      </Link>
      <h1 className="mt-5 font-display text-4xl text-gold">Saved Assessments</h1>
      <p className="mt-3 text-sm text-muted-foreground">
        Your account's saved results, available across devices. Adding a result applies the
        assessment to Person 1 in your current local dossier; it doesn't overwrite your other
        assessments.
      </p>
      {error ? (
        <p role="alert" className="mt-5 text-sm text-destructive">
          {error}
        </p>
      ) : null}
      {status === "loading" ? (
        <p role="status" className="mt-8 text-muted-foreground">
          Loading saved results…
        </p>
      ) : status === "error" ? (
        <div className="panel mt-8 p-6">
          <p role="alert">
            {needsSignIn
              ? "Your session has ended. Please sign in to view saved assessments."
              : "Couldn't load saved assessments right now. Your account may still be signed in. Please try reloading this page."}
          </p>
          {needsSignIn ? (
            <Link to="/sign-in" className="mt-4 inline-block text-primary">
              Sign in
            </Link>
          ) : null}
        </div>
      ) : items.length === 0 ? (
        <div className="panel mt-8 p-6">
          <p>No saved assessments yet.</p>
          <Link to="/tests" className="mt-4 inline-block text-primary">
            Browse free assessments →
          </Link>
        </div>
      ) : (
        <div className="mt-8 space-y-4">
          {items.map((item) => (
            <article key={item.id} id={`saved-${item.id}`} className="panel scroll-mt-24 p-6">
              <h2 className="font-display text-2xl text-foreground">
                {darkTriadSource(item) ??
                  item.display_label ??
                  testBySlug(item.assessment_slug)?.name ??
                  item.assessment_slug}
              </h2>
              <p className="mt-2 text-xs text-muted-foreground">
                Saved {new Date(item.created_at).toLocaleDateString()}
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <button
                  type="button"
                  aria-expanded={viewId === item.id}
                  onClick={() => setViewId(viewId === item.id ? null : item.id)}
                  className="rounded-full border border-primary px-5 py-2 text-sm text-primary"
                >
                  {viewId === item.id ? "Hide Results" : "View Results"}
                </button>
                <Link
                  to="/tests/$slug"
                  params={{ slug: item.assessment_slug }}
                  search={{ r: undefined, person: undefined, retake: true }}
                  className="rounded-full border border-border px-5 py-2 text-sm text-primary"
                >
                  Retake
                </Link>
                <button
                  type="button"
                  disabled={busyId !== null}
                  onClick={() => restore(item)}
                  className="rounded-full border border-primary px-5 py-2 text-sm text-primary disabled:opacity-50"
                >
                  {addedId === item.id ? "Added to Dossier ✓" : "Add to Dossier"}
                </button>
                <button
                  type="button"
                  disabled={busyId !== null}
                  onClick={() => void deleteItem(item)}
                  className="rounded-full border border-border px-5 py-2 text-sm text-muted-foreground disabled:opacity-50"
                >
                  {busyId === item.id ? "Deleting…" : "Delete"}
                </button>
              </div>
              {viewId === item.id ? <SavedResult item={item} /> : null}
              {addedId === item.id ? (
                <div className="mt-4 flex flex-wrap gap-4 text-sm text-primary" role="status">
                  <Link to={canGenerateDossier(session) ? "/report" : "/input"}>
                    {canGenerateDossier(session)
                      ? "View Updated Dossier"
                      : "Complete profile details"}
                  </Link>
                  <Link to="/tests">Continue Exploring Assessments</Link>
                </div>
              ) : null}
            </article>
          ))}
        </div>
      )}
    </main>
  );
}

const compositeLabels: Record<string, string> = {
  overall: "Overall descriptive score",
  mature: "Mature defense style",
  neurotic: "Neurotic defense style",
  immature: "Immature defense style",
  disconnection: "Disconnection & Rejection",
  autonomy: "Impaired Autonomy & Performance",
  limits: "Impaired Limits",
  other: "Other-Directedness",
  vigilance: "Overvigilance & Inhibition",
};

function SavedResult({ item }: { item: SavedAssessment }) {
  const test = testBySlug(item.assessment_slug);
  const validated = saveAssessmentSchema.safeParse({
    assessmentSlug: item.assessment_slug,
    scores: item.scores,
  });
  if (!test || item.result_version !== 1 || !validated.success) {
    return (
      <p className="mt-4 text-sm text-muted-foreground">
        This saved result is not compatible with the current assessment.
      </p>
    );
  }
  const scores = validated.data.scores;
  return (
    <section className="mt-5 space-y-3 rounded-lg border border-border p-5">
      <h3 className="font-display text-2xl text-gold">
        {test.resultLabel?.(scores) ?? "Saved result"}
      </h3>
      <p className="text-sm text-muted-foreground">{test.resultSummary?.(scores)}</p>
      <dl className="space-y-2">
        {Object.entries(scores).map(([key, score]) => (
          <div key={key} className="flex justify-between gap-3 text-sm">
            <dt>
              {test.dimensions.find((dimension) => dimension.key === key)?.label ??
                compositeLabels[key] ??
                key}
            </dt>
            <dd className="text-primary">{score}</dd>
          </div>
        ))}
      </dl>
      <p className="text-xs text-muted-foreground">
        Saved scores only. Original questionnaire responses and answer-level interpretations are not
        stored here.
      </p>
      {test.disclaimer ? <p className="text-xs text-muted-foreground">{test.disclaimer}</p> : null}
    </section>
  );
}
