import { MachiavellianStrategyResults } from "@/components/assessments/MachiavellianStrategyResults";
import {
  MACHIAVELLIAN_STRATEGY_SLUG,
  MACHIAVELLIAN_STRATEGY_TEST,
} from "@/lib/tests/machiavellian-strategy";
import { SchemaModesResults } from "@/components/assessments/SchemaModesResults";
import { useDossierSync } from "@/lib/dossier-sync-context";
import { SCHEMA_MODES_SLUG, SCHEMA_MODES_TEST } from "@/lib/tests/schema-modes";
import {
  readAssessmentCompletion,
  assessmentStorageKey,
  type AssessmentCompletion,
} from "@/lib/assessment-completion";
import { DossierHydrationGate } from "@/components/cosmic/DossierSyncProvider";
import { Bar } from "@/components/cosmic/ui";
import { PsychopathyTraitsResults } from "@/components/assessments/PsychopathyTraitsResults";
import { SymbolicMetaphorResults } from "@/components/assessments/SymbolicMetaphorResults";
import { experientialInventory } from "@/lib/tests/experiential-inventories";
import { ExperientialInventoryEducation } from "@/components/assessments/ExperientialInventoryEducation";
import { emotionalIdentityFluxFromScores } from "@/lib/tests/emotional-identity-flux";
import { RelationalApperceptionResults } from "@/components/assessments/RelationalApperceptionResults";
import { dimensionalPersonalityProfile } from "@/lib/tests/dimensional-personality-style";
import {
  perceptualCoverageReflection,
  perceptualUnavailableLabel,
} from "@/lib/tests/perceptual-inkblot";
import { bandFor as perceptualBandFor } from "@/lib/tests/types";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useEffect, useState } from "react";
import { deleteSavedAssessment, listSavedAssessments } from "@/lib/saved-assessments.functions";
import { getCurrentAccount } from "@/lib/auth.functions";
import { canGenerateDossier, setSession, useSession } from "@/lib/session";
import { TEST_CATEGORIES, testBySlug } from "@/lib/tests";
import { saveAssessmentSchema } from "@/lib/saved-assessments-validation";

export const Route = createFileRoute("/saved-assessments")({
  head: () => ({
    meta: [
      { title: "Saved Assessments | Cosmic Dossier" },
      { name: "robots", content: "noindex, nofollow, noarchive" },
    ],
  }),
  component: () => (
    <DossierHydrationGate>
      <SavedAssessmentsScope />
    </DossierHydrationGate>
  ),
});

function SavedAssessmentsScope() {
  const sync = useDossierSync();
  return sync.accountId ? <SavedAssessmentsPage /> : <GuestSavedAssessments />;
}

