import { createFileRoute, Link, notFound, useNavigate } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { getCurrentAccount } from "@/lib/auth.functions";
import { saveAssessment } from "@/lib/saved-assessments.functions";
import { StarField } from "@/components/cosmic/StarField";
import { Bar, CButton, SectionTitle } from "@/components/cosmic/ui";
import { Button } from "@/components/ui/button";
import { ARCHETYPES } from "@/lib/archetypes";
import { articleBySlug } from "@/lib/articles";
import { setSession } from "@/lib/session";
import { TESTS, testBySlug } from "@/lib/tests";
import { LEGACY_MBTI_TEST } from "@/lib/tests/mbti";
import { bandFor, decodeAnswers, encodeAnswers, scoreTest, type TestDef } from "@/lib/tests/types";

export const Route = createFileRoute("/tests/$slug")({
  validateSearch: (search: Record<string, unknown>) => {
    const raw = search["r"];
    // Accept both the JSON-quoted form the app generates and a bare pasted value.
    const r = typeof raw === "string" ? raw : typeof raw === "number" ? String(raw) : undefined;
    const person = Number(search["person"]) === 2 ? (2 as const) : (1 as const);
    return { r, person: search["person"] == null ? undefined : person };
  },
  loader: ({ params }) => {
    // Only the slug crosses the SSR boundary — the TestDef itself contains
    // functions, which cannot be serialized through a loader.
    if (!testBySlug(params.slug)) throw notFound();
    return { slug: params.slug };
  },
  head: ({ loaderData }) => {
    const test = loaderData ? testBySlug(loaderData.slug) : undefined;
    if (!test) {
      return { meta: [{ title: "Test not found — Cosmic Dossier" }] };
    }
    return {
      meta: [
        {
          title: `Free ${test.name}${test.name.endsWith("Test") ? "" : " Test"} (${test.items.length} Questions) | Cosmic Dossier`,
        },
        { name: "description", content: test.metaDescription ?? test.tagline },
        {
          property: "og:title",
          content: `Free ${test.name}${test.name.endsWith("Test") ? "" : " Test"} (${test.items.length} Questions) | Cosmic Dossier`,
        },
        { property: "og:description", content: test.metaDescription ?? test.whatItMeasures },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: TestPage,
});

type Phase = "intro" | "quiz" | "results";

function TestPage() {
  const { slug } = Route.useLoaderData();
  const test = testBySlug(slug);
  if (!test) throw notFound();
  const { r, person } = Route.useSearch();
  const activeTest =
    slug === "mbti" && r && decodeAnswers(LEGACY_MBTI_TEST.items, r, LEGACY_MBTI_TEST.scale)
      ? LEGACY_MBTI_TEST
      : test;
  return (
    <TestFlow
      key={`${slug}:${r ?? ""}:${person ?? 1}`}
      test={activeTest}
      r={r}
      person={person ?? 1}
    />
  );
}

function TestFlow({ test, r, person }: { test: TestDef; r: string | undefined; person: 1 | 2 }) {
  const navigate = useNavigate();
  const getAccount = useServerFn(getCurrentAccount);
  const save = useServerFn(saveAssessment);
  const [saveStatus, setSaveStatus] = useState<"idle" | "saving" | "saved" | "error" | "sign-in">(
    "idle",
  );

  const saveToAccount = async () => {
    if (!scores || !test.dossierPatch || saveStatus === "saving") return;
    setSaveStatus("saving");
    try {
      const account = await getAccount();
      if (!account.email) {
        setSaveStatus("sign-in");
        return;
      }
      await save({ data: { assessmentSlug: test.slug, displayLabel: test.name, scores } });
      setSaveStatus("saved");
    } catch {
      setSaveStatus("error");
    }
  };

  const sharedAnswers = useMemo(
    () => (r ? decodeAnswers(test.items, r, test.scale) : null),
    [test, r],
  );

  const [phase, setPhase] = useState<Phase>(sharedAnswers ? "results" : "intro");
  const [answers, setAnswers] = useState<Record<string, number>>(sharedAnswers ?? {});
  const [copied, setCopied] = useState(false);
  const [added, setAdded] = useState(false);

  const answered = test.items.filter((q) => answers[q.id] != null).length;
  const complete = answered === test.items.length;
  const scores = useMemo(
    () => (complete ? scoreTest(test, answers) : null),
    [test, answers, complete],
  );

  const finish = () => {
    if (!complete) return;
    const encoded = encodeAnswers(test.items, answers);
    void navigate({
      to: "/tests/$slug",
      params: { slug: test.slug },
      search: { r: encoded, person },
      replace: true,
    });
    setPhase("results");
  };

  const share = async () => {
    const url = window.location.href;
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  const addToDossier = () => {
    if (test.dossierPatch && scores) {
      const patch = test.dossierPatch(scores);
      const sourceName =
        test.slug === "big-five"
          ? "Mini-IPIP · 20 items"
          : test.slug === "resilience" && test.items.length === 12
            ? "Exploratory Resilience Reflection · v2 (12 original items)"
            : test.slug === "attachment-style"
              ? "Library Attachment · two dimensions"
              : test.name;
      setSession((s) =>
        person === 2
          ? {
              ...s,
              p2: s.p2
                ? {
                    ...s.p2,
                    ...patch,
                    assessmentResults: {
                      ...s.p2.assessmentResults,
                      ...patch.assessmentResults,
                    },
                    assessmentSources: {
                      ...s.p2.assessmentSources,
                      [test.slug]: sourceName,
                    },
                  }
                : s.p2,
              dossier: undefined,
            }
          : {
              ...s,
              p1: {
                ...s.p1,
                ...patch,
                assessmentResults: {
                  ...s.p1.assessmentResults,
                  ...patch.assessmentResults,
                },
                assessmentSources: {
                  ...s.p1.assessmentSources,
                  [test.slug]: sourceName,
                },
              },
              dossier: undefined,
            },
      );
      setAdded(true);
    }
    void navigate({ to: "/input" });
  };

  return (
    <main className="relative min-h-screen">
      <StarField count={40} />
      <div className="relative mx-auto max-w-3xl px-5 py-16">
        <Link to="/tests" className="text-xs text-muted-foreground hover:text-primary">
          ← Test Library
        </Link>

        {phase === "intro" ? <Intro test={test} onStart={() => setPhase("quiz")} /> : null}

        {phase === "quiz" ? (
          <>
            <div className="mt-8">
              <SectionTitle kicker={`${test.items.length} items · ${test.minutes}`}>
                {test.name}
              </SectionTitle>
              <p className="-mt-2 mb-8 text-sm text-muted-foreground">
                Answer as you actually are, not as you would like to be.
              </p>
            </div>

            <div className="sticky top-0 z-10 -mx-5 mb-6 bg-background/80 px-5 py-3 backdrop-blur">
              <Bar
                label="Progress"
                value={answered}
                max={test.items.length}
                caption={`${answered}/${test.items.length}`}
              />
            </div>

            <div className="space-y-4">
              {test.items.map((q, i) => (
                <div key={q.id} className="panel p-6">
                  <p className="font-display text-xl text-foreground">
                    <span className="mr-2 font-mono text-xs text-primary/70">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {q.text}
                  </p>
                  <div
                    className={
                      test.answerMode === "choice"
                        ? "mt-4 grid gap-2 sm:grid-cols-2"
                        : "mt-4 flex flex-wrap gap-2"
                    }
                  >
                    {(test.answerMode === "choice"
                      ? (q.choices?.map((choice) => choice.text) ?? [])
                      : test.scale.labels
                    ).map((label, idx) => {
                      const value = test.scale.min + idx;
                      const active = answers[q.id] === value;
                      return (
                        <Button
                          variant="ghost"
                          aria-pressed={active}
                          key={label}
                          onClick={() => setAnswers((a) => ({ ...a, [q.id]: value }))}
                          className={`${test.answerMode === "choice" ? "h-auto min-h-12 justify-start whitespace-normal rounded-lg px-4 py-3 text-left text-sm" : "h-auto rounded-full px-3.5 py-2 text-xs"} border font-normal transition-colors ${
                            active
                              ? "border-primary/70 bg-primary/10 text-foreground"
                              : "border-border bg-background/40 text-muted-foreground hover:border-primary/40"
                          }`}
                        >
                          {label}
                        </Button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <CButton disabled={!complete} onClick={finish}>
                See my results
              </CButton>
              {!complete ? (
                <span className="text-xs text-muted-foreground">
                  {test.items.length - answered} left
                </span>
              ) : null}
            </div>
          </>
        ) : null}

        {phase === "results" && scores ? (
          <Results
            test={test}
            scores={scores}
            answers={answers}
            person={person}
            copied={copied}
            added={added}
            onShare={() => void share()}
            onAdd={addToDossier}
            saveStatus={saveStatus}
            onSave={() => void saveToAccount()}
            onRetake={() => {
              setSaveStatus("idle");
              setCopied(false);
              setAdded(false);
              setAnswers({});
              setPhase("quiz");
              void navigate({
                to: "/tests/$slug",
                params: { slug: test.slug },
                search: { r: undefined, person },
                replace: true,
              });
            }}
          />
        ) : null}
      </div>
    </main>
  );
}

function Intro({ test, onStart }: { test: TestDef; onStart: () => void }) {
  return (
    <div className="mt-10">
      <SectionTitle kicker={test.category.toUpperCase()}>{test.name}</SectionTitle>
      <p className="text-lg italic leading-relaxed text-foreground/80">{test.tagline}</p>

      <div className="panel mt-8 space-y-6 p-6 sm:p-8">
        <div>
          <p className="tracking-cosmic text-[0.65rem] text-primary/80">WHAT IT MEASURES</p>
          <p className="mt-2 text-sm leading-relaxed text-foreground/85">{test.whatItMeasures}</p>
          {test.slug === "big-five" && (
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              The Big Five describes normal-range traits. In contrast, the{" "}
              <Link
                to="/personality-disorders/$slug"
                params={{ slug: "trait-specified" }}
                className="text-primary underline"
              >
                DSM-5 Alternative Model for personality disorders
              </Link>{" "}
              considers maladaptive traits alongside clinically significant personality dysfunction.
              This educational assessment is non-diagnostic.
            </p>
          )}
        </div>
        <div>
          <p className="tracking-cosmic text-[0.65rem] text-primary/80">THE SCIENCE</p>
          <p className="mt-2 text-sm leading-relaxed text-foreground/85">{test.background}</p>
          {test.citation ? (
            <p className="mt-3 text-xs italic leading-relaxed text-muted-foreground">
              {test.citation}
            </p>
          ) : null}
        </div>
        <div className="flex flex-wrap gap-x-8 gap-y-2 text-xs text-muted-foreground">
          <span>
            <span className="text-primary/80">Length:</span> {test.items.length} items
          </span>
          <span>
            <span className="text-primary/80">Time:</span> {test.minutes}
          </span>
          <span>
            <span className="text-primary/80">Privacy:</span> scored in your browser; results are
            sent only if you choose to save them
          </span>
        </div>
        {test.disclaimer ? (
          <p className="rounded-md border border-border bg-background/40 p-3 text-xs leading-relaxed text-muted-foreground">
            {test.disclaimer}
          </p>
        ) : null}
      </div>

      <div className="mt-8">
        <CButton onClick={onStart}>Begin the test</CButton>
      </div>
    </div>
  );
}

function Results({
  test,
  scores,
  answers,
  person,
  copied,
  added,
  onShare,
  onAdd,
  onRetake,
  saveStatus,
  onSave,
}: {
  test: TestDef;
  scores: Record<string, number>;
  answers: Record<string, number>;
  person: 1 | 2;
  copied: boolean;
  added: boolean;
  onShare: () => void;
  onAdd: () => void;
  onRetake: () => void;
  saveStatus: "idle" | "saving" | "saved" | "error" | "sign-in";
  onSave: () => void;
}) {
  const label = test.resultLabel?.(scores);
  const summary = test.resultSummary?.(scores);
  const note = test.archetypeNote(scores);
  const archetypes = note.slugs
    .map((slug) => ARCHETYPES.find((a) => a.slug === slug))
    .filter((a) => a != null);
  const articles = (test.articleSlugs ?? (test.articleSlug ? [test.articleSlug] : []))
    .map(articleBySlug)
    .filter((article) => article != null);
  const estimates = test.resultEstimates?.(scores);
  const details = test.resultDetails?.(scores);
  const profileType = test.resultProfileType?.(scores);
  const related = TESTS.filter((t) => t.slug !== test.slug).slice(0, 3);

  return (
    <div className="mt-10 space-y-8">
      <div className="panel animate-drift-in p-6 text-center sm:p-10">
        <p className="tracking-cosmic text-[0.65rem] text-primary/80">YOUR RESULT</p>
        {label ? (
          <h2 className="mt-2 font-display text-4xl text-gold sm:text-5xl">{label}</h2>
        ) : null}
        {summary ? (
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-foreground/85">
            {summary}
          </p>
        ) : null}
        {test.disclaimer ? (
          <p className="mx-auto mt-4 max-w-xl rounded-md border border-border bg-background/40 p-3 text-xs leading-relaxed text-muted-foreground">
            {test.disclaimer}
          </p>
        ) : null}

        <div className="mx-auto mt-8 max-w-lg space-y-3 text-left">
          {estimates?.map((estimate) => (
            <div key={estimate.label}>
              <p className="mb-1 text-xs text-muted-foreground">{estimate.label}</p>
              <Bar
                label={estimate.label.split(" — ")[0] ?? estimate.label}
                value={estimate.percent}
                max={100}
                caption={`${estimate.percent}%`}
              />
            </div>
          ))}
          {test.dimensions.map((dim) => {
            const score = scores[dim.key] ?? 0;
            const band = bandFor(dim, score);
            return (
              <Bar
                key={dim.key}
                label={dim.label}
                value={score}
                max={100}
                caption={`${score}% · ${band.label}`}
                tone="primary"
              />
            );
          })}
        </div>
      </div>

      {test.slug === "mbti" && profileType ? (
        <MbtiPreferences test={test} answers={answers} type={profileType} />
      ) : null}

      {profileType ? (
        <div className="flex flex-wrap items-center gap-4">
          <Link
            to="/mbti/$type"
            params={{ type: profileType.toLowerCase() }}
            className="font-display text-xl text-primary hover:text-gold"
          >
            Read the full {profileType} profile
          </Link>
          <Link to="/mbti" className="text-sm text-primary hover:text-gold">
            Explore the MBTI guide →
          </Link>
        </div>
      ) : null}
      {test.slug === "enneagram" ? (
        <Link
          to="/systems/$slug"
          params={{ slug: "enneagram" }}
          className="inline-flex text-sm text-primary hover:text-gold"
        >
          Explore the Enneagram guide →
        </Link>
      ) : null}

      {test.dimensions.length > 0 || details?.length ? (
        <div className="panel p-6 sm:p-8">
          <p className="tracking-cosmic text-[0.65rem] text-primary/80">READING THE RESULT</p>
          <div className="mt-4 space-y-6">
            {details?.map((detail) => (
              <div key={detail.label}>
                <h3 className="font-display text-xl text-foreground">{detail.label}</h3>
                <p className="mt-2 text-sm leading-relaxed text-foreground/85">{detail.text}</p>
              </div>
            ))}
            {test.dimensions.map((dim) => {
              const score = scores[dim.key] ?? 0;
              const band = bandFor(dim, score);
              return (
                <div key={dim.key}>
                  <h3 className="font-display text-xl text-foreground">
                    {dim.label} <span className="text-sm text-primary/80">— {band.label}</span>
                  </h3>
                  <p className="mt-1 text-xs italic text-muted-foreground">{dim.blurb}</p>
                  <p className="mt-2 text-sm leading-relaxed text-foreground/85">{band.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      ) : null}

      <div className="panel p-6">
        <h3 className="font-display text-xl text-foreground">Keep this result</h3>
        <p className="mt-2 text-sm text-muted-foreground">
          Save to your account to access this assessment on other devices. The free results and Add
          to Dossier option remain available without saving.
        </p>
        <button
          type="button"
          disabled={saveStatus === "saving" || saveStatus === "saved"}
          onClick={onSave}
          className="mt-4 rounded-full border border-primary px-5 py-2 text-sm text-primary disabled:opacity-50"
        >
          {saveStatus === "saving"
            ? "Saving…"
            : saveStatus === "saved"
              ? "Saved to account"
              : "Save to my assessments"}
        </button>
        {saveStatus === "sign-in" ? (
          <p className="mt-3 text-sm text-muted-foreground">
            <Link to="/sign-in" className="text-primary">
              Sign in
            </Link>{" "}
            to save this result.
          </p>
        ) : null}
        {saveStatus === "error" ? (
          <p role="alert" className="mt-3 text-sm text-destructive">
            Could not save this result. Please try again.
          </p>
        ) : null}
      </div>

      <div className="panel p-6 sm:p-8">
        <p className="tracking-cosmic text-[0.65rem] text-primary/80">THE DOSSIER CONNECTION</p>
        {archetypes.length > 0 ? (
          <>
            <p className="mt-3 text-sm leading-relaxed text-foreground/85">{note.text}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {archetypes.map((a) => (
                <Link
                  key={a.slug}
                  to="/archetype/$slug"
                  params={{ slug: a.slug }}
                  className="rounded-full border border-primary/40 bg-primary/10 px-3 py-1 text-xs text-foreground hover:border-primary/70"
                >
                  {a.name}
                </Link>
              ))}
            </div>
          </>
        ) : null}
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <CButton onClick={onAdd}>Add this result to my Cosmic Dossier</CButton>
          {added ? (
            <span className="text-xs text-muted-foreground">Saved to your dossier.</span>
          ) : null}
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <CButton variant="outline" onClick={onShare}>
          {copied ? "Link copied" : "Share my result"}
        </CButton>
        <CButton variant="ghost" onClick={onRetake}>
          Take it again
        </CButton>
      </div>

      {articles.map((article) => (
        <Link
          key={article.slug}
          to="/articles/$slug"
          params={{ slug: article.slug }}
          className="panel block p-6 transition-transform duration-300 hover:-translate-y-0.5"
        >
          <p className="text-[0.65rem] uppercase tracking-widest text-primary/70">Go deeper</p>
          <h3 className="mt-2 font-display text-xl text-foreground">{article.title}</h3>
          <p className="mt-2 text-sm text-muted-foreground">{article.excerpt}</p>
        </Link>
      ))}

      <section>
        <div className="flex items-center gap-3 text-xs text-primary/80">
          <span className="tracking-cosmic">RELATED TESTS</span>
          <span className="h-px flex-1 bg-primary/20" />
        </div>
        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          {related.map((t) => (
            <Link
              key={t.slug}
              to="/tests/$slug"
              params={{ slug: t.slug }}
              search={{ r: undefined, person }}
              className="panel p-5 transition-transform duration-300 hover:-translate-y-0.5"
            >
              <h3 className="font-display text-lg text-foreground">{t.name}</h3>
              <p className="mt-1 text-xs text-muted-foreground">
                {t.items.length} items · {t.minutes}
              </p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

function MbtiPreferences({
  test,
  answers,
  type,
}: {
  test: TestDef;
  answers: Record<string, number>;
  type: string;
}) {
  const axes: [string, string, string, string][] = [
    ["I", "E", "Introversion", "Extraversion"],
    ["N", "S", "Intuition", "Sensing"],
    ["T", "F", "Thinking", "Feeling"],
    ["J", "P", "Judging", "Perceiving"],
  ];
  const preferences = axes.map(([left, right, leftName, rightName]) => {
    const items = test.items.filter((item) => item.choices?.some((c) => c.value === left));
    const selected = items.map((item) => item.choices?.[(answers[item.id] ?? 0) - 1]?.value);
    const a = selected.filter((value) => value === left).length;
    const b = selected.filter((value) => value === right).length;
    return { left, right, leftName, rightName, a, b };
  });
  const stacks: Record<string, string[]> = {
    INTJ: ["Ni", "Te", "Fi", "Se"],
    INTP: ["Ti", "Ne", "Si", "Fe"],
    ENTJ: ["Te", "Ni", "Se", "Fi"],
    ENTP: ["Ne", "Ti", "Fe", "Si"],
    INFJ: ["Ni", "Fe", "Ti", "Se"],
    INFP: ["Fi", "Ne", "Si", "Te"],
    ENFJ: ["Fe", "Ni", "Se", "Ti"],
    ENFP: ["Ne", "Fi", "Te", "Si"],
    ISTJ: ["Si", "Te", "Fi", "Ne"],
    ISFJ: ["Si", "Fe", "Ti", "Ne"],
    ESTJ: ["Te", "Si", "Ne", "Fi"],
    ESFJ: ["Fe", "Si", "Ne", "Ti"],
    ISTP: ["Ti", "Se", "Ni", "Fe"],
    ISFP: ["Fi", "Se", "Ni", "Te"],
    ESTP: ["Se", "Ti", "Fe", "Ni"],
    ESFP: ["Se", "Fi", "Te", "Ni"],
  };
  const roles = ["Dominant", "Auxiliary", "Tertiary", "Inferior"];
  return (
    <div className="panel space-y-6 p-6 sm:p-8">
      <h3 className="font-display text-2xl text-gold">Your preference profile</h3>
      <p className="text-sm text-muted-foreground">
        These percentages describe your selected answers, not validated confidence or ability.
        Type-match scores above are relative scores among the three leading types.
      </p>
      {preferences.map(({ left, right, leftName, rightName, a, b }) => {
        const percent = Math.round((a / (a + b || 1)) * 100);
        const alternative = type.replace(
          type.includes(left) ? left : right,
          type.includes(left) ? right : left,
        );
        return (
          <div key={left}>
            <Bar
              label={leftName + " / " + rightName}
              value={percent}
              max={100}
              caption={percent + "% / " + (100 - percent) + "%"}
            />
            {Math.abs(a - b) <= 1 ? (
              <p className="mt-2 text-xs text-muted-foreground">
                Closely balanced answers. Consider exploring {alternative} as well.
              </p>
            ) : null}
          </div>
        );
      })}
      <h3 className="font-display text-2xl text-gold">Your theoretical function stack</h3>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {stacks[type]?.map((fn, index) => (
          <div key={fn} className="rounded-lg border border-border p-3 text-center">
            <p className="font-display text-2xl text-gold">{fn}</p>
            <p className="text-xs text-muted-foreground">{roles[index]}</p>
          </div>
        ))}
      </div>
      <p className="text-sm text-muted-foreground">
        This proposed order is inferred from your type, not independently measured by this test.
      </p>
      <a href="/articles/cognitive-function-stacks" className="text-sm text-primary underline">
        Explore cognitive function stacks
      </a>
    </div>
  );
}
