import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { StarField } from "@/components/cosmic/StarField";
import { GoldLink, SectionTitle } from "@/components/cosmic/ui";
import { systemBySlug } from "@/lib/systems";

const astrologyMechanics = [
  [
    "☉",
    "Sun sign",
    "In astrological tradition, the Sun symbolizes identity, vitality and conscious self-expression.",
  ],
  [
    "☽",
    "Moon sign",
    "The Moon represents emotional needs, habitual responses and the search for security.",
  ],
  [
    "ASC",
    "Rising sign",
    "The Ascendant symbolizes outward presentation and the way a person approaches unfamiliar situations.",
  ],
  [
    "♄",
    "Planetary placements",
    "Mercury, Venus, Mars and the other planets represent different symbolic themes, from communication to ambition.",
  ],
  [
    "⌂",
    "The twelve houses",
    "Houses organize the chart into life domains such as home, relationships, work and public identity.",
  ],
  [
    "△ □ ☍",
    "Planetary aspects",
    "Angular relationships between placements are traditionally interpreted as themes of ease, tension or integration.",
  ],
];
const astrologyHistory = [
  [
    "Ancient Mesopotamia",
    "Celestial observations and omen traditions developed over centuries, laying foundations for later astrology.",
  ],
  [
    "Hellenistic period",
    "Natal astrology developed into a recognizable system of signs, planets, houses and aspects.",
  ],
  [
    "Medieval and Renaissance periods",
    "Scholars in Islamic and European traditions translated, preserved and expanded astrological texts.",
  ],
  [
    "20th century",
    "Writers including Dane Rudhyar and Liz Greene emphasized psychological and archetypal interpretations.",
  ],
  [
    "Today",
    "Astrology continues as a symbolic tradition, distinct from evidence-based psychological assessment.",
  ],
];
const astrologyFaqs = [
  [
    "What is the difference between the Sun, Moon and Rising signs?",
    "Traditionally, the Sun symbolizes identity, the Moon emotional needs, and the Rising sign outward presentation. These are interpretive conventions, not measured personality traits.",
  ],
  [
    "Why does exact birth time matter?",
    "The Ascendant and house boundaries depend on the time and location of birth. The Moon can also change signs during a day, so an approximate time may introduce uncertainty.",
  ],
  [
    "Can I explore astrology without knowing my birth time?",
    "Many planetary positions can be estimated from the birth date, but the Ascendant and houses cannot be established reliably. Avoid treating an assumed birth time as an observed fact.",
  ],
  [
    "Is astrology scientifically validated?",
    "No. Accurate astronomical calculations do not establish the validity of astrological personality interpretations or predictions.",
  ],
  [
    "How does Cosmic Dossier combine astrology and psychology?",
    "Astrological symbolism is explored alongside psychological assessment results as a separate interpretive lens. Similarities can prompt reflection but do not validate either framework.",
  ],
  [
    "What is the difference between natal astrology and synastry?",
    "Natal astrology interprets one birth chart. Synastry compares two charts to explore traditional symbolic relationship themes, not to predict compatibility or relationship outcomes.",
  ],
];