function GuestSavedAssessments() {
  const [completions, setCompletions] = useState<
    { slug: string; completion: AssessmentCompletion }[]
  >([]);
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    const local = [SCHEMA_MODES_SLUG, MACHIAVELLIAN_STRATEGY_SLUG].flatMap((slug) => {
      const completion = readAssessmentCompletion(slug, assessmentStorageKey(slug, null, 1));
      return completion ? [{ slug, completion }] : [];
    });
    setCompletions(local);
    setLoaded(true);
  }, []);
  return (
    <main className="mx-auto min-h-screen max-w-4xl px-6 py-24">
      <Link to="/tests" className="text-sm text-primary hover:text-gold">
        ← Test Library
      </Link>
      <h1 className="mt-5 font-display text-4xl text-gold">Saved Assessments</h1>
      <p className="mt-3 text-sm text-muted-foreground">
        Your latest automatically saved local results are kept in this browser. Guest results are
        not automatically synced to an account.{" "}
        <Link to="/sign-in" className="text-primary underline">
          Sign in
        </Link>{" "}
        to access your account's saved assessments.
      </p>
      {!loaded ? (
        <p className="mt-8 text-sm" role="status">
          Loading local results…
        </p>
      ) : completions.length ? (
        completions.map(({ slug, completion }) => {
          const test = slug === SCHEMA_MODES_SLUG ? SCHEMA_MODES_TEST : MACHIAVELLIAN_STRATEGY_TEST;
          return (
            <article key={slug} className="panel mt-8 p-6" data-assessment-category={test.category}>
              <p className="assessment-label tracking-cosmic mb-2 text-xs">{test.category}</p>
              <h2 className="font-display text-2xl text-gold">{test.name}</h2>
              <p className="mt-2 text-xs text-muted-foreground">
                Completed {new Date(completion.createdAt).toLocaleDateString()} · This browser only
              </p>
              {!completion.saved && (
                <p className="mt-3 text-sm text-muted-foreground">
                  Return to the result to finish adding it to your Dossier.
                </p>
              )}
              <div className="mt-5 flex flex-wrap gap-3">
                <Link
                  to="/tests/$slug"
                  params={{ slug }}
                  search={{ r: undefined, person: 1 }}
                  className="text-sm text-primary underline"
                >
                  Open result
                </Link>
                <Link
                  to="/tests/$slug"
                  params={{ slug }}
                  search={{ r: undefined, person: 1, retake: true }}
                  className="text-sm text-primary underline"
                >
                  Retake
                </Link>
              </div>
              <div className="mt-5">
                {slug === SCHEMA_MODES_SLUG ? (
                  <SchemaModesResults scores={completion.scores} />
                ) : (
                  <MachiavellianStrategyResults scores={completion.scores} />
                )}
              </div>
            </article>
          );
        })
      ) : (
        <div className="panel mt-8 p-6">
          <p>No locally saved automatic assessment results yet.</p>
          <Link to="/tests" className="mt-4 inline-block text-primary">
            Browse free assessments →
          </Link>
        </div>
      )}
    </main>
  );
}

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
  const [category, setCategory] = useState("all");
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

  const categoryFor = (item: SavedAssessment) =>
    testBySlug(item.assessment_slug)?.category ?? "Other";
  const filteredItems =
    category === "all" ? items : items.filter((item) => categoryFor(item) === category);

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
        assessment to Person 1 in your dossier; it doesn't overwrite your other assessments. Missing
        assessment domains are restored automatically when you sign in.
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
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div className="min-w-0 max-w-full">
              <label htmlFor="saved-category" className="block text-sm text-muted-foreground">
                Filter by category
              </label>
              <select
                id="saved-category"
                value={category}
                onChange={(event) => setCategory(event.target.value)}
                className="mt-2 w-full max-w-full rounded-md border border-border bg-card px-3 py-2 text-sm text-foreground"
              >
                <option value="all">All categories</option>
                {TEST_CATEGORIES.map((name) => (
                  <option key={name} value={name}>
                    {name}
                  </option>
                ))}
                {(category === "Other" || items.some((item) => categoryFor(item) === "Other")) && (
                  <option value="Other">Other</option>
                )}
              </select>
            </div>
            <p role="status" className="text-sm text-muted-foreground">
              {filteredItems.length} of {items.length} saved results
            </p>
          </div>
          {filteredItems.length === 0 && (
            <div className="panel p-6">
              <p>No saved assessments in this category.</p>
              <button
                type="button"
                onClick={() => setCategory("all")}
                className="mt-3 text-sm text-primary"
              >
                Show all saved assessments
              </button>
            </div>
          )}
          {filteredItems.map((item) => (
            <article
              key={item.id}
              id={`saved-${item.id}`}
              data-assessment-category={categoryFor(item)}
              className="panel assessment-card scroll-mt-24 p-6"
            >
              <p className="assessment-label tracking-cosmic mb-2 text-xs">{categoryFor(item)}</p>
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

  if (test.slug === MACHIAVELLIAN_STRATEGY_SLUG) {
    return (
      <div className="mt-5">
        <MachiavellianStrategyResults scores={scores} />
      </div>
    );
  }
  if (test.slug === SCHEMA_MODES_SLUG) {
    return (
      <div className="mt-5">
        <SchemaModesResults scores={scores} />
      </div>
    );
  }
  if (test.slug === "symbolic-metaphor") {
    return (
      <div className="mt-5">
        <SymbolicMetaphorResults scores={scores} />
      </div>
    );
  }

  if (test.slug === "psychopathy-traits") {
    return (
      <div className="mt-5">
        <PsychopathyTraitsResults scores={scores} />
      </div>
    );
  }

  if (test.slug === "relational-apperception") {
    return (
      <div className="mt-5">
        <RelationalApperceptionResults scores={scores} />
      </div>
    );
  }

  const flux =
    test.slug === "emotional-identity-flux" ? emotionalIdentityFluxFromScores(scores) : undefined;

  const dimensional =
    test.slug === "dimensional-personality-style"
      ? dimensionalPersonalityProfile(scores)
      : undefined;

  const inkblot = test.slug === "perceptual-inkblot";
  const legacyInkblot = inkblot && typeof scores["ink-1-location"] !== "number";

  const inkblotDetails = inkblot ? (test.resultDetails?.(scores) ?? []) : [];

  const strengths = inkblotDetails.filter((d) => d.label.startsWith("Potential Strength"));

  const blindSpots = inkblotDetails.filter((d) => d.label.startsWith("Potential Blind Spot"));

  const visibleScores = inkblot
    ? test.dimensions.map((dimension) => [dimension.key, scores[dimension.key] ?? 0] as const)
    : Object.entries(scores);

  const unavailableLabel = (key: string) =>
    inkblot ? perceptualUnavailableLabel(scores, key) : undefined;

  const unobserved = (key: string) => unavailableLabel(key) !== undefined;
  return (
    <section className="mt-5 space-y-3 rounded-lg border border-border p-5">
      <h3 className="font-display text-2xl text-gold">
        {test.resultLabel?.(scores) ?? "Saved result"}
      </h3>
      <div className="space-y-4 text-sm leading-relaxed text-muted-foreground">
        {(test.resultSummary?.(scores) ?? "")
          .replace(/\\n/g, "\n")
          .split(/\n\s*\n/)
          .filter((paragraph) => paragraph.trim())
          .map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
      </div>

      {legacyInkblot && scores["archetypeTie"] === 1 ? (
        <p className="text-xs text-muted-foreground">
          Previously recorded leading style. Other tied styles cannot be reconstructed from this
          earlier snapshot.
        </p>
      ) : null}

      {flux ? (
        <div className="space-y-5">
          <div className="rounded-lg border border-border p-4">
            <p className="tracking-cosmic text-xs text-primary">OVERALL FLUX INDEX</p>
            <p className="mt-2 font-display text-2xl text-gold">
              {flux.overallIndex.toFixed(2)} / 5.00
            </p>
            <p className="text-sm text-muted-foreground">{flux.overallTier}</p>
          </div>

          {flux.dimensions.map((dimension) => (
            <div key={dimension.key} className="space-y-2">
              <div className="flex justify-between gap-3 text-sm">
                <span>{dimension.label}</span>
                <span className="text-primary">{dimension.mean.toFixed(2)} / 5.00</span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-muted">
                <div
                  className="h-full rounded-full bg-primary"
                  style={{ width: `${dimension.percentage}%` }}
                />
              </div>
              <p className="text-xs text-primary">{dimension.tier}</p>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {dimension.interpretation}
              </p>
            </div>
          ))}
        </div>
      ) : dimensional ? (
        <div className="space-y-5">
          <div className="rounded-lg border border-border p-4">
            <p className="tracking-cosmic text-xs text-primary">OVERALL TRAIT ELEVATION INDEX</p>
            <p className="mt-2 font-display text-2xl text-gold">
              {dimensional.overallMean.toFixed(2)} / 3.00
            </p>
            <p className="text-sm text-muted-foreground">{dimensional.overallTier}</p>
          </div>
          {dimensional.domains.map((domain) => (
            <div key={domain.key} className="space-y-2">
              <div className="flex justify-between gap-3 text-sm">
                <span>{domain.label}</span>
                <span className="text-primary">{domain.mean.toFixed(2)} / 3.00</span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-muted">
                <div
                  className="h-full rounded-full bg-primary"
                  style={{ width: `${domain.percentage}%` }}
                />
              </div>
              <p className="text-xs text-primary">{domain.tier}</p>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {domain.interpretation}
              </p>
            </div>
          ))}
        </div>
      ) : test.slug === "locus-of-control-agency" || experientialInventory(test.slug) ? (
        <div className="space-y-5">
          {test.dimensions.map((dimension) => {
            const score = scores[dimension.key]!;
            const band = perceptualBandFor(dimension, score);
            return (
              <div key={dimension.key} className="space-y-2">
                <Bar
                  label={dimension.label}
                  value={score}
                  max={100}
                  caption={`${score}/100 · ${band.label}`}
                  tone="primary"
                />
                <p className="text-sm leading-relaxed text-muted-foreground">{band.text}</p>
              </div>
            );
          })}
          <div className="space-y-3 border-t border-border pt-4">
            <h4 className="font-display text-lg text-gold">
              {experientialInventory(test.slug) ? "Practical reflections" : "Blind Spot & Leverage"}
            </h4>
            {test.resultDetails?.(scores).map((detail) => (
              <div key={detail.label}>
                <h5 className="text-sm font-medium text-primary">{detail.label}</h5>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{detail.text}</p>
              </div>
            ))}
          </div>
        </div>
      ) : inkblot ? (
        <div className="space-y-5">
          <h4 className="font-display text-lg text-gold">Dimension Reflections</h4>
          {test.dimensions.map((dimension) => {
            const score = scores[dimension.key] ?? 0;
            const coverage = perceptualCoverageReflection(scores, dimension.key);

            return (
              <div key={dimension.key} className="space-y-2">
                <div className="flex justify-between gap-3 text-sm">
                  <span>{dimension.label}</span>
                  <span className="text-primary">
                    {unavailableLabel(dimension.key) ?? `${score}/100`}
                  </span>
                </div>

                {!unobserved(dimension.key) ? (
                  <div className="h-2 overflow-hidden rounded-full bg-muted">
                    <div
                      className="h-full rounded-full bg-primary"
                      style={{ width: `${score}%` }}
                    />
                  </div>
                ) : null}

                <p className="text-xs text-muted-foreground">{dimension.blurb}</p>

                <p className="text-sm leading-relaxed text-muted-foreground">
                  {unobserved(dimension.key)
                    ? (coverage ?? "No qualifying responses were recorded.")
                    : (coverage ?? perceptualBandFor(dimension, score).text)}
                </p>
              </div>
            );
          })}
        </div>
      ) : (
        <dl className="space-y-2">
          {visibleScores.map(([key, score]) => (
            <div key={key} className="flex justify-between gap-3 text-sm">
              <dt>
                {test.dimensions.find((dimension) => dimension.key === key)?.label ??
                  compositeLabels[key] ??
                  key}
              </dt>
              <dd className="text-primary">
                {unobserved(key) ? unavailableLabel(key) : inkblot ? `${score}/100` : score}
              </dd>
            </div>
          ))}
        </dl>
      )}
      {inkblot ? (
        <div className="space-y-4 border-t border-border pt-4">
          {inkblotDetails
            .filter(
              (detail) =>
                !detail.label.startsWith("Potential Strength") &&
                !detail.label.startsWith("Potential Blind Spot"),
            )
            .map((detail) => (
              <div key={detail.label}>
                <h4 className="font-display text-lg text-gold">{detail.label}</h4>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{detail.text}</p>
              </div>
            ))}

          <div className="space-y-3">
            <h4 className="font-display text-lg text-gold">Strengths &amp; Blind Spots</h4>
            <h5 className="text-sm font-medium text-primary">Potential strengths</h5>
            <ul className="list-disc space-y-2 pl-5 text-sm text-muted-foreground">
              {strengths.map((detail) => (
                <li key={detail.label}>
                  {strengths.length > 3 ? `${detail.label}: ` : ""}
                  {detail.text}
                </li>
              ))}
            </ul>
            <h5 className="text-sm font-medium text-primary">Potential blind spots</h5>
            <ul className="list-disc space-y-2 pl-5 text-sm text-muted-foreground">
              {blindSpots.map((detail) => (
                <li key={detail.label}>
                  {blindSpots.length > 3 ? `${detail.label}: ` : ""}
                  {detail.text}
                </li>
              ))}
            </ul>
          </div>

          {!legacyInkblot ? (
            <p className="text-xs text-muted-foreground">
              This snapshot includes all twenty structured plate selections.
            </p>
          ) : null}
        </div>
      ) : (
        <p className="text-xs text-muted-foreground">
          Saved scores only. Original questionnaire responses and answer-level interpretations are
          not stored here.
        </p>
      )}
      {test.disclaimer ? <p className="text-xs text-muted-foreground">{test.disclaimer}</p> : null}
      {experientialInventory(test.slug) && (
        <ExperientialInventoryEducation slug={test.slug} showFaq={false} />
      )}
    </section>
  );
}
