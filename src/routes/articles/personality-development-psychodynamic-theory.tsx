import { createFileRoute } from "@tanstack/react-router";
import { TopicPage } from "@/components/cosmic/ArticleTopics";
import { topics } from "@/lib/articleTopics";

const topic = topics[5];
export const Route = createFileRoute("/articles/personality-development-psychodynamic-theory")({
  head: () => ({
    links: [
      {
        rel: "canonical",
        href: "https://www.cosmicdossier.com/articles/personality-development-psychodynamic-theory",
      },
    ],
    meta: [
      { title: "Personality Development & Psychodynamics | Cosmic Dossier" },
      { name: "description", content: topic.description },
    ],
  }),
  component: () => <TopicPage topic={topic} />,
});
