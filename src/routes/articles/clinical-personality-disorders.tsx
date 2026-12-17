import { createFileRoute } from "@tanstack/react-router";
import { TopicPage } from "@/components/cosmic/ArticleTopics";
import { topics } from "@/lib/articleTopics";

const topic = topics[2];

export const Route = createFileRoute("/articles/clinical-personality-disorders")({
  head: () => ({
    meta: [
      { title: topic.label + " | Cosmic Dossier" },
      { name: "description", content: topic.description },
    ],
  }),
  component: () => (
    <TopicPage
      topic={topic}
      companion={
        <section className="panel mt-6 p-6">
          <h2 className="font-display text-xl text-gold">Explore dimensional personality traits</h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            Trait dimensions can describe individual differences without assigning a diagnostic
            category. Our original educational questionnaire explores five broad domains of the
            DSM-5 alternative personality model; it cannot establish a personality disorder.
          </p>
          <a
            href="/tests/dimensional-personality-style"
            className="mt-3 inline-block text-primary underline"
          >
            Take the free Dimensional Personality Style assessment →
          </a>
        </section>
      }
    />
  ),
});
