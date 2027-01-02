import { createFileRoute, Link } from "@tanstack/react-router";
import { CaseCard } from "@/components/cosmic/ArticleTopics";
import { StarField } from "@/components/cosmic/StarField";
import { searchIndex } from "@/lib/articleTopics";
import { PSYCHOLOGICAL_PHENOMENA_CATEGORY } from "@/lib/psychologicalPhenomenaArticles";
import { SITE_URL } from "@/lib/site";

const path = "/guides/psychological-phenomena";
const title = "Psychological Phenomena: The Hidden Mechanics of the Human Mind | Cosmic Dossier";
const description =
  "Explore cognitive, evolutionary, and behavioral psychology through everyday phenomena, from perception and memory to emotional attachment and human interaction.";
const entries = searchIndex.filter(
  (entry) => entry.article.category === PSYCHOLOGICAL_PHENOMENA_CATEGORY,
);

const overview = [
  "Why do we give personalities to machines, notice the same idea everywhere after hearing about it once, or remember an experience differently from the people who shared it? Psychological phenomena are recurring patterns in how human minds interpret information, respond to uncertainty, and assign meaning to experience.",
  "This collection examines cognitive biases, memory and perception, emotion, motivation, evolutionary hypotheses, and behavioral mechanisms through accessible, evidence-informed case files. Each dossier distinguishes established findings from theoretical explanations and everyday interpretations.",
  "Some phenomena overlap with personality and relationship patterns; others reflect situational influences that can affect anyone. A psychological effect is not a diagnosis, a fixed identity, or a reliable way to infer another person's intentions.",
  "Begin with our flagship case file on anthropomorphism: why an emotionally expressive machine can feel like a social partner, what attachment theory can and cannot explain about that response, and how to distinguish genuine human feeling from simulated reciprocity.",
  "Our next case file explores limerence: how romantic uncertainty, reward learning, and attachment-related concerns can sustain an intense fixation, and how that experience differs from a grounded, reciprocal bond.",
  "Our case file on pareidolia examines how familiar forms emerge from ambiguous visual and auditory information, from faces in clouds to apparent words in noise, and how perception differs from the meaning we assign to it.",
];

const collectionSchema = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: PSYCHOLOGICAL_PHENOMENA_CATEGORY,
  description,
  url: SITE_URL + path,
  mainEntity: {
    "@type": "ItemList",
    itemListElement: entries.map(({ article }, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: article.title,
      url: SITE_URL + "/articles/" + article.slug,
    })),
  },
};
const breadcrumb = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL + "/" },
    { "@type": "ListItem", position: 2, name: "Articles", item: SITE_URL + "/articles" },
    {
      "@type": "ListItem",
      position: 3,
      name: PSYCHOLOGICAL_PHENOMENA_CATEGORY,
      item: SITE_URL + path,
    },
  ],
};

export const Route = createFileRoute("/guides/psychological-phenomena")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
    ],
    scripts: [collectionSchema, breadcrumb].map((schema) => ({
      type: "application/ld+json",
      children: JSON.stringify(schema).replace(/</g, "\\u003c"),
    })),
  }),
  component: PsychologicalPhenomenaGuide,
});

function PsychologicalPhenomenaGuide() {
  return (
    <main className="relative min-h-screen">
      <StarField count={45} />
      <div className="relative mx-auto max-w-5xl px-5 pt-24 pb-16">
        <Link to="/articles" className="inline-flex min-h-11 items-center text-primary">
          ← Back to All Topics
        </Link>
        <h1 className="mt-4 font-display text-4xl text-gold sm:text-5xl">
          {PSYCHOLOGICAL_PHENOMENA_CATEGORY}
        </h1>
        <p className="mt-4 max-w-3xl leading-relaxed text-muted-foreground">{description}</p>
        <p className="mt-3 text-sm text-muted-foreground">
          {entries.length + 1} guides &amp; case files
        </p>
        <section className="panel mt-8 max-w-3xl space-y-5 p-6 leading-relaxed sm:p-8">
          {overview.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </section>
        <section className="mt-10">
          <h2 className="font-display text-2xl text-gold">Dossier Case Files</h2>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            {entries.map((entry) => (
              <CaseCard key={entry.article.slug} {...entry} />
            ))}
          </div>
        </section>
        <aside className="panel mt-8 p-5 text-sm leading-relaxed text-muted-foreground">
          Cosmic Dossier provides educational psychological analysis, not clinical diagnosis.
          Explore the broader{" "}
          <Link to="/articles" className="text-primary underline">
            Dossier Library
          </Link>{" "}
          for additional psychological frameworks.
        </aside>
      </div>
    </main>
  );
}
