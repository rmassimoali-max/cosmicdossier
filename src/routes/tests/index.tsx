import { useState } from "react";
import { getCompleteDossierAvailability } from "@/lib/dossier-access/access.functions";
import { CompleteDossierOffer } from "@/components/cosmic/CompleteDossierOffer";
import { PremiumProductAccess } from "@/components/cosmic/PremiumProductAccess";
import { usePremiumAccess } from "@/lib/dossier-access/presentation-context";
import { productAccessPresentation } from "@/lib/dossier-access/presentation";
import { createFileRoute, Link } from "@tanstack/react-router";
import { StarField } from "@/components/cosmic/StarField";
import { GoldLink, SectionTitle } from "@/components/cosmic/ui";
import { evolutionaryAvailability } from "@/lib/assessments/evolutionary/assessment.functions";
import { assessmentAvailability } from "@/lib/assessments/comprehensive-psy5/assessment.functions";
import { TEST_CATEGORIES, TESTS, testsInCategory } from "@/lib/tests";

const quickStartPaths = [
  {
    id: "identity",
    label: "Exploring Identity & Core Traits",
    slugs: ["big-five", "enneagram"],
  },
  {
    id: "relationships",
    label: "Understanding Relationship Patterns",
    slugs: ["attachment-style", "rejection-sensitivity", "relational-apperception"],
  },
  {
    id: "defenses",
    label: "Mapping Defenses & Shadow Dynamics",
    slugs: [
      "defense-mechanisms",
      "maladaptive-schemas",
      "schema-modes",
      "dimensional-personality-style",
    ],
  },
] as const;

const recommendedForDossier = new Set([
  "big-five",
  "attachment-style",
  "defense-mechanisms",
  "maladaptive-schemas",
  "schema-modes",
  "dimensional-personality-style",
]);

