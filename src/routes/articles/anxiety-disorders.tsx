import { ArticleFigure } from "@/components/cosmic/ArticleFigure";
import { articleIllustrations } from "@/lib/article-illustrations";
import { AnxietyArt } from "@/components/cosmic/AnxietyArt";
import { createFileRoute, Link } from "@tanstack/react-router";
import { StarField } from "@/components/cosmic/StarField";
import { GuideCard, CaseCard } from "@/components/cosmic/ArticleTopics";
import { topics, searchIndex } from "@/lib/articleTopics";
import { anxietyDisorders, anxietyGroups, publishedAnxietySlugs } from "@/lib/anxiety-disorders";

const topic = topics[6];
const guidePath = (slug: string) =>
  slug === "post-traumatic-stress-disorder"
    ? "/trauma/post-traumatic-stress-disorder"
    : "/anxiety-disorders/" + slug;
const title = "Anxiety & Anxiety Disorders: Guides | Cosmic Dossier";
const description =
  "Explore clinical guides to anxiety, panic, phobias, and avoidance, with evidence-based treatment information and historical context for OCD and PTSD.";
const url = "https://www.cosmicdossier.com/articles/anxiety-disorders";
const relatedSlugs = [
  "personality-traits-vs-personality-disorders",
  "what-actually-happens-during-an-attachment-trigger",
  "the-two-dimensions-of-attachment",
];
const related = searchIndex.filter(({ article }) => relatedSlugs.includes(article.slug));

export const Route = createFileRoute("/articles/anxiety-disorders")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: topic.description },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: topic.label,
          description,
          url,
          mainEntity: {
            "@type": "ItemList",
            itemListElement: anxietyDisorders
              .filter((d) => publishedAnxietySlugs.includes(d.slug))
              .map((d, i) => ({
                "@type": "ListItem",
                position: i + 1,
                name: d.name,
                url: "https://www.cosmicdossier.com" + guidePath(d.slug),
              })),
          },
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            {
              "@type": "ListItem",
              position: 1,
              name: "Home",
              item: "https://www.cosmicdossier.com/",
            },
            {
              "@type": "ListItem",
              position: 2,
              name: "Articles",
              item: "https://www.cosmicdossier.com/articles",
            },
            { "@type": "ListItem", position: 3, name: topic.label, item: url },
          ],
        }),
      },
    ],
  }),
  component: AnxietyTopicPage,
});

function AnxietyTopicPage() {
  return (
    <main className="relative min-h-screen">
      <StarField count={45} />
      <div className="relative mx-auto max-w-5xl px-5 pt-24 pb-16">
        <Link to="/articles" className="inline-flex min-h-11 items-center text-primary">
          ← Back to All Topics
        </Link>
        <h1 className="mt-4 font-display text-4xl text-gold sm:text-5xl">{topic.label}</h1>
        <p className="mt-4 max-w-3xl leading-relaxed text-muted-foreground">{topic.description}</p>
        <p className="mt-4 max-w-3xl leading-relaxed text-muted-foreground">
          Anxiety is part of the human threat-response system. It can help us anticipate danger and
          prepare for uncertainty. Clinical disorders involve distinctive patterns of symptoms,
          distress or impairment, not simply the presence of fear. Personality traits, attachment
          patterns, medical conditions and life circumstances can influence anxiety without
          independently establishing a diagnosis.
        </p>
        {(() => {
          const illustration = articleIllustrations[topic.id];
          return illustration ? (
            <div className="max-w-3xl">
              <ArticleFigure illustration={illustration} />
            </div>
          ) : null;
        })()}
        <section className="mt-8">
          <h2 className="mb-4 font-display text-2xl">Start here</h2>
          <GuideCard topic={topic} />
        </section>
        {anxietyGroups.map((group) => (
          <section key={group.id} className="mt-10">
            <h2 className="font-display text-2xl">{group.label}</h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">{group.description}</p>
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              {anxietyDisorders
                .filter((d) => d.group === group.id && publishedAnxietySlugs.includes(d.slug))
                .map((d) => (
                  <a
                    key={d.slug}
                    href={guidePath(d.slug)}
                    className="panel group block min-w-0 p-5"
                  >
                    <AnxietyArt slug={d.slug} className="mb-4 h-24 w-full rounded-lg" />
                    <h3 className="font-display text-xl group-hover:text-gold">{d.name}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                      {d.tagline}
                    </p>
                    <span className="mt-4 inline-block text-xs text-primary">
                      Explore clinical guide →
                    </span>
                  </a>
                ))}
            </div>
          </section>
        ))}
        <section className="mt-10">
          <h2 className="font-display text-2xl">Related Dossier Case Files</h2>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            {related.map((entry) => (
              <CaseCard key={entry.article.slug} {...entry} />
            ))}
          </div>
          <p className="mt-5 leading-relaxed text-muted-foreground">
            Explore{" "}
            <a className="text-primary underline" href="/attachment">
              attachment theory
            </a>
            ,{" "}
            <a className="text-primary underline" href="/personality-disorders">
              personality disorders
            </a>
            , and{" "}
            <a className="text-primary underline" href="/articles/therapy-treatment-approaches">
              therapy and treatment approaches
            </a>{" "}
            for additional context.
          </p>
        </section>
        <section className="panel mt-10 p-5">
          <h2 className="font-display text-2xl">Education, not diagnosis</h2>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            These resources are educational and cannot diagnose a mental health condition. A
            qualified clinician can assess symptoms, medical contributors, and treatment needs. In
            the United States, call or text{" "}
            <a className="text-primary underline" href="https://988lifeline.org/">
              988
            </a>{" "}
            for crisis support, or call 911 for an immediate medical emergency.
          </p>
          <a href="/input" className="mt-4 inline-block text-primary">
            Build your non-diagnostic personality dossier →
          </a>
        </section>
      </div>
    </main>
  );
}
