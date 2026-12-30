import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { StarField } from "@/components/cosmic/StarField";
import { GoldLink, SectionTitle } from "@/components/cosmic/ui";
import { MBTI_LIBRARY, mbtiDimensionText } from "@/lib/interpret/mbti";
import {
  MBTI_STACKS,
  FUNCTION_STACK_NOTICE,
  MBTI_RESEARCH,
  RELATED_MBTI_ARTICLES,
  type EditorialType,
} from "@/lib/mbti-editorial";
import { MBTI_EDITORIAL } from "@/lib/mbti-editorial-library";

const SITE = "https://www.cosmicdossier.com";
const POSITIONS = ["Dominant", "Auxiliary", "Tertiary", "Inferior"] as const;
const jsonLd = (value: unknown) => JSON.stringify(value).replace(/</g, "\\u003c");

export const Route = createFileRoute("/mbti/$type")({
  loader: ({ params }) => {
    const profile = MBTI_LIBRARY[params.type.toUpperCase()];
    if (!profile) throw notFound();
    return profile;
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return { meta: [{ title: "Type not found | Cosmic Dossier" }] };
    }
    const title = `${loaderData.type} Personality Type: Traits & Functions | Cosmic Dossier`;
    const description = `Explore the ${loaderData.type} (${loaderData.nickname}) personality type: cognitive function stack, strengths, blind spots, relationships, career fit, and Big Five research context.`;
    const editorial = MBTI_EDITORIAL[loaderData.type as EditorialType];
    const url = `${SITE}/mbti/${loaderData.type.toLowerCase()}`;
    return {
      scripts: [
        {
          type: "application/ld+json",
          children: jsonLd({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: editorial.faqs.map(({ question, answer }) => ({
              "@type": "Question",
              name: question,
              acceptedAnswer: { "@type": "Answer", text: answer },
            })),
          }),
        },
        {
          type: "application/ld+json",
          children: jsonLd({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
              { "@type": "ListItem", position: 2, name: "MBTI", item: `${SITE}/mbti` },
              { "@type": "ListItem", position: 3, name: loaderData.type, item: url },
            ],
          }),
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
  component: MbtiTypePage,
  notFoundComponent: () => (
    <main className="relative min-h-screen">
      <StarField count={30} />
      <div className="relative mx-auto max-w-2xl px-5 py-24 text-center">
        <SectionTitle>That type doesn't exist</SectionTitle>
        <p className="text-sm text-muted-foreground">
          There are 16 MBTI types — try the full list instead.
        </p>
        <div className="mt-8 flex justify-center">
          <GoldLink to="/mbti">See all 16 types</GoldLink>
        </div>
      </div>
    </main>
  ),
});

function MbtiTypePage() {
  const profile = Route.useLoaderData();
  const dimensions = mbtiDimensionText(profile.type);
  const type = profile.type as EditorialType;
  const editorial = MBTI_EDITORIAL[type];
  const sections = [
    ["Communication", editorial.communication],
    ["Decision-making", editorial.decisions],
    ["Under stress", editorial.stress],
    ["In relationships", editorial.relationships],
    ["At work", editorial.work],
  ] as const;

  return (
    <main className="relative min-h-screen">
      <StarField count={40} />
      <article className="relative mx-auto max-w-3xl px-5 py-16 sm:py-20">
        <nav aria-label="Breadcrumb" className="text-xs text-muted-foreground">
          <ol className="flex flex-wrap items-center gap-2">
            <li>
              <Link to="/" className="hover:text-primary">
                Home
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link to="/mbti" activeOptions={{ exact: true }} className="hover:text-primary">
                MBTI
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page">{profile.type}</li>
          </ol>
        </nav>

        {profile.type === "INFJ" || profile.type === "INFP" ? (
          <p className="mt-4 text-sm text-muted-foreground">
            Compare the two profiles in our{" "}
            <Link
              to="/articles/$slug"
              params={{ slug: "infj-vs-infp" }}
              className="text-primary hover:text-gold"
            >
              INFJ vs. INFP guide
            </Link>
            .
          </p>
        ) : null}

        <header className="mt-8">
          <div className="mb-5">
            <p className="tracking-cosmic text-[0.65rem] text-primary/80">MBTI · {profile.type}</p>
            <h1 className="mt-2 text-3xl text-foreground">{profile.nickname}</h1>
          </div>
          <p className="-mt-2 text-lg italic leading-relaxed text-foreground/80">{profile.core}</p>
        </header>

        <div className="panel mt-8 p-6 sm:p-8">
          <h2 className="font-display text-xl text-gold">Cognitive dimensions</h2>
          <ul className="mt-3 space-y-2 text-sm leading-relaxed text-muted-foreground">
            {dimensions.map((line) => (
              <li key={line}>✦ {line}</li>
            ))}
          </ul>
        </div>

        <section className="panel mt-6 p-6 sm:p-8">
          <h2 className="font-display text-xl text-gold">
            {profile.type} cognitive function stack
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            {FUNCTION_STACK_NOTICE} Read more about{" "}
            <Link
              to="/articles/$slug"
              params={{ slug: "cognitive-function-stacks" }}
              className="text-primary hover:text-gold"
            >
              cognitive function stacks
            </Link>
            .
          </p>
          <div className="mt-4 space-y-4">
            {MBTI_STACKS[type].map((code, index) => (
              <div key={code}>
                <h3 className="font-display text-lg text-foreground">
                  {POSITIONS[index]}: {code}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {editorial.functions[index]}
                </p>
              </div>
            ))}
          </div>
        </section>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="panel p-6">
            <h2 className="font-display text-xl text-gold">Strengths</h2>
            <ul className="mt-3 space-y-1.5 text-sm text-muted-foreground">
              {profile.strengths.map((s) => (
                <li key={s}>✦ {s}</li>
              ))}
            </ul>
          </div>
          <div className="panel p-6">
            <h2 className="font-display text-xl text-gold">Blind spots</h2>
            <ul className="mt-3 space-y-1.5 text-sm text-muted-foreground">
              {profile.blindSpots.map((s) => (
                <li key={s}>✦ {s}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-6 space-y-4">
          {sections.map(([heading, paragraphs]) => (
            <section key={heading} className="panel p-6">
              <h2 className="font-display text-xl text-gold">{heading}</h2>
              {paragraphs.map((paragraph) => (
                <p key={paragraph} className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {paragraph}
                </p>
              ))}
            </section>
          ))}
        </div>

        <section className="panel mt-6 p-6">
          <h2 className="font-display text-xl text-gold">
            Big Five research and individual variation
          </h2>
          {editorial.individualVariation.map((paragraph) => (
            <p key={paragraph} className="mt-3 text-sm leading-relaxed text-muted-foreground">
              {paragraph}
            </p>
          ))}
          <p className="mt-3 text-sm text-muted-foreground">
            Explore{" "}
            <Link
              to="/articles/$slug"
              params={{
                slug: "why-two-people-with-the-same-mbti-type-can-be-completely-different",
              }}
              className="text-primary hover:text-gold"
            >
              why two people with the same MBTI type can be completely different
            </Link>
            .
          </p>
          <h3 className="mt-5 font-display text-lg text-foreground">
            References and further reading
          </h3>
          <ul className="mt-2 space-y-2 text-sm text-muted-foreground">
            {MBTI_RESEARCH.map(({ label, url }) => (
              <li key={url}>
                {label}:{" "}
                <a href={url} className="break-all text-primary hover:text-gold">
                  {url}
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section className="panel mt-6 p-6">
          <h2 className="font-display text-xl text-gold">Frequently asked questions</h2>
          {editorial.faqs.map(({ question, answer }) => (
            <div key={question} className="mt-4">
              <h3 className="font-display text-lg text-foreground">{question}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{answer}</p>
            </div>
          ))}
        </section>

        <section className="mt-8">
          <h2 className="font-display text-xl text-gold">Compare related MBTI types</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {editorial.related.map(({ type: relatedType, description }) => (
              <Link
                key={relatedType}
                to="/mbti/$type"
                params={{ type: relatedType.toLowerCase() }}
                className="panel group p-5"
              >
                <h3 className="font-display text-lg text-foreground group-hover:text-gold">
                  {relatedType} · {MBTI_LIBRARY[relatedType]?.nickname ?? relatedType}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{description}</p>
              </Link>
            ))}
          </div>
        </section>

        <section className="mt-8">
          <h2 className="font-display text-xl text-gold">Related Files</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {RELATED_MBTI_ARTICLES.map(({ slug, title }) => (
              <Link
                key={slug}
                to="/articles/$slug"
                params={{ slug }}
                className="panel p-5 font-display text-primary hover:text-gold"
              >
                {title}
              </Link>
            ))}
          </div>
        </section>

        <div className="mt-10 flex flex-wrap items-center gap-4">
          <GoldLink to="/input">Start My Report</GoldLink>
          <Link
            to="/tests/$slug"
            params={{ slug: "mbti" }}
            search={{ r: undefined, person: 1 }}
            className="text-sm text-primary hover:text-gold"
          >
            Take the free MBTI-style test
          </Link>
          <Link to="/mbti" className="text-xs text-muted-foreground hover:text-primary">
            See all 16 types →
          </Link>
        </div>
      </article>
    </main>
  );
}
