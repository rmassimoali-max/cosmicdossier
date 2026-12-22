import { createFileRoute, Link } from "@tanstack/react-router";
import { CaseCard } from "@/components/cosmic/ArticleTopics";
import { StarField } from "@/components/cosmic/StarField";
import { searchIndex } from "@/lib/articleTopics";
import { SOCIAL_MECHANICS_CATEGORY } from "@/lib/socialMechanicsArticles";
import { SITE_URL } from "@/lib/site";

const path = "/guides/social-mechanics-and-influence";
const title =
  "Social Mechanics & Influence: The Psychology of Power and Persuasion | Cosmic Dossier";
const description =
  "Explore the psychology of social influence, power dynamics, persuasion, status, and interpersonal perception through evidence-based behavioral analysis.";
const entries = searchIndex.filter((entry) => entry.article.category === SOCIAL_MECHANICS_CATEGORY);

const overview = [
  "Human interaction operates through more than the explicit exchange of information. Beneath ordinary conversation lies a complex architecture of status negotiation, expectation management, cognitive shortcuts, implicit assumptions, and competing interpersonal objectives.",
  "What people communicate is not always identical to what their communication accomplishes.",
  "A question can establish a premise. A description can alter the perceived value of an outcome. Silence can acquire social significance. An apparent consensus can influence individual judgment without providing any additional evidence that the consensus is correct.",
  "These mechanisms are not inherently pathological. They emerge from the same cognitive and social processes that make cooperation, negotiation, cultural organization, and interpersonal communication possible. Their consequences depend on context, transparency, power asymmetry, and the extent to which individual autonomy is preserved.",
  "The Social Mechanics & Influence collection examines these processes through established frameworks in social psychology, psycholinguistics, behavioral economics, personality research, and organizational communication.",
  "Rather than assigning individuals reductive labels or treating ordinary social behavior as evidence of hidden pathology, this collection prioritizes observable patterns: how information is presented, which assumptions remain unchallenged, how authority is established, and how social environments shape the decisions people perceive as available to them.",
  "The objective is behavioral literacy—the capacity to distinguish observation from inference, persuasion from coercion, and genuine agreement from compliance produced by situational pressure.",
  "Understanding these distinctions has practical relevance across professional negotiations, hierarchical institutions, intimate relationships, and everyday social exchanges. It also provides a framework for examining one's own susceptibility to influence, rather than directing scrutiny exclusively toward others.",
  "Social intelligence is not synonymous with the ability to control people or accurately infer their private intentions. It involves understanding the forces that organize interaction while maintaining intellectual independence, interpretive accuracy, and responsibility for one's own decisions.",
];

const collectionSchema = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: SOCIAL_MECHANICS_CATEGORY,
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
    { "@type": "ListItem", position: 3, name: SOCIAL_MECHANICS_CATEGORY, item: SITE_URL + path },
  ],
};

export const Route = createFileRoute("/guides/social-mechanics-and-influence")({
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
  component: SocialMechanicsGuide,
});

function SocialMechanicsGuide() {
  return (
    <main className="relative min-h-screen">
      <StarField count={45} />
      <div className="relative mx-auto max-w-5xl px-5 pt-24 pb-16">
        <Link to="/articles" className="inline-flex min-h-11 items-center text-primary">
          ← Back to All Topics
        </Link>
        <h1 className="mt-4 font-display text-4xl text-gold sm:text-5xl">
          {SOCIAL_MECHANICS_CATEGORY}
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
          Cosmic Dossier provides educational behavioral analysis, not clinical diagnosis or legal
          advice. Explore the broader{" "}
          <Link to="/articles" className="text-primary underline">
            Dossier Library
          </Link>{" "}
          for additional psychological frameworks.
        </aside>
      </div>
    </main>
  );
}
