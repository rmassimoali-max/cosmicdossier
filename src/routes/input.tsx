import { DossierHydrationGate } from "@/components/cosmic/DossierSyncProvider";
import { usePremiumAccess } from "@/lib/dossier-access/presentation-context";
import { productAccessPresentation } from "@/lib/dossier-access/presentation";
import { Link, createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { StarField } from "@/components/cosmic/StarField";
import { CButton, Field, SectionTitle, SelectInput, TextInput } from "@/components/cosmic/ui";
import { ENNEAGRAM_NAMES, INSTINCTS, MBTI_TYPES } from "@/lib/assessments";
import { isValidEnneagramWing, validEnneagramWings } from "@/lib/enneagram-wing";
import {
  canGenerateDossier,
  emptyPerson,
  setSession,
  useSession,
  type PersonInput,
} from "@/lib/session";
import { getAssessmentEntries, getAssessmentCategories } from "@/lib/assessment-discovery";

export const Route = createFileRoute("/input")({
  validateSearch: (
    search: Record<string, unknown>,
  ): { mode?: "natal" | "synastry" | "profile" | undefined } => ({
    mode:
      search["mode"] === "natal" || search["mode"] === "synastry" || search["mode"] === "profile"
        ? search["mode"]
        : undefined,
  }),
  head: () => ({
    meta: [
      { title: "Your Details — Cosmic Dossier" },
      {
        name: "description",
        content:
          "Enter birth data, known MBTI and Enneagram — or take the short assessments — to generate your Cosmic Dossier.",
      },
      { property: "og:title", content: "Your Details — Cosmic Dossier" },
      {
        property: "og:description",
        content: "Birth data, typology and optional assessments for your personality dossier.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => (
    <DossierHydrationGate>
      <InputPage />
    </DossierHydrationGate>
  ),
});

const GENDERS = ["Woman", "Man", "Non-binary", "Prefer not to say"].map((v) => ({
  value: v,
  label: v,
}));
const STATUSES = ["Single", "Dating", "Partnered", "Married", "It's complicated"].map((v) => ({
  value: v,
  label: v,
}));

function PersonCard({
  index,
  person,
  onChange,
  chartOnly = false,
  profileOnly = false,
}: {
  index: 1 | 2;
  person: PersonInput;
  onChange: (p: PersonInput) => void;
  chartOnly?: boolean;
  profileOnly?: boolean;
}) {
  const [showAdditional, setShowAdditional] = useState(false);
  const set = (patch: Partial<PersonInput>) => {
    const sources = { ...person.assessmentSources };
    if ("mbti" in patch) delete sources["mbti"];
    if ("enneagramType" in patch || "enneagramWing" in patch) {
      delete sources["enneagram"];
      patch = { ...patch, enneagramEstimates: undefined };
    }
    if ("attachment" in patch) {
      delete sources["attachment"];
      delete sources["attachment-style"];
    }
    onChange({ ...person, ...patch, assessmentSources: sources });
  };

  const assessments = getAssessmentEntries(person);
  const core = assessments.filter((assessment) => assessment.legacy);
  const additional = assessments.filter((assessment) => !assessment.legacy);
  const categories = getAssessmentCategories(additional);

  return (
    <div className="panel p-6 sm:p-8">
      {!chartOnly && !profileOnly && (
        <div className="mb-6 rounded-xl border border-primary/30 bg-primary/5 p-4">
          <p className="font-display text-lg text-gold">
            <span className="text-primary">*</span> Only needed for the natal chart
          </p>
          <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
            Date, time and city of birth are used purely as math inputs: the date fixes the planets'
            positions, the exact time fixes your rising sign and house cusps, and the city gives the
            latitude, longitude and time zone. Everything is calculated on your device — nothing is
            stored on a server.
          </p>
          <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
            Prefer not to share it? Leave all three blank. You'll still get the full MBTI, Big Five,
            Enneagram and attachment dossier — just without the astrology layer.
          </p>
        </div>
      )}
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Name">
          <TextInput
            value={person.name}
            onChange={(e) => set({ name: e.target.value })}
            placeholder="Full name"
          />
        </Field>
        {!profileOnly && (
          <>
            <Field label="Date of birth *" hint="Sets every planetary position in the chart.">
              <TextInput
                type="date"
                value={person.dob}
                onChange={(e) => set({ dob: e.target.value })}
              />
            </Field>
            <Field
              label="Birth time (optional)"
              hint="Sets rising sign and houses. Unknown time means both are approximate."
            >
              <TextInput
                type="time"
                value={person.birthTime}
                onChange={(e) => set({ birthTime: e.target.value })}
              />
            </Field>
            <Field label="City and state *" hint="Used for latitude, longitude and time zone.">
              <TextInput
                value={person.birthPlace}
                onChange={(e) => set({ birthPlace: e.target.value })}
                placeholder="Austin, Texas"
              />
            </Field>
          </>
        )}
        {!chartOnly && (
          <>
            <Field label="Gender (optional)">
              <SelectInput
                options={GENDERS}
                value={person.gender ?? ""}
                onChange={(e) => set({ gender: e.target.value })}
              />
            </Field>
            <Field label="Relationship status (optional)">
              <SelectInput
                options={STATUSES}
                value={person.relationshipStatus ?? ""}
                onChange={(e) => set({ relationshipStatus: e.target.value })}
              />
            </Field>
            <Field label="Known MBTI?">
              <SelectInput
                options={MBTI_TYPES.map((t) => ({ value: t, label: t }))}
                placeholder="I don't know"
                value={person.mbti ?? ""}
                onChange={(e) => set({ mbti: e.target.value, mbtiEstimates: undefined })}
              />
            </Field>
            <Field label="Known Enneagram?">
              <div className="grid grid-cols-3 gap-2">
                <SelectInput
                  options={Object.entries(ENNEAGRAM_NAMES).map(([n, name]) => ({
                    value: n,
                    label: `${n} · ${name}`,
                  }))}
                  placeholder="Type"
                  value={person.enneagramType ?? ""}
                  onChange={(e) =>
                    set({
                      enneagramType: e.target.value,
                      enneagramWing: isValidEnneagramWing(e.target.value, person.enneagramWing)
                        ? person.enneagramWing
                        : undefined,
                      enneagramEstimates: undefined,
                    })
                  }
                />
                <SelectInput
                  options={validEnneagramWings(person.enneagramType).map((n) => ({
                    value: n,
                    label: `w${n}`,
                  }))}
                  placeholder="Wing"
                  value={
                    isValidEnneagramWing(person.enneagramType, person.enneagramWing)
                      ? person.enneagramWing
                      : ""
                  }
                  onChange={(e) => set({ enneagramWing: e.target.value })}
                />
                <SelectInput
                  options={INSTINCTS.map((i) => ({ value: i, label: i }))}
                  placeholder="Instinct"
                  value={person.enneagramInstinct ?? ""}
                  onChange={(e) => set({ enneagramInstinct: e.target.value })}
                />
              </div>
            </Field>
            <Field label="Attachment style (optional)">
              <SelectInput
                options={["Secure", "Anxious", "Dismissive Avoidant", "Fearful Avoidant"].map(
                  (v) => ({
                    value: v,
                    label: v,
                  }),
                )}
                value={person.attachment ?? ""}
                onChange={(e) =>
                  set({ attachment: e.target.value, attachmentEstimates: undefined })
                }
              />
            </Field>
          </>
        )}
      </div>

      {!chartOnly && (
        <div className="mt-7 border-t border-border pt-6">
          <p className="tracking-cosmic mb-3 text-[0.65rem] text-primary/80">Core assessments</p>
          <div className="flex flex-wrap gap-2">
            {core.map((assessment) => (
              <Link
                key={assessment.slug}
                to="/assessment/$kind"
                params={{ kind: assessment.slug }}
                search={{ person: index }}
                className="rounded-full border border-border bg-card/60 px-4 py-2 text-xs text-foreground transition-colors hover:border-primary/60 hover:text-primary"
              >
                {assessment.label}
                <span
                  className={
                    assessment.completed ? "ml-2 text-primary" : "ml-2 text-muted-foreground"
                  }
                >
                  {assessment.completed
                    ? `✓ Completed${assessment.detail ? ` · ${assessment.detail}` : ""}`
                    : assessment.manual
                      ? `· Manually entered${assessment.detail ? ` · ${assessment.detail}` : ""}`
                      : "· Not yet taken"}
                </span>
              </Link>
            ))}
          </div>

          {additional.length > 0 ? (
            <div className="mt-5">
              <button
                type="button"
                aria-expanded={showAdditional}
                onClick={() => setShowAdditional((value) => !value)}
                className="text-xs text-primary transition-colors hover:text-gold"
              >
                {showAdditional
                  ? "Hide additional assessments"
                  : `View all assessments · ${additional.length}`}
              </button>

              {showAdditional ? (
                <div className="mt-4 space-y-4">
                  {categories.map((group) => (
                    <div key={group.category}>
                      <p className="mb-2 text-[0.65rem] uppercase tracking-[0.12em] text-muted-foreground">
                        {group.category}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {group.entries.map((assessment) => (
                          <Link
                            key={assessment.slug}
                            to="/tests/$slug"
                            params={{ slug: assessment.slug }}
                            search={{ r: undefined, person: index }}
                            className="rounded-full border border-border bg-card/60 px-4 py-2 text-xs text-foreground transition-colors hover:border-primary/60 hover:text-primary"
                          >
                            {assessment.label}
                            <span
                              className={
                                assessment.completed
                                  ? "ml-2 text-primary"
                                  : "ml-2 text-muted-foreground"
                              }
                            >
                              {assessment.completed
                                ? `✓ Completed${
                                    assessment.detail
                                      ? ` · ${assessment.detail}`
                                      : " · Review / retake"
                                  }`
                                : "· Not yet taken"}
                            </span>
                          </Link>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              ) : null}
            </div>
          ) : null}
        </div>
      )}
    </div>
  );
}

function InputPage() {
  const snapshot = usePremiumAccess();
  const dossierAccess = productAccessPresentation(snapshot, "dossier");
  const { mode } = Route.useSearch();
  const session = useSession();
  const navigate = useNavigate();
  const [error, setError] = useState<string | null>(null);
  const hasP2 = Boolean(session.p2);
  const chartOnly = mode === "natal" || mode === "synastry";

  const submit = () => {
    const p = session.p1;
    if (!p.name.trim() && !canGenerateDossier(session)) {
      setError("A name is required for Person 1.");
      return;
    }
    if (chartOnly && (!p.dob || !p.birthPlace.trim())) {
      setError("Enter your birth date and birth location to generate a chart.");
      return;
    }
    if (
      mode === "synastry" &&
      (!session.p2?.name.trim() || !session.p2.dob || !session.p2.birthPlace.trim())
    ) {
      setError("Enter a name, birth date and birth location for Person 2.");
      return;
    }
    const partial = (x: { dob: string; birthPlace: string }) =>
      Boolean(x.dob) !== Boolean(x.birthPlace.trim());
    if (partial(p) || (session.p2 && partial(session.p2))) {
      setError(
        "For a natal chart we need both date of birth and city/state. Fill in both, or leave both blank to skip the astrology section.",
      );
      return;
    }
    setError(null);
    setSession({ charts: undefined, dossier: undefined });
    navigate({ to: "/report" });
  };

  return (
    <main className="relative min-h-screen">
      <StarField count={50} />
      <div className="relative mx-auto max-w-4xl px-5 py-16">
        <Link to="/" className="text-xs text-muted-foreground hover:text-primary">
          ← Cosmic Dossier
        </Link>

        <h1 className="font-display mt-6 text-3xl text-gold">
          {mode === "natal"
            ? "Generate Your Personal Chart"
            : mode === "synastry"
              ? "Generate Two Charts for Synastry"
              : mode === "profile"
                ? "Complete Your Personality Profile"
                : "Create your Cosmic Dossier"}
        </h1>
        {mode === "synastry" && (
          <p className="mt-3 text-sm text-muted-foreground">
            {dossierAccess === "owned"
              ? "Full relationship analysis included with your unlocked Dossier."
              : dossierAccess === "available"
                ? "Free preview · Full relationship analysis with the existing $4 report unlock."
                : "Free preview · Check full report access when you open your Dossier."}
          </p>
        )}

        <div className="mt-8 animate-drift-in">
          <SectionTitle kicker="Step one">Person 1</SectionTitle>
          <PersonCard
            profileOnly={mode === "profile"}
            chartOnly={chartOnly}
            index={1}
            person={session.p1}
            onChange={(p1) => setSession((s) => ({ ...s, p1, dossier: undefined }))}
          />
        </div>

        {mode !== "natal" && mode !== "profile" && (
          <div className="mt-14">
            <SectionTitle
              kicker={
                mode === "synastry" ? "Required for synastry" : "Optional · unlocks ❤️ synastry"
              }
            >
              Person 2
            </SectionTitle>
            {hasP2 && session.p2 ? (
              <>
                <PersonCard
                  chartOnly={chartOnly}
                  index={2}
                  person={session.p2}
                  onChange={(p2) => setSession((s) => ({ ...s, p2, dossier: undefined }))}
                />
                <CButton
                  variant="ghost"
                  className="mt-3 text-xs"
                  onClick={() => {
                    if (
                      window.confirm(
                        "Remove Person 2 and their local relationship report? Account-saved assessments and purchases are unaffected.",
                      )
                    ) {
                      setSession((s) => ({
                        ...s,
                        p2: null,
                        charts: undefined,
                        dossier: undefined,
                      }));
                    }
                  }}
                >
                  Remove Person 2
                </CButton>
              </>
            ) : (
              <button
                onClick={() =>
                  setSession((s) => ({
                    ...s,
                    p2: emptyPerson(),
                    dossier: undefined,
                    charts: undefined,
                  }))
                }
                className="panel w-full px-6 py-10 text-center font-display text-xl text-muted-foreground transition-colors hover:text-primary"
              >
                + Add birth details for Person 2
              </button>
            )}
          </div>
        )}
        {mode === "natal" && hasP2 && (
          <p className="mt-6 text-sm text-muted-foreground">
            Your existing second person will be preserved.{" "}
            <Link to="/input" search={{}} className="text-primary underline">
              Manage existing dossier
            </Link>
            .
          </p>
        )}
        {mode === "profile" && (
          <p className="mt-6 text-sm text-muted-foreground">
            Birth details are optional. Existing chart information is preserved.{" "}
            <Link to="/input" search={{}} className="text-primary underline">
              Manage all profile details
            </Link>
            .
          </p>
        )}
        {error ? <p className="mt-8 text-sm text-destructive">{error}</p> : null}

        <div className="mt-10 flex flex-wrap items-center gap-4">
          <CButton onClick={submit}>
            {mode === "natal"
              ? "Generate Personal Chart"
              : mode === "synastry"
                ? "Generate Synastry Preview"
                : "Generate Report"}
          </CButton>
          <span className="text-xs text-muted-foreground">
            Chart is calculated from real ephemeris data, then read by the synthesis engine — no AI,
            no API keys.
          </span>
        </div>
      </div>
    </main>
  );
}
