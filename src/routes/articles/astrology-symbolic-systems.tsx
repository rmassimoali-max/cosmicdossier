import { createFileRoute } from "@tanstack/react-router";
import { TopicPage } from "@/components/cosmic/ArticleTopics";
import { topics } from "@/lib/articleTopics";

const topic = topics[3];

export const Route = createFileRoute("/articles/astrology-symbolic-systems")({
  head: () => ({
    meta: [
      { title: topic.label + " | Cosmic Dossier" },
      { name: "description", content: topic.description },
    ],
  }),
  component: () => <TopicPage topic={topic} />,
});
