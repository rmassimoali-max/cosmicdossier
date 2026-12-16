import { ArticleFigure } from "@/components/cosmic/ArticleFigure";
import { articleIllustrations } from "@/lib/article-illustrations";
import { createFileRoute } from "@tanstack/react-router";
import { StarField } from "@/components/cosmic/StarField";
import { SectionTitle } from "@/components/cosmic/ui";
import { TraumaArt } from "@/components/cosmic/TraumaArt";
import { traumaTopics } from "@/lib/trauma";

const title = "Trauma & Stress Recovery Articles | Cosmic Dossier";
const description =
  "Explore clinical trauma diagnoses, developmental trauma, dissociation, and protective responses in the Dossier Library.";
const url = "https://www.cosmicdossier.com/articles/trauma-and-stressor-disorders";
const featured = traumaTopics.filter((topic) =>
  ["complex-ptsd", "attachment-trauma", "nervous-system-and-trauma-responses"].includes(topic.slug),
);

export const Route = createFileRoute("/articles/trauma-and-stressor-disorders")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: title,
          description,
          url,
        }),
      },
    ],
  }),
  component: TraumaTopic,
});

function TraumaTopic() {
  return (
    <main className="relative min-h-screen">
      <StarField count={45} />
      <div className="relative mx-auto max-w-5xl px-5 pt-24 pb-16">
        <a href="/articles" className="text-xs text-muted-foreground hover:text-primary">
          ← The Dossier Library
        </a>
        <div className="mt-8">
          <SectionTitle as="h1" kicker="THE DOSSIER LIBRARY">
            Trauma &amp; Stressor-Related Disorders
          </SectionTitle>
          <p className="mt-4 max-w-3xl leading-relaxed text-muted-foreground">
            Explore how overwhelming experiences can influence memory, emotion regulation,
            relationships, and protective responses. These educational files distinguish clinical
            diagnoses from broader developmental and relational frameworks.
          </p>
        </div>
        {articleIllustrations["trauma-and-stressor-disorders"] && (
          <div className="max-w-3xl">
            <ArticleFigure illustration={articleIllustrations["trauma-and-stressor-disorders"]} />
          </div>
        )}
        <section className="panel mt-6 p-6 sm:p-8">
          <h2 className="font-display text-2xl text-gold">
            Understanding Trauma &amp; Stressor-Related Patterns
          </h2>
          <p className="mt-3 text-sm leading-7 text-muted-foreground">
            Begin with the cornerstone guide to trauma, clinical classifications, developmental
            influences, and evidence-based treatment.
          </p>
          <a href="/trauma" className="mt-4 inline-block text-primary underline">
            Explore the trauma library →
          </a>
        </section>
        <section className="mt-10">
          <h2 className="font-display text-2xl text-gold">Featured case files</h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {featured.map((topic) => (
              <a
                key={topic.slug}
                href={"/trauma/" + topic.slug}
                className="panel p-5 hover:border-primary/40"
              >
                <TraumaArt slug={topic.slug} className="mb-4 h-32 w-full rounded-lg" />
                <h3 className="font-display text-xl text-gold">{topic.name}</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  {topic.slug === "complex-ptsd"
                    ? "Explore the differential diagnosis of complex PTSD, PTSD, and borderline personality disorder."
                    : topic.tagline}
                </p>
                <p className="mt-3 text-xs text-primary">Read guide →</p>
              </a>
            ))}
          </div>
        </section>
        <p className="mt-8 text-xs text-muted-foreground">
          Educational information, not diagnosis or individualized treatment advice.
        </p>
      </div>
    </main>
  );
}
