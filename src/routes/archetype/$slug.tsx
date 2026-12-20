import { ArchetypeEmblem } from "@/components/cosmic/ArchetypeEmblem";
import { canonicalUrl } from "@/lib/site";
import { createFileRoute, Link, notFound, redirect } from "@tanstack/react-router";
import { StarField } from "@/components/cosmic/StarField";
import { GoldLink, SectionTitle } from "@/components/cosmic/ui";
import { archetypeBySlug } from "@/lib/archetypes";
import { archetypeContentBySlug } from "@/lib/archetype-content";

const RENAMED_SLUGS: Record<string, string> = {
  "the-architect": "the-strategist",
  "the-catalyst": "the-firestarter",
  "the-guardian": "the-warden",
};

export const Route = createFileRoute("/archetype/$slug")({
  loader: ({ params }) => {
    const renamed = RENAMED_SLUGS[params.slug];

    if (renamed) {
      throw redirect({
        to: "/archetype/$slug",
        params: { slug: renamed },
        statusCode: 301,
      });
    }

    const archetype = archetypeBySlug(params.slug);
    if (!archetype) throw notFound();

    return archetype;
  },

  head: ({ loaderData }) => {
    if (!loaderData) {
      return { meta: [{ title: "Archetype not found | Cosmic Dossier" }] };
    }

    const content = archetypeContentBySlug(loaderData.slug);
    const title = `${loaderData.name} Archetype | Personality & Psychology`;
    const description = content?.metaDescription ?? loaderData.description.slice(0, 155);

    const url = canonicalUrl(`/archetype/${loaderData.slug}`);

    const schema = {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Article",
          "@id": `${url}#article`,
          headline: title,
          description,
          url,
          mainEntityOfPage: url,
          inLanguage: "en",
          author: {
            "@type": "Organization",
            name: "Cosmic Dossier",
            url: canonicalUrl("/"),
          },
          publisher: {
            "@type": "Organization",
            name: "Cosmic Dossier",
            url: canonicalUrl("/"),
          },
          image: canonicalUrl("/brand/social-card.png"),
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
            {
              "@type": "ListItem",
              position: 3,
              name: loaderData.name,
              item: url,
            },
          ],
        },
        ...(content?.faqs.length
          ? [
              {
                "@type": "FAQPage",
                mainEntity: content.faqs.map((faq) => ({
                  "@type": "Question",
                  name: faq.question,
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: faq.answer,
                  },
                })),
              },
            ]
          : []),
      ],
    };

    return {
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify(schema),
        },
      ],
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },

  component: ArchetypePage,
});

