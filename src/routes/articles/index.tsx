// Copyright (c) Lovable. All rights reserved.
import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { StarField } from "@/components/cosmic/StarField";
import { searchIndex, topics, topicLibraryCount, topicLibraryHref } from "@/lib/articleTopics";
import { traumaTopics } from "@/lib/trauma";
import { traumaGuides } from "@/lib/trauma-guides";
import { CaseCard, GuideCard } from "@/components/cosmic/ArticleTopics";

const title = "Psychology Articles & Guides | Cosmic Dossier";
const description =
  "Explore psychology articles and core guides on attachment, relationships, personality traits, personality disorders, astrology and synastry in one organized library.";
const url = "https://www.cosmicdossier.com/articles";
const schema = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: title,
  description,
  url,
  mainEntity: {
    "@type": "ItemList",
    itemListElement: topics.map((topic, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: topic.label,
      url: "https://www.cosmicdossier.com" + topicLibraryHref(topic),
    })),
  },
};

export const Route = createFileRoute("/articles/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
    ],
  }),
  component: ArticlesIndex,
});

function ArticlesIndex() {
  const [query, setQuery] = useState("");
  const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const matches = searchIndex.filter((entry) => terms.every((term) => entry.text.includes(term)));

  const dissociationGuides = traumaTopics.filter(
    (topic) =>
      topic.slug === "dissociative-identity-disorder" ||
      topic.slug === "depersonalization-derealization-disorder",
  );
  const matchingTrauma = terms.length
    ? traumaTopics.filter((topic) =>
        terms.every((term) =>
          [topic.name, topic.classification, traumaGuides[topic.slug].description]
            .join(" ")
            .toLowerCase()
            .includes(term),
        ),
      )
    : dissociationGuides;

  return (
    <main className="relative min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <StarField count={45} />
      <div id="all" className="relative mx-auto max-w-5xl px-5 pt-24 pb-16">
        <h1 className="font-display text-4xl text-gold sm:text-5xl">
          Psychology articles &amp; guides
        </h1>
        <p className="mt-4 max-w-3xl leading-relaxed text-muted-foreground">
          Explore personality, relationships, human behavior, astrology and synastry in the Dossier
          Library.
        </p>
        <div className="panel mt-6 p-4">
          <label className="grid gap-2 text-sm text-foreground">
            Search guides and case files
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search topics, theories, or names..."
              className="min-h-11 w-full min-w-0 rounded-md border border-primary/30 bg-background px-3 py-2 text-base focus-visible:outline-primary"
            />
          </label>
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              className="min-h-11 text-sm text-primary"
            >
              Clear search
            </button>
          )}
        </div>
        {terms.length === 0 && (
          <section className="panel mt-6 space-y-3 p-6">
            <h2 className="font-display text-2xl text-gold">
              Understanding attachment in everyday life
            </h2>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Explore how relational uncertainty can lead to{" "}
              <a
                href="/articles/why-some-people-need-reassurance-constantly"
                className="text-primary underline"
              >
                repeated reassurance seeking
              </a>{" "}
              and how fear of disapproval can contribute to{" "}
              <a
                href="/articles/the-psychology-of-people-pleasing"
                className="text-primary underline"
              >
                people-pleasing and self-silencing
              </a>
              . These practical guides distinguish protective patterns from ordinary emotional
              needs.
            </p>
          </section>
        )}
        {terms.length === 0 && (
          <section className="panel mt-6 p-6">
            <h2 className="font-display text-2xl text-gold">Dissociative disorders</h2>
            <ul className="mt-3 space-y-3 text-sm">
              {dissociationGuides.map((guide) => (
                <li key={guide.slug}>
                  <a href={"/trauma/" + guide.slug} className="text-primary underline">
                    {guide.name} →
                  </a>
                </li>
              ))}
            </ul>
          </section>
        )}
        {terms.length === 0 ? (
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {topics.map((topic) => {
              const count = topicLibraryCount(topic);
              return (
                <a
                  key={topic.id}
                  href={topicLibraryHref(topic)}
                  className="panel group flex min-w-0 flex-col p-6"
                >
                  <h2 className="font-display text-2xl text-gold">{topic.label}</h2>
                  <p className="mt-3 flex-1 leading-relaxed text-muted-foreground">
                    {topic.description}
                  </p>
                  <p className="mt-4 text-sm text-muted-foreground">
                    {count === 1
                      ? "1 guide"
                      : count +
                        ([
                          "therapy-treatment-approaches",
                          "anxiety-disorders",
                          "trauma-and-stressor-disorders",
                          "neurodevelopmental-conditions",
                        ].includes(topic.id)
                          ? " guides"
                          : " guides & case files")}
                  </p>
                  <span className="mt-4 text-primary">Explore topic →</span>
                </a>
              );
            })}
          </div>
        ) : (
          <section className="mt-6">
            <h2 className="font-display text-2xl">Search results</h2>
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              {topics
                .filter(
                  (topic) =>
                    topic.guide &&
                    terms.every((term) =>
                      [topic.label, topic.guide, topic.description]
                        .join(" ")
                        .toLowerCase()
                        .includes(term),
                    ),
                )
                .map((topic) => (
                  <GuideCard key={topic.id} topic={topic} />
                ))}
              {matchingTrauma.map((guide) => (
                <a key={guide.slug} href={"/trauma/" + guide.slug} className="panel block p-5">
                  <p className="text-xs tracking-cosmic text-primary/80">
                    TRAUMA &amp; DISSOCIATION
                  </p>
                  <h3 className="mt-2 font-display text-2xl">{guide.name}</h3>
                  <p className="mt-3 text-sm text-muted-foreground">
                    {traumaGuides[guide.slug].description}
                  </p>
                  <span className="mt-4 inline-block text-xs text-primary">Read guide →</span>
                </a>
              ))}
              {matches.map((entry) => (
                <CaseCard key={entry.article.slug} {...entry} />
              ))}
            </div>
            {matches.length === 0 &&
              matchingTrauma.length === 0 &&
              !topics.some(
                (topic) =>
                  topic.guide &&
                  terms.every((term) =>
                    [topic.label, topic.guide, topic.description]
                      .join(" ")
                      .toLowerCase()
                      .includes(term),
                  ),
              ) && <p className="mt-4 text-muted-foreground">No matching guides or case files.</p>}
          </section>
        )}
      </div>
    </main>
  );
}