export const Route = createFileRoute("/tests/")({
  loader: async () => {
    const [psy5, evolutionary, pass] = await Promise.all([
      assessmentAvailability(),
      evolutionaryAvailability(),
      getCompleteDossierAvailability(),
    ]);
    return {
      available: psy5.available,
      evolutionaryAvailable: evolutionary.available,
      passAvailable: pass.available,
    };
  },
  head: () => ({
    meta: [
      { title: "Free Personality, Attachment & Trait Tests | Cosmic Dossier" },
      {
        name: "description",
        content:
          "Free, anonymous psychological assessments — Big Five, attachment style, Dark Triad, sensory sensitivity and more. Instant results, no account, scored privately in your browser.",
      },
      {
        property: "og:title",
        content: "Free Personality, Attachment & Trait Tests | Cosmic Dossier",
      },
      {
        property: "og:description",
        content:
          "Free, anonymous psychological assessments with instant, privately scored results — each one connecting back to your full Cosmic Dossier.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: TestsHub,
});

function TestsHub() {
  const { available, evolutionaryAvailable, passAvailable } = Route.useLoaderData();
  const [selectedPath, setSelectedPath] = useState<(typeof quickStartPaths)[number]["id"] | null>(
    null,
  );
  const activePath = quickStartPaths.find((path) => path.id === selectedPath);
  const snapshot = usePremiumAccess();
  const psy5Access = productAccessPresentation(snapshot, "psy5");
  const evolutionaryAccess = productAccessPresentation(snapshot, "evolutionary");
  return (
    <main className="relative min-h-screen">
      <StarField count={45} />
      <div className="relative mx-auto max-w-4xl px-5 py-16 sm:py-20">
        <SectionTitle as="h1" kicker="THE TEST LIBRARY">
          Know the instrument.
        </SectionTitle>
        {passAvailable && (
          <div className="mt-6">
            <CompleteDossierOffer />
          </div>
        )}
        {available && (
          <section className="panel mt-6 border border-primary/40 p-6 sm:p-8">
            <p className="tracking-cosmic text-xs text-primary">PREMIUM ASSESSMENT</p>
            <h2 className="mt-3 font-display text-2xl text-gold">
              Comprehensive 5-Domain Personality &amp; Trait Inventory (216-Item Full Version)
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              An in-depth, scientifically grounded 33-scale psychological trait profile modeled on
              the PSY-5 framework. Includes detailed trait breakdowns and printable results.
            </p>
            <PremiumProductAccess product="psy5" large />
            <a
              href="/assessments/comprehensive-psy5-personality-inventory"
              className="mt-5 inline-flex rounded-md bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground hover:opacity-90"
            >
              {psy5Access === "owned"
                ? "Open Full Assessment →"
                : psy5Access === "available"
                  ? "Unlock Full Assessment →"
                  : "Open Assessment →"}
            </a>
          </section>
        )}
        {evolutionaryAvailable && (
          <section className="panel mt-6 border border-primary/40 p-6 sm:p-8">
            <p className="tracking-cosmic text-xs text-primary">PREMIUM ASSESSMENT · 120 ITEMS</p>
            <h2 className="mt-3 font-display text-2xl text-gold">
              Evolutionary Personality &amp; Clinical Distress Inventory
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Explore 15 personality styles, four recent distress domains, three motivational
              polarities and response-quality indicators. Complete the inventory for a free preview,
              then optionally unlock your detailed report and printable PDF.
            </p>
            <p className="mt-2 text-xs text-muted-foreground">
              Account required. Original educational instrument without validated clinical
              thresholds; not a diagnosis.
            </p>
            <PremiumProductAccess product="evolutionary" large />
            <a
              href="/assessments/evolutionary-personality-inventory"
              className="mt-5 inline-flex rounded-md bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground hover:opacity-90"
            >
              {evolutionaryAccess === "available" ? "Start Assessment →" : "Open Assessment →"}
            </a>
          </section>
        )}
        <section className="panel mt-10 p-4 sm:p-5" aria-labelledby="quick-start-heading">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 id="quick-start-heading" className="font-display text-xl text-gold">
              Not sure where to start?
            </h2>
            {activePath && (
              <button
                type="button"
                onClick={() => setSelectedPath(null)}
                className="min-h-11 text-sm text-primary underline decoration-primary/50 underline-offset-4 hover:text-gold focus-visible:outline-2 focus-visible:outline-ring"
              >
                Show all {TESTS.length} tests
              </button>
            )}
          </div>
          <div className="mt-3 grid gap-2 sm:grid-cols-3">
            {quickStartPaths.map((path) => (
              <button
                key={path.id}
                type="button"
                aria-pressed={selectedPath === path.id}
                aria-controls="free-assessments"
                onClick={() => setSelectedPath(selectedPath === path.id ? null : path.id)}
                className={`min-h-11 rounded-lg border px-3 py-2 text-left text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring ${selectedPath === path.id ? "border-primary bg-primary/15 text-gold" : "border-primary/25 text-foreground hover:border-primary/60 hover:text-gold"}`}
              >
                {path.label}
              </button>
            ))}
          </div>
          {selectedPath === "identity" && (
            <Link
              to="/archetype"
              className="mt-3 inline-flex min-h-11 items-center text-sm text-primary underline"
            >
              Explore Personality Archetypes →
            </Link>
          )}
          <p className="sr-only" role="status">
            {activePath
              ? `Showing ${activePath.slugs.length} recommended assessments`
              : `Showing all ${TESTS.length} assessments`}
          </p>
        </section>
        <section id="free-assessments" aria-labelledby="free-assessments-heading">
          <h2 id="free-assessments-heading" className="mb-5 mt-10 font-display text-2xl text-gold">
            Free Assessments ({TESTS.length})
          </h2>
          <p className="-mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
            All assessments listed below are free and can be completed without an account. They draw
            on published research and psychological frameworks, and are scored in your browser. If
            you choose to save results to your account, those results are stored securely with your
            account. Schema Modes saves completed results automatically, as explained before
            starting. Each result can contribute to your Cosmic Dossier alongside your other
            completed assessments.
          </p>

          {TEST_CATEGORIES.map((category) => {
            const tests = testsInCategory(category).filter(
              (test) => !activePath || activePath.slugs.some((slug) => slug === test.slug),
            );
            if (tests.length === 0) return null;
            return (
              <section key={category} data-assessment-category={category} className="mt-12">
                <div className="flex items-center gap-3">
                  <h3 className="assessment-label tracking-cosmic font-sans text-xs font-medium">
                    {category} ({tests.length})
                  </h3>
                  <span aria-hidden="true" className="assessment-divider h-px flex-1" />
                </div>
                <div
                  className={`mt-5 grid gap-4 sm:grid-cols-2${category === "Dark Traits" ? " sm:auto-rows-fr" : ""}`}
                >
                  {tests.map((test) => (
                    <Link
                      key={test.slug}
                      to="/tests/$slug"
                      params={{ slug: test.slug }}
                      search={{ r: undefined, person: 1 }}
                      className="panel assessment-card flex flex-col p-6 transition-all duration-300 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring motion-reduce:transition-none motion-reduce:hover:translate-y-0"
                    >
                      <h4 className="assessment-label font-display text-2xl">{test.name}</h4>
                      {recommendedForDossier.has(test.slug) && (
                        <span className="mt-2 w-fit rounded-full border border-primary/30 bg-primary/10 px-2.5 py-1 text-xs text-gold">
                          Recommended for Dossier
                        </span>
                      )}
                      <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                        {test.tagline}
                      </p>
                      <p className="assessment-label mt-4 text-[0.7rem] uppercase tracking-widest">
                        {test.items.length} items · {test.minutes}
                      </p>
                    </Link>
                  ))}
                </div>
              </section>
            );
          })}
        </section>

        <div className="panel mt-14 p-6 text-center sm:p-8">
          <p className="tracking-cosmic text-xs text-primary/80">THE DOSSIER CONNECTION</p>
          <h2 className="mt-2 font-display text-2xl text-gold">
            One test is a data point. Together, they reveal patterns.
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground">
            Each test here stands alone — but the Cosmic Dossier synthesis cross-reads your results
            alongside your other completed assessments and any astrology details you choose to add.
          </p>
          <GoldLink to="/input" className="mt-5 inline-flex">
            Build My Dossier →
          </GoldLink>
        </div>
      </div>
    </main>
  );
}
