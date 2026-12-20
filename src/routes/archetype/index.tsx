import { ArchetypeEmblem } from "@/components/cosmic/ArchetypeEmblem";
import { canonicalUrl } from "@/lib/site";
import { createFileRoute, Link } from "@tanstack/react-router";
import { StarField } from "@/components/cosmic/StarField";
import { GoldLink, SectionTitle } from "@/components/cosmic/ui";
import { ARCHETYPES } from "@/lib/archetypes";
import { archetypeContentBySlug } from "@/lib/archetype-content";

const title = "The Eight Personality Archetypes | Cosmic Dossier";
const description =
  "Explore eight original personality archetypes through psychological motivations, emotional patterns, relationships, strengths, blind spots and personal growth.";

export const Route = createFileRoute("/archetype/")({
  head: () => ({
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "CollectionPage",
              name: title,
              description,
              url: canonicalUrl("/archetype"),
              inLanguage: "en",
              mainEntity: {
                "@type": "ItemList",
                numberOfItems: ARCHETYPES.length,
                itemListElement: ARCHETYPES.map((archetype, index) => ({
                  "@type": "ListItem",
                  position: index + 1,
                  name: archetype.name,
                  url: canonicalUrl(`/archetype/${archetype.slug}`),
                })),
              },
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                {
                  "@type": "ListItem",
                  position: 1,
                  name: "Cosmic Dossier",
                  item: canonicalUrl("/"),
                },
                {
                  "@type": "ListItem",
                  position: 2,
                  name: "Archetypes",
                  item: canonicalUrl("/archetype"),
                },
              ],
            },
          ],
        }),
      },
    ],
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
    ],
  }),
  component: ArchetypeDirectory,
});

function ArchetypeDirectory() {
  return (
    <main className="relative min-h-screen">
      <StarField count={40} />

      <div className="relative mx-auto max-w-6xl px-5 py-16">
        <Link to="/" className="text-xs text-muted-foreground hover:text-primary">
          ← Cosmic Dossier
        </Link>

        <header className="mx-auto mt-10 max-w-3xl text-center">
          <SectionTitle as="h1" kicker="The architecture of personality">
            The Eight Archetypes
          </SectionTitle>

          <p className="mt-4 font-display text-2xl italic text-gold">
            Eight psychological patterns. Countless ways to be human.
          </p>

          <p className="mt-6 leading-relaxed text-muted-foreground">
            Explore the motivations, emotional tendencies, relational patterns and protective
            strategies that shape how people experience themselves and the world around them.
          </p>
        </header>

        <section className="panel mx-auto mt-10 max-w-3xl p-6 sm:p-8">
          <h2 className="font-display text-2xl text-gold">What is a Cosmic Dossier archetype?</h2>

          <div className="mt-4 space-y-4 leading-relaxed text-muted-foreground">
            <p>
              An archetype is a recognizable pattern of psychological tendencies. It offers a
              language for exploring recurring motivations, interpersonal habits, emotional
              responses and approaches to uncertainty.
            </p>

            <p>
              The eight Cosmic Dossier archetypes are original interpretive frameworks rather than
              standardized personality classifications. They are not clinical diagnoses or
              substitutes for psychological assessment.
            </p>

            <p>
              You may recognize yourself in several archetypes. Different patterns can become more
              prominent across relationships, environments and stages of life. The purpose is
              reflection, not restriction.
            </p>
          </div>
        </section>

        <section className="mt-12">
          <h2 className="text-center font-display text-3xl text-gold">
            Explore the eight archetypes
          </h2>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {ARCHETYPES.map((archetype) => {
              const content = archetypeContentBySlug(archetype.slug);

              return (
                <Link
                  key={archetype.slug}
                  to="/archetype/$slug"
                  params={{ slug: archetype.slug }}
                  className="panel flex h-full flex-col p-6 transition-colors hover:border-primary/60 focus-visible:outline-2 focus-visible:outline-ring"
                >
                  <div className="text-center">
                    <ArchetypeEmblem
                      archetype={archetype.emblem}
                      variant="sigil"
                      className="mx-auto h-12 w-12"
                    />

                    <h3 className="mt-4 font-display text-2xl text-gold">{archetype.name}</h3>

                    <p className="mt-3 text-sm italic text-muted-foreground">
                      &ldquo;{archetype.tagline}&rdquo;
                    </p>
                  </div>

                  {content && (
                    <div className="mt-5 border-t border-primary/15 pt-5">
                      <p className="text-xs tracking-widest text-gold uppercase">Central tension</p>
                      <p className="mt-2 text-sm leading-relaxed text-foreground/85">
                        {content.centralTension}
                      </p>
                    </div>
                  )}

                  <div className="mt-auto pt-6 text-center text-sm text-primary">
                    Explore archetype →
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        <section className="panel mx-auto mt-12 max-w-3xl p-6 sm:p-8">
          <h2 className="font-display text-3xl text-gold">Understanding your patterns</h2>

          <div className="mt-5 space-y-4 leading-relaxed text-muted-foreground">
            <p>
              Every archetype contains both adaptive qualities and potential blind spots.
              Independence can become isolation. Empathy can become self-neglect. Preparation can
              become avoidance. Ambition can overshadow emotional presence.
            </p>

            <p>
              Psychological growth does not require abandoning your strengths. It involves
              recognizing when familiar strategies remain useful and when greater flexibility might
              serve you better.
            </p>

            <p>
              These profiles can be explored alongside personality traits, attachment patterns,
              emotional intelligence and other perspectives available throughout Cosmic Dossier.
              These systems offer complementary questions rather than interchangeable
              classifications.
            </p>
          </div>
        </section>

        <section className="panel mx-auto mt-12 max-w-3xl p-8 text-center">
          <h2 className="font-display text-3xl text-gold">Discover your psychological landscape</h2>

          <p className="mt-4 leading-relaxed text-muted-foreground">
            Go beyond a single archetype and explore the many dimensions of your personality through
            assessments and your personalized Cosmic Dossier.
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
            <GoldLink to="/input">Start the free preview</GoldLink>

            <Link to="/tests" className="text-sm text-primary hover:underline">
              Explore personality assessments
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
