import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { StarField } from "@/components/cosmic/StarField";
import { GoldLink, SectionTitle } from "@/components/cosmic/ui";
import { systemBySlug } from "@/lib/systems";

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
          <p className="text-4xl">{system.glyph}</p>
          <SectionTitle>{system.name}</SectionTitle>
          <p className="mt-4 text-lg italic leading-relaxed text-foreground/75">{system.tagline}</p>
        </header>

        <div className="panel mt-8 p-6 sm:p-9">
          <h2 className="font-display text-xl text-gold">What it is</h2>
          <p className="mt-3 text-[0.98rem] leading-8 text-foreground/90">{system.whatItIs}</p>
        </div>

        <div className="panel mt-6 p-6 sm:p-8">
          <h2 className="font-display text-xl text-gold">A little history</h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{system.history}</p>
        </div>

        <div className="panel mt-6 p-6 sm:p-8">
          <h2 className="font-display text-xl text-gold">How Cosmic Dossier uses it</h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{system.howWeUseIt}</p>
        </div>

        <div className="panel mt-6 p-6 sm:p-8">
          <h2 className="font-display text-xl text-gold">Good to know</h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{system.goodToKnow}</p>
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-4">
          <GoldLink to="/input">Start My Report</GoldLink>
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
              <a href="/guides/astrology-and-synastry" className="block text-sm text-primary hover:text-gold">Read the complete natal charts and synastry guide →</a>
              <a href={system.slug === "astrology" ? "/articles/sun-moon-rising-chart-rulers" : "/articles/synastry-chart-explained"} className="block text-sm text-primary hover:text-gold"> {system.slug === "astrology" ? "Explore Sun, Moon, rising and chart rulers" : "Learn how synastry charts work"} →</a>
              <a href="/articles/astrology-symbolic-systems" className="block text-sm text-primary hover:text-gold">Browse Astrology &amp; Synastry articles →</a>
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
