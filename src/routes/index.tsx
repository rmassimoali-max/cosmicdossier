import { getCompleteDossierAvailability } from "@/lib/dossier-access/access.functions";
import { CompleteDossierOffer } from "@/components/cosmic/CompleteDossierOffer";
import { PremiumProductAccess } from "@/components/cosmic/PremiumProductAccess";
import { usePremiumAccess } from "@/lib/dossier-access/presentation-context";
import {
  productAccessPresentation,
  displayedPassPrice,
  displayDollars,
  verifiedAccess,
} from "@/lib/dossier-access/presentation";
import { useRef, useState } from "react";
import { Link, createFileRoute } from "@tanstack/react-router";
import { StarField } from "@/components/cosmic/StarField";
import { ARCHETYPES } from "@/lib/archetypes";
import { evolutionaryAvailability } from "@/lib/assessments/evolutionary/assessment.functions";
import { assessmentAvailability } from "@/lib/assessments/comprehensive-psy5/assessment.functions";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Personality Synthesis Report | Cosmic Dossier" },
      {
        name: "description",
        content:
          "Combine personality assessments, attachment styles and optional astrology into one cohesive report. Discover patterns, strengths and blind spots in your results.",
      },
      { property: "og:title", content: "Personality Synthesis Report | Cosmic Dossier" },
      {
        property: "og:description",
        content:
          "Natal chart, MBTI, Enneagram, attachment style and Big Five woven into one cross-referenced personality dossier.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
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
  component: Landing,
});
const SAMPLE_EXCERPTS = [
  {
    quote:
      "You build accurate maps of situations before you enter them. The cost is that you can understand a relationship more clearly than you allow yourself to feel it.",
    source: "Sample dossier · Core Pattern",
  },
  {
    quote:
      "Your need for closeness and your need for control are the same need wearing two coats. Partners experience this as warmth that occasionally tightens.",
    source: "Sample dossier · Attachment Lens",
  },
  {
    quote:
      "You don't avoid conflict because you're easygoing. You avoid it because you've already run the argument in your head and decided it isn't worth the mess.",
    source: "Sample dossier · Growth Edges",
  },
];
const TOPICS = [
  { id: "attachment-relationships", label: "Attachment & Relationships" },
  { id: "personality-types-traits", label: "Personality Types & Traits" },
  { id: "clinical-personality-disorders", label: "Clinical Guides & Personality Disorders" },
  { id: "astrology-symbolic-systems", label: "Astrology & Zodiac" },
  { id: "therapy-treatment-approaches", label: "Therapy & Treatment Approaches" },
  {
    id: "personality-development-psychodynamic-theory",
    label: "Personality Development & Psychodynamic Theory",
  },
  { id: "anxiety-disorders", label: "Anxiety & Anxiety Disorders" },
  { id: "trauma-and-stressor-disorders", label: "Trauma & Stressor-Related Disorders" },
];