export const Route = createFileRoute("/systems/$slug")({
  loader: ({ params }) => {
    const system = systemBySlug(params.slug);
    if (!system) throw notFound();
    return system;
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return { meta: [{ title: "Not found — Cosmic Dossier" }] };
    }
    return {
      meta: [
        { title: `${loaderData.name} — Cosmic Dossier` },
        { name: "description", content: loaderData.whatItIs.slice(0, 155) },
        { property: "og:title", content: `${loaderData.name} — Cosmic Dossier` },
        { property: "og:description", content: loaderData.tagline },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: SystemPage,
});

function SystemPage() {
  const system = Route.useLoaderData();

  return (
    <main className="relative min-h-screen">
      <StarField count={35} />
      <article className="relative mx-auto max-w-3xl px-5 py-16 sm:py-20">
        <Link to="/" className="text-xs text-muted-foreground hover:text-primary">
          ← Cosmic Dossier
        </Link>

        <header className="mt-8">
          {system.slug === "astrology" ? (
            <img
              src="/brand/editorial-emblem.svg"
              alt=""
              width={96}
              height={96}
              className="h-24 w-24"
            />
          ) : (
            <p className="text-4xl">{system.glyph}</p>
          )}
          <SectionTitle as="h1">{system.name}</SectionTitle>
          <p className="mt-4 text-lg italic leading-relaxed text-foreground/75">{system.tagline}</p>
        </header>

        {system.slug === "astrology" && (
          <section aria-label="Generate your charts" className="mt-8 grid gap-4 sm:grid-cols-2">
            <Link
              to="/input"
              search={{ mode: "natal" }}
              className="panel flex flex-col gap-3 rounded-xl border border-primary/40 p-6 transition-colors hover:border-primary"
            >
              <span aria-hidden="true" className="text-3xl text-gold">
                ☉
              </span>
              <h2 className="font-display text-xl text-gold">Generate Your Personal Chart</h2>
              <p className="text-sm text-muted-foreground">
                Explore your Sun, Moon, Rising, planetary placements, houses and aspects.
              </p>
              <span className="mt-auto text-sm text-primary">Generate Natal Chart →</span>
            </Link>
            <Link
              to="/input"
              search={{ mode: "synastry" }}
              className="panel flex flex-col gap-3 rounded-xl border border-primary/40 p-6 transition-colors hover:border-primary"
            >
              <span aria-hidden="true" className="text-3xl text-gold">
                ♡
              </span>
              <h2 className="font-display text-xl text-gold">Generate Two Charts for Synastry</h2>
              <p className="text-sm text-muted-foreground">
                Explore the symbolic relationship themes between two birth charts.
              </p>
              <p className="text-xs text-muted-foreground">
                Free preview · Full analysis with the existing $4 unlock
              </p>
              <span className="mt-auto text-sm text-primary">Generate Synastry Charts →</span>
            </Link>
          </section>
        )}

        <div className="panel mt-8 p-6 sm:p-9">
          <h2 className="font-display text-xl text-gold">What it is</h2>
          <p className="mt-3 text-[0.98rem] leading-8 text-foreground/90">{system.whatItIs}</p>
        </div>

        {system.slug === "astrology" && (
          <section className="panel mt-6 p-6 sm:p-8">
            <h2 className="font-display text-xl text-gold">Understanding your natal chart</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              A natal chart is more than a zodiac sign. Its traditional symbolic vocabulary includes
              several layers, each offering a different starting point for reflection.
            </p>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {astrologyMechanics.map(([glyph, title, description]) => (
                <div key={title} className="rounded-lg border border-border p-4">
                  <span aria-hidden="true" className="text-2xl text-gold">
                    {glyph}
                  </span>
                  <h3 className="mt-2 font-display text-base text-foreground">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {description}
                  </p>
                </div>
              ))}
            </div>
            <a
              href="/articles/sun-moon-rising-chart-rulers"
              className="mt-5 inline-block text-sm text-primary hover:text-gold"
            >
              Explore the Big Three and chart rulers →
            </a>
          </section>
        )}

        <div className="panel mt-6 p-6 sm:p-8">
          <h2 className="font-display text-xl text-gold">A little history</h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{system.history}</p>
          {system.slug === "astrology" && (
            <ol className="mt-5 space-y-5 border-l border-border pl-5">
              {astrologyHistory.map(([period, description]) => (
                <li key={period}>
                  <h3 className="text-sm font-semibold text-gold">{period}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                    {description}
                  </p>
                </li>
              ))}
            </ol>
          )}
        </div>

        <div className="panel mt-6 p-6 sm:p-8">
          <h2 className="font-display text-xl text-gold">How Cosmic Dossier uses it</h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{system.howWeUseIt}</p>
        </div>

        <div className="panel mt-6 p-6 sm:p-8">
          <h2 className="font-display text-xl text-gold">Good to know</h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{system.goodToKnow}</p>
        </div>

        {system.slug === "astrology" && (
          <>
            <section className="panel mt-6 p-6 sm:p-8">
              <p className="text-xs uppercase tracking-widest text-gold">
                Sample dossier · Illustrative
              </p>
              <h2 className="mt-3 font-display text-xl text-gold">
                A glimpse inside the natal layer
              </h2>
              <div className="mt-5 grid grid-cols-3 gap-2 text-center">
                {[
                  ["☉", "Sun", "Scorpio"],
                  ["☽", "Moon", "Aries"],
                  ["ASC", "Rising", "Cancer"],
                ].map(([glyph, label, sign]) => (
                  <div key={label} className="rounded-lg border border-border px-2 py-4">
                    <span aria-hidden="true" className="text-xl text-gold">
                      {glyph}
                    </span>
                    <p className="mt-2 text-xs text-muted-foreground">{label}</p>
                    <p className="mt-1 text-sm font-semibold text-foreground">{sign}</p>
                  </div>
                ))}
              </div>
              <h3 className="mt-5 text-sm font-semibold text-gold">Symbolic synthesis</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Within astrological tradition, this illustrative combination brings together themes
                of emotional depth, instinctive independence and protective outward presentation. It
                invites questions about how someone balances privacy, initiative and connection,
                rather than asserting that these qualities are present.
              </p>
              <div className="mt-4 rounded-lg border border-border p-4">
                <h3 className="text-sm font-semibold text-gold">Cross-system exploration</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  Psychological assessment results may offer complementary or contrasting
                  perspectives. Neither framework is used to validate the other. This example is
                  illustrative, not a calculated report.
                </p>
              </div>
              <div className="mt-5">
                <GoldLink to="/build">Build My Dossier</GoldLink>
              </div>
            </section>
            <section className="panel mt-6 p-6 sm:p-8">
              <h2 className="font-display text-xl text-gold">Natal astrology vs. synastry</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                Natal astrology explores one chart, while synastry compares two. Both use the same
                symbolic vocabulary, but ask different questions.
              </p>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                <div className="rounded-lg border border-border p-4">
                  <h3 className="font-display text-base text-gold">Natal astrology</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    One birth chart. Explore traditional themes of identity, emotional needs and
                    life domains within an individual dossier.
                  </p>
                </div>
                <div className="rounded-lg border border-border p-4">
                  <h3 className="font-display text-base text-gold">Synastry</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    Two birth charts. Explore symbolic relationship dynamics, without treating chart
                    aspects as evidence of compatibility.
                  </p>
                </div>
              </div>
              <Link
                to="/systems/$slug"
                params={{ slug: "synastry" }}
                className="mt-5 inline-block text-sm text-primary hover:text-gold"
              >
                Explore Synastry →
              </Link>
            </section>
            <section className="panel mt-6 p-6 sm:p-8">
              <h2 className="font-display text-xl text-gold">Frequently asked questions</h2>
              <div className="mt-4 divide-y divide-border">
                {astrologyFaqs.map(([question, answer]) => (
                  <details key={question} className="py-4">
                    <summary className="cursor-pointer text-sm font-medium text-foreground hover:text-gold">
                      {question}
                    </summary>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{answer}</p>
                  </details>
                ))}
              </div>
            </section>
          </>
        )}

        <div className="mt-10 flex flex-wrap items-center gap-4">
          <GoldLink to="/build">Build My Dossier</GoldLink>
          {["mbti", "enneagram", "big-five"].includes(system.slug) ? (
            <Link
              to="/tests/$slug"
              params={{ slug: system.slug }}
              search={{ r: undefined, person: 1 }}
              className="text-sm text-primary hover:text-gold"
            >
              Take the free test
            </Link>
          ) : null}
          {system.slug === "mbti" ? (
            <Link to="/mbti" className="text-xs text-primary hover:text-gold">
              Explore all 16 types →
            </Link>
          ) : null}
          {system.slug === "astrology" ? (
            <Link to="/zodiac" className="text-xs text-primary hover:text-gold">
              Explore all 12 signs →
            </Link>
          ) : null}
          {system.slug === "astrology" ? (
            <Link
              to="/systems/$slug"
              params={{ slug: "synastry" }}
              className="inline-flex min-h-11 items-center text-sm text-primary hover:text-gold"
            >
              Explore Synastry →
            </Link>
          ) : null}
          {["astrology", "synastry"].includes(system.slug) && (
            <div className="w-full space-y-3">
              <a
                href="/guides/astrology-and-synastry"
                className="block text-sm text-primary hover:text-gold"
              >
                Read the complete natal charts and synastry guide →
              </a>
              <a
                href={
                  system.slug === "astrology"
                    ? "/articles/sun-moon-rising-chart-rulers"
                    : "/articles/synastry-chart-explained"
                }
                className="block text-sm text-primary hover:text-gold"
              >
                {" "}
                {system.slug === "astrology"
                  ? "Explore Sun, Moon, rising and chart rulers"
                  : "Learn how synastry charts work"}{" "}
                →
              </a>
              <a
                href="/articles/astrology-symbolic-systems"
                className="block text-sm text-primary hover:text-gold"
              >
                Browse Astrology &amp; Synastry articles →
              </a>
            </div>
          )}
          <Link to="/articles" className="text-xs text-muted-foreground hover:text-primary">
            Explore the article library →
          </Link>
        </div>
      </article>
    </main>
  );
}
