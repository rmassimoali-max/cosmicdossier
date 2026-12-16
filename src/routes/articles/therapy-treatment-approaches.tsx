import { ArticleFigure } from "@/components/cosmic/ArticleFigure";
import { articleIllustrations } from "@/lib/article-illustrations";
import { createFileRoute, Link } from "@tanstack/react-router";
import { StarField } from "@/components/cosmic/StarField";
import { CaseCard } from "@/components/cosmic/ArticleTopics";
import { searchIndex, topics } from "@/lib/articleTopics";

const topic = topics[4];
const groups = [
  {
    title: "Systemic & Relational",
    slugs: [
      "family-systems-therapy",
      "internal-family-systems-ifs-therapy",
      "emotionally-focused-therapy-eft",
      "interpersonal-therapy-ipt",
    ],
  },
  {
    title: "Humanistic & Experiential",
    slugs: ["gestalt-therapy", "person-centered-therapy-rogerian", "existential-therapy"],
  },
  {
    title: "Cognitive & Behavioral",
    slugs: [
      "cognitive-behavioral-therapy-cbt",
      "dialectical-behavior-therapy-dbt",
      "acceptance-and-commitment-therapy-act",
      "exposure-therapy",
    ],
  },
  { title: "Psychodynamic & Depth", slugs: ["psychodynamic-therapy", "jungian-therapy"] },
  { title: "Trauma-Focused & Somatic", slugs: ["emdr-therapy", "somatic-experiencing-therapy"] },
];

export const Route = createFileRoute("/articles/therapy-treatment-approaches")({
  head: () => ({
    meta: [
      { title: "Psychotherapy Articles & Guides | Cosmic Dossier" },
      { name: "description", content: topic.description },
    ],
  }),
  component: TherapyTopic,
});

function TherapyTopic() {
  const entries = searchIndex.filter((entry) => entry.topic === topic.id);
  return (
    <main className="relative min-h-screen">
      <StarField count={45} />
      <div className="relative mx-auto max-w-5xl px-5 pt-24 pb-16">
        <Link to="/articles" className="inline-flex min-h-11 items-center text-primary">
          ← Back to All Topics
        </Link>
        <h1 className="mt-4 font-display text-4xl text-gold sm:text-5xl">
          Psychotherapy Articles &amp; Guides
        </h1>
        <p className="mt-4 max-w-3xl leading-relaxed text-muted-foreground">{topic.description}</p>
        {(() => {
          const illustration = articleIllustrations[topic.id];
          return illustration ? (
            <div className="max-w-3xl">
              <ArticleFigure illustration={illustration} />
            </div>
          ) : null;
        })()}
        <p className="mt-3 text-sm text-muted-foreground">{entries.length} guides</p>
        {groups.map((group) => (
          <section key={group.title} className="mt-8">
            <h2 className="font-display text-2xl">{group.title}</h2>
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              {entries
                .filter((entry) => group.slugs.includes(entry.article.slug))
                .map((entry) => (
                  <CaseCard key={entry.article.slug} {...entry} />
                ))}
            </div>
          </section>
        ))}
      </div>
    </main>
  );
}
