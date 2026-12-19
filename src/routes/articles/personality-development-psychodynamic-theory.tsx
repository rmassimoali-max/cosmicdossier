import { createFileRoute } from "@tanstack/react-router";
import { CaseCard, TopicPage } from "@/components/cosmic/ArticleTopics";
import { searchIndex, topics } from "@/lib/articleTopics";

const topic = topics[5];
const bridge = searchIndex.find(
  (entry) => entry.article.slug === "karpman-drama-triangle-vs-object-relations",
);
export const Route = createFileRoute("/articles/personality-development-psychodynamic-theory")({
  head: () => ({
    meta: [
      { title: "Personality Development & Psychodynamics | Cosmic Dossier" },
      { name: "description", content: topic.description },
    ],
  }),
  component: () => (
    <TopicPage
      topic={topic}
      companion={
        bridge ? (
          <section className="mt-8">
            <h2 className="mb-4 font-display text-2xl text-gold">Bridge case file</h2>
            <CaseCard {...bridge} />
          </section>
        ) : undefined
      }
    />
  ),
});