function Landing() {
  const { available, evolutionaryAvailable, passAvailable } = Route.useLoaderData();
  const snapshot = usePremiumAccess();
  const psy5Access = productAccessPresentation(snapshot, "psy5");
  const evolutionaryAccess = productAccessPresentation(snapshot, "evolutionary");
  const passPrice = displayedPassPrice(snapshot);
  const completeAccess = verifiedAccess(snapshot)?.hasCompleteAccess === true;
  const [active, setActive] = useState(0);
  const track = useRef<HTMLDivElement>(null);

  return (
    <main className="relative min-h-screen overflow-hidden">
      <StarField />
      <section className="relative mx-auto max-w-4xl px-5 pt-24 pb-12 text-center sm:pt-28">
        <img
          src="/brand/full-signature.svg"
          alt="Cosmic Dossier. The architecture of who you are. Psychology, personality, self-discovery."
          width={1200}
          height={430}
          className="mx-auto mb-8 h-auto w-full max-w-2xl"
        />
        <h1 className="font-display text-4xl leading-tight text-gold sm:text-6xl">
          Your personality, synthesized into one clear pattern.
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
          Take one assessment or several—Cosmic Dossier cross-references your results across
          psychology, personality, and optional astrology into a single cohesive report.
        </p>
        <Link
          to="/build"
          className="halo mt-8 inline-flex min-h-12 items-center rounded-full px-7 py-3 font-display text-xl text-primary-foreground"
          style={{ background: "var(--gradient-gold)" }}
        >
          Build My Dossier →
        </Link>
        <p className="mt-4 text-xs text-muted-foreground">
          {completeAccess
            ? "Complete access active · All three premium products unlocked"
            : passAvailable
              ? passPrice === null
                ? "Free preview · View your premium access"
                : passPrice < 1000
                  ? `Free preview · Your Complete Pass upgrade: ${displayDollars(passPrice)}`
                  : "Free preview · Individual unlocks from $4 · Complete Pass $10"
              : "Free preview · $4 one-time full report unlock · no account required"}
        </p>
      </section>

      {passAvailable && (
        <section className="relative mx-auto max-w-5xl px-5 pb-12">
          <CompleteDossierOffer />
        </section>
      )}

      <section className="relative mx-auto max-w-5xl px-5 pb-12">
        <div className="panel rounded-2xl border border-primary/60 p-6 sm:p-9">
          <h2 className="font-display text-3xl text-gold">
            Why one report beats a dozen test results
          </h2>
          <p className="mt-4 leading-relaxed text-foreground">
            Most personality sites leave you with disconnected labels—an MBTI type here, an
            attachment style there, and no clue how they actually interact. Our synthesis engine
            reads your completed assessments together, spotting the underlying patterns, blind
            spots, and contradictions that single tests miss. Start with what you already know, add
            more assessments whenever you're ready, and watch your dossier evolve into a complete
            map of how you operate.
          </p>
        </div>
      </section>

      <section className="relative mx-auto max-w-5xl px-5 pb-12">
        <h2 className="mb-5 text-center font-display text-3xl">Choose your starting point</h2>
        <div className="grid gap-4 md:grid-cols-2">
          <article className="panel flex min-w-0 flex-col p-5">
            <h3 className="font-display text-2xl text-gold">Core &amp; Free Assessments</h3>
            <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
              Build your dossier from our growing library of psychology and personality tests.
            </p>
            <Link to="/tests" className="mt-5 flex min-h-11 items-center text-primary">
              Browse Assessments →
            </Link>
          </article>
          <article className="panel flex min-w-0 flex-col p-5">
            <h3 className="font-display text-2xl text-gold">
              Astrology &amp; Synastry (Optional Layer)
            </h3>
            <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
              Add your natal chart or compare two charts as symbolic context for your report.
            </p>
            <Link
              to="/systems/$slug"
              params={{ slug: "astrology" }}
              className="mt-5 flex min-h-11 items-center text-primary"
            >
              Explore Astrology →
            </Link>
          </article>
          {available && (
            <article
              className={`panel flex min-w-0 flex-col p-5 ${evolutionaryAvailable ? "" : "md:col-span-2"}`}
            >
              <h3 className="font-display text-2xl text-gold">216-Item Comprehensive Inventory</h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                Want a standalone clinical deep-dive? Take our 33-scale PSY-5 psychological trait
                profile.
              </p>
              <p className="mt-2 text-xs text-muted-foreground">
                Educational, not a clinical diagnosis.
              </p>
              <PremiumProductAccess product="psy5" />
              <a
                href="/assessments/comprehensive-psy5-personality-inventory"
                className="mt-5 flex min-h-11 items-center text-primary"
              >
                {psy5Access === "owned"
                  ? "Open Full Assessment →"
                  : psy5Access === "available"
                    ? "Unlock Full Assessment →"
                    : "Open Assessment →"}
              </a>
            </article>
          )}
          {evolutionaryAvailable && (
            <article
              className={`panel flex min-w-0 flex-col p-5 ${available ? "" : "md:col-span-2"}`}
            >
              <h3 className="font-display text-2xl text-gold">
                Evolutionary Personality &amp; Clinical Distress Inventory
              </h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                Explore personality styles, recent distress and motivational polarities in a
                120-item inventory with a free results preview and optional detailed printable
                report.
              </p>
              <p className="mt-2 text-xs text-muted-foreground">
                Account required. Educational, not clinically validated or diagnostic.
              </p>
              <PremiumProductAccess product="evolutionary" />
              <a
                href="/assessments/evolutionary-personality-inventory"
                className="mt-5 flex min-h-11 items-center text-primary"
              >
                {evolutionaryAccess === "available" ? "Start Assessment →" : "Open Assessment →"}
              </a>
            </article>
          )}
        </div>
      </section>

      <section className="relative mx-auto max-w-5xl px-5 pb-12">
        <h2 id="sample-dossier" className="mb-5 text-center font-display text-3xl">
          Sample dossier excerpts
        </h2>
        <div
          ref={track}
          className="flex snap-x snap-mandatory gap-4 overflow-x-auto md:grid md:grid-cols-3"
          onScroll={(event) => {
            const el = event.currentTarget;
            const first = el.children.item(0);
            const second = el.children.item(1);
            if (!first || !second) return;
            const width = second.getBoundingClientRect().left - first.getBoundingClientRect().left;
            if (width > 0)
              setActive(Math.min(SAMPLE_EXCERPTS.length - 1, Math.round(el.scrollLeft / width)));
          }}
        >
          {SAMPLE_EXCERPTS.map((e) => (
            <figure key={e.source} className="panel min-w-0 shrink-0 basis-full snap-start p-6">
              <blockquote className="text-sm leading-relaxed text-foreground/90">
                “{e.quote}”
              </blockquote>
              <figcaption className="mt-4 text-xs text-muted-foreground">{e.source}</figcaption>
            </figure>
          ))}
        </div>
        <div className="flex justify-center md:hidden">
          {SAMPLE_EXCERPTS.map((e, i) => (
            <button
              key={e.source}
              type="button"
              aria-label={`Show sample ${i + 1}`}
              aria-pressed={active === i}
              className="flex h-11 w-11 items-center justify-center"
              onClick={() => {
                const el = track.current;
                const child = el?.children[i];
                if (el && child)
                  el.scrollTo({
                    left:
                      child.getBoundingClientRect().left -
                      el.getBoundingClientRect().left +
                      el.scrollLeft,
                  });
              }}
            >
              <span
                className={`h-2.5 w-2.5 rounded-full ${active === i ? "bg-primary" : "bg-muted-foreground/40"}`}
              />
            </button>
          ))}
        </div>
        <p className="mt-3 text-center text-xs text-muted-foreground">
          Fictional examples for illustration, not your actual results.
        </p>
      </section>

      <section className="relative mx-auto max-w-5xl px-6 pb-12">
        <p className="tracking-cosmic text-center text-xs text-primary/80">Which one are you?</p>
        <h2 className="mt-3 text-center font-display text-3xl text-foreground/95 sm:text-4xl">
          Eight recognizable archetypes
        </h2>
        <p className="mx-auto mt-3 max-w-lg text-center text-sm text-muted-foreground">
          Explore eight illustrative personality patterns.
        </p>
        <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {ARCHETYPES.map((a) => (
            <li key={a.slug}>
              <Link
                to="/archetype/$slug"
                params={{ slug: a.slug }}
                className="panel flex h-full flex-col items-center gap-2 px-3 py-4 text-center transition-transform duration-300 hover:-translate-y-1"
              >
                <span className="text-2xl">{a.symbol}</span>
                <span className="font-display text-base text-foreground">{a.name}</span>
                <span className="text-[0.7rem] leading-snug text-muted-foreground">
                  {a.tagline}
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-6 text-center">
          <Link
            to="/archetype"
            className="inline-flex min-h-11 items-center rounded-full border border-primary/40 px-6 py-3 text-sm text-primary transition-colors hover:bg-primary/10 focus-visible:outline-2 focus-visible:outline-ring"
          >
            Explore All Eight Archetypes
          </Link>
        </div>
      </section>

      <section className="relative mx-auto max-w-5xl px-5 pb-16">
        <h2 className="mb-5 text-center font-display text-3xl">The Dossier Library</h2>
        <div className="grid gap-3 sm:grid-cols-2">
          {TOPICS.map((topic) => (
            <a
              key={topic.id}
              href={`/articles/${topic.id}`}
              className="panel flex min-h-14 items-center justify-between gap-3 p-4 text-primary"
            >
              <span>{topic.label}</span>
              <span aria-hidden="true">→</span>
            </a>
          ))}
        </div>
      </section>
    </main>
  );
}