function ArchetypePage() {
  const archetype = Route.useLoaderData();
  const content = archetypeContentBySlug(archetype.slug);

  const relatedArchetypes = (content?.relatedArchetypes ?? [])
    .map(archetypeBySlug)
    .filter((item) => item !== undefined);

  return (
    <main className="relative min-h-screen">
      <StarField count={40} />

      <div className="relative mx-auto max-w-5xl px-5 py-16">
        <nav aria-label="Breadcrumb" className="text-xs text-muted-foreground">
          <Link to="/" className="hover:text-primary">
            Cosmic Dossier
          </Link>
          <span aria-hidden="true"> / </span>
          <span>{archetype.name}</span>
        </nav>

        <header className="mx-auto mt-10 max-w-3xl text-center">
          <ArchetypeEmblem
            archetype={archetype.emblem}
            variant="medallion"
            className="mx-auto mb-4 h-auto w-40 max-w-full sm:w-44"
          />

          <SectionTitle as="h1" kicker="Cosmic Dossier Archetypes">
            {archetype.name}
          </SectionTitle>

          {content && <p className="mt-3 font-display text-2xl text-gold">{content.subtitle}</p>}

          <p className="mt-4 text-lg italic text-foreground/80">
            &ldquo;{archetype.tagline}&rdquo;
          </p>
        </header>

        <div className="panel mt-10 p-6 sm:p-8">
          <p className="leading-relaxed text-foreground/90">{archetype.description}</p>

          <div className="mt-6 flex flex-wrap gap-2">
            {archetype.coreTraits.map((trait) => (
              <span
                key={trait}
                className="rounded-full border border-primary/40 bg-primary/10 px-3 py-1 text-xs text-foreground"
              >
                {trait}
              </span>
            ))}
          </div>
        </div>

        {content && (
          <>
            <section
              aria-label="Core psychological themes"
              className="mt-6 grid gap-4 sm:grid-cols-2"
            >
              <div className="panel p-6">
                <h2 className="text-xs tracking-widest text-gold uppercase">Core motivation</h2>
                <p className="mt-3 leading-relaxed">{content.coreMotivation}</p>
              </div>

              <div className="panel p-6">
                <h2 className="text-xs tracking-widest text-gold uppercase">Core fear</h2>
                <p className="mt-3 leading-relaxed">{content.coreFear}</p>
              </div>

              <div className="panel border-primary/40 p-6 sm:col-span-2">
                <h2 className="font-display text-2xl text-gold">The central tension</h2>
                <p className="mt-3 text-lg leading-relaxed">{content.centralTension}</p>
              </div>
            </section>

            <p className="mt-6 text-sm leading-relaxed text-muted-foreground">
              Cosmic Dossier archetypes are original interpretive frameworks for self-reflection.
              They are not clinical diagnoses, validated personality classifications or fixed
              identities. Their themes describe possible patterns rather than universal
              characteristics.
            </p>

            <nav aria-label="On this page" className="panel mt-8 p-6 sm:p-8">
              <h2 className="font-display text-2xl text-gold">Explore this archetype</h2>

              <ul className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
                {content.sections.map((section) => (
                  <li key={section.id}>
                    <a
                      href={`#${section.id}`}
                      className="text-muted-foreground hover:text-primary focus-visible:underline"
                    >
                      <span aria-hidden="true">✦ </span>
                      {section.heading}
                    </a>
                  </li>
                ))}
                <li>
                  <a href="#reflection" className="hover:text-primary">
                    Self-reflection questions
                  </a>
                </li>
                <li>
                  <a href="#faq" className="hover:text-primary">
                    Frequently asked questions
                  </a>
                </li>
              </ul>
            </nav>
          </>
        )}

        <section className="mt-8 grid gap-4 sm:grid-cols-2">
          <div className="panel p-6">
            <h2 className="font-display text-2xl text-gold">Strengths</h2>
            <ul className="mt-4 space-y-2 text-sm leading-relaxed text-muted-foreground">
              {archetype.strengths.map((strength) => (
                <li key={strength}>✦ {strength}</li>
              ))}
            </ul>
          </div>

          <div className="panel p-6">
            <h2 className="font-display text-2xl text-gold">Blind spots</h2>
            <ul className="mt-4 space-y-2 text-sm leading-relaxed text-muted-foreground">
              {archetype.blindSpots.map((blindSpot) => (
                <li key={blindSpot}>✦ {blindSpot}</li>
              ))}
            </ul>
          </div>
        </section>

        {content && (
          <article className="mx-auto mt-12 max-w-3xl">
            {content.sections.map((section) => (
              <section
                key={section.id}
                id={section.id}
                className="scroll-mt-24 border-b border-primary/15 py-8"
              >
                <h2 className="font-display text-3xl text-gold">{section.heading}</h2>

                <div className="mt-5 space-y-5 text-[1rem] leading-relaxed text-foreground/85">
                  {section.paragraphs.map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))}
                </div>
              </section>
            ))}
          </article>
        )}

        <section className="mt-10 space-y-4">
          <div className="panel p-6">
            <h2 className="font-display text-2xl text-gold">In relationships</h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">
              {archetype.relationshipTendencies}
            </p>
          </div>

          <div className="panel p-6">
            <h2 className="font-display text-2xl text-gold">Communication</h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">
              {archetype.communicationTendencies}
            </p>
          </div>

          <div className="panel p-6">
            <h2 className="font-display text-2xl text-gold">Growth edge</h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">{archetype.growthThemes}</p>
          </div>
        </section>

        {content && (
          <>
            <section id="reflection" className="panel mt-10 scroll-mt-24 p-6 sm:p-8">
              <h2 className="font-display text-3xl text-gold">Questions for self-reflection</h2>

              <p className="mt-3 text-sm text-muted-foreground">
                Consider which questions resonate with your own experiences, without assuming every
                theme applies to you.
              </p>

              <ol className="mt-6 list-decimal space-y-4 pl-5 leading-relaxed">
                {content.reflectionQuestions.map((question) => (
                  <li key={question}>{question}</li>
                ))}
              </ol>
            </section>

            <section id="faq" className="mt-12 scroll-mt-24">
              <h2 className="font-display text-3xl text-gold">Frequently asked questions</h2>

              <div className="mt-6 space-y-3">
                {content.faqs.map((faq) => (
                  <details key={faq.question} className="panel p-5">
                    <summary className="cursor-pointer font-medium text-foreground">
                      {faq.question}
                    </summary>
                    <p className="mt-4 leading-relaxed text-muted-foreground">{faq.answer}</p>
                  </details>
                ))}
              </div>
            </section>

            <section className="mt-12">
              <h2 className="font-display text-3xl text-gold">Related archetypes</h2>

              <div className="mt-6 grid gap-4 sm:grid-cols-3">
                {relatedArchetypes.map((related) => (
                  <Link
                    key={related.slug}
                    to="/archetype/$slug"
                    params={{ slug: related.slug }}
                    className="panel block p-6 text-center transition-colors hover:border-primary/60"
                  >
                    <ArchetypeEmblem
                      archetype={related.emblem}
                      variant="sigil"
                      className="mx-auto h-12 w-12"
                    />
                    <h3 className="mt-3 font-display text-xl text-gold">{related.name}</h3>
                    <p className="mt-2 text-sm italic text-muted-foreground">{related.tagline}</p>
                  </Link>
                ))}
              </div>
            </section>
          </>
        )}

        <section className="panel mt-12 p-8 text-center">
          <h2 className="font-display text-3xl text-gold">You are more than one archetype</h2>

          <p className="mx-auto mt-4 max-w-xl leading-relaxed text-muted-foreground">
            Your personalized Cosmic Dossier brings together multiple perspectives on personality,
            relationships and individual differences. An archetype is one recognizable pattern among
            many.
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
