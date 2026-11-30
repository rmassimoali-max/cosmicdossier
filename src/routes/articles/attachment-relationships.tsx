import { createFileRoute } from "@tanstack/react-router";
import { TopicPage } from "@/components/cosmic/ArticleTopics";
import { topics } from "@/lib/articleTopics";

const topic = topics[0];

export const Route = createFileRoute("/articles/attachment-relationships")({
  head: () => ({
    meta: [
      { title: topic.label + " | Cosmic Dossier" },
      { name: "description", content: topic.description },
    ],
  }),
  component: () => <TopicPage topic={topic} />,
});
