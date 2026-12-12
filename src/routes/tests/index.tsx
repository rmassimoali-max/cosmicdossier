import { createFileRoute, Link } from "@tanstack/react-router";
import { StarField } from "@/components/cosmic/StarField";
import { GoldLink, SectionTitle } from "@/components/cosmic/ui";
import { evolutionaryAvailability } from "@/lib/assessments/evolutionary/assessment.functions";
import { assessmentAvailability } from "@/lib/assessments/comprehensive-psy5/assessment.functions";
import { TEST_CATEGORIES, testsInCategory } from "@/lib/tests";

export const Route = createFileRoute("/tests/")({
  loader: async () => {
    const [psy5, evolutionary] = await Promise.all([
      assessmentAvailability(),
      evolutionaryAvailability(),
    ]);
    return { available: psy5.available, evolutionaryAvailable: evolutionary.available };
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
  const { available, evolutionaryAvailable } = Route.useLoaderData();
  return (
    <main className="relative min-h-screen">
      <StarField count={45} />
      <div className="relative mx-auto max-w-4xl px-5 py-16 sm:py-20">
        <SectionTitle as="h1" kicker="THE TEST LIBRARY">
          Know the instrument.
        </SectionTitle>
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
            <a
              href="/assessments/comprehensive-psy5-personality-inventory"
              className="mt-5 inline-flex rounded-md bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground hover:opacity-90"
            >
              Unlock Full Assessment ($4.00)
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
              then optionally unlock your detailed report and printable PDF for $4.00.
            </p>
            <p className="mt-2 text-xs text-muted-foreground">
              Account required. Original educational instrument without validated clinical
              thresholds; not a diagnosis.
            </p>
            <a
              href="/assessments/evolutionary-personality-inventory"
              className="mt-5 inline-flex rounded-md bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground hover:opacity-90"
            >
              Start Assessment →
            </a>
          </section>
        )}
        {(available || evolutionaryAvailable) && (
          <h2 className="mb-5 mt-10 font-display text-2xl text-gold">Free Assessments</h2>
        )}
        <p className="-mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
          All assessments listed below are free and can be completed without an account. They draw
          on published research and psychological frameworks, and are scored in your browser. If you
          choose to save results to your account, those results are stored securely with your
          account. Each result can contribute to your Cosmic Dossier alongside your other completed
          assessments.
        </p>

        {TEST_CATEGORIES.map((category) => {
          const tests = testsInCategory(category);
          if (tests.length === 0) return null;
          return (
            <section key={category} className="mt-12">
              <div className="flex items-center gap-3 text-xs text-primary/80">
                <span className="tracking-cosmic">{category.toUpperCase()}</span>
                <span className="h-px flex-1 bg-primary/20" />
              </div>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                {tests.map((test) => (
                  <Link
                    key={test.slug}
                    to="/tests/$slug"
                    params={{ slug: test.slug }}
                    search={{ r: undefined, person: 1 }}
                    className="panel flex flex-col p-6 transition-transform duration-300 hover:-translate-y-0.5"
                  >
                    <h3 className="font-display text-2xl text-gold">{test.name}</h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                      {test.tagline}
                    </p>
                    <p className="mt-4 text-[0.7rem] uppercase tracking-widest text-primary/70">
                      {test.items.length} items · {test.minutes}
                    </p>
                  </Link>
                ))}
              </div>
            </section>
          );
        })}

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
