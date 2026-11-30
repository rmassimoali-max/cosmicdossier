// Copyright (c) Lovable. All rights reserved.
import { useState } from "react";
import { Link, createFileRoute } from "@tanstack/react-router";
import { StarField } from "@/components/cosmic/StarField";
import { articles } from "@/lib/articles";
import { STANDALONE_TEST_ARTICLES } from "@/lib/standaloneTestArticles";

const topics = [
  {
    id: "attachment-relationships",
    label: "Attachment & Relationships",
    guide: "Attachment Theory",
    href: "/attachment",
  },
  {
    id: "personality-types-traits",
    label: "Personality Types & Traits",
    guide: "MBTI Types",
    href: "/mbti",
  },
  {
    id: "clinical-personality-disorders",
    label: "Clinical & Personality Disorders",
    guide: "Personality Disorders",
    href: "/personality-disorders",
  },
  {
    id: "astrology-symbolic-systems",
    label: "Astrology & Symbolic Systems",
    guide: "Zodiac Signs",
    href: "/zodiac",
  },
] as const;

const allArticles = Array.from(
  new Map(
    [...articles, ...STANDALONE_TEST_ARTICLES].map((article) => [article.slug, article]),
  ).values(),
);

function topicFor(article: (typeof allArticles)[number]) {
  if (
    [
      "personality-traits-vs-personality-disorders",
      "psychopathy-vs-sociopathy-vs-antisocial-personality-disorder",
      "understanding-the-dark-triad",
    ].includes(article.slug)
  )
    return topics[2].id;
  if (/attachment|relationships/i.test(article.category)) return topics[0].id;
  if (/astrology|zodiac/i.test(article.category)) return topics[3].id;
  return topics[1].id;
}

const searchIndex = allArticles.map((article, index) => ({
  article,
  index,
  topic: topicFor(article),
  text: [article.title, article.category, article.excerpt, ...article.content]
    .join(" ")
    .toLowerCase(),
}));

const title = "Psychology Articles & Guides | Cosmic Dossier";
const description =
  "Explore psychology articles and core guides on attachment, relationships, personality traits, personality disorders and astrology in one organized library.";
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
      url: url + "#" + topic.id,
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
          Explore the patterns beneath personality, relationships and human behavior in the Dossier
          Library.
        </p>
        <div className="panel mt-6 p-4">
          <label className="grid gap-2 text-sm text-foreground">
            Search case files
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
        <nav aria-label="Article topics" className="mt-5 flex flex-wrap gap-2">
          <a
            href="#all"
            className="panel inline-flex min-h-11 items-center px-4 text-sm text-primary"
          >
            All
          </a>
          {topics.map((topic) => (
            <a
              key={topic.id}
              href={"#" + topic.id}
              className="panel inline-flex min-h-11 items-center px-4 text-sm text-primary"
            >
              {topic.label}
            </a>
          ))}
        </nav>
        <p role="status" className="mt-5 text-sm text-muted-foreground">
          {matches.length} of {allArticles.length} case files
        </p>
        {topics.map((topic) => (
          <section key={topic.id} id={topic.id} className="mt-10 scroll-mt-20">
            <h2 className="font-display text-3xl text-gold">{topic.label}</h2>
            <a href={topic.href} className="panel mt-4 block border border-primary/50 p-5">
              <p className="text-xs uppercase tracking-widest text-primary">Core Guide</p>
              <h3 className="mt-2 font-display text-2xl">{topic.guide}</h3>
              <span className="mt-3 inline-block text-sm text-primary">Explore guide →</span>
            </a>
            {topic.id === "astrology-symbolic-systems" && (
              <div className="mt-3 flex flex-wrap gap-4">
                <Link
                  to="/systems/$slug"
                  params={{ slug: "astrology" }}
                  className="inline-flex min-h-11 items-center text-primary"
                >
                  Natal charts →
                </Link>
                <Link
                  to="/systems/$slug"
                  params={{ slug: "synastry" }}
                  className="inline-flex min-h-11 items-center text-primary"
                >
                  Synastry →
                </Link>
              </div>
            )}
            {topic.id === "personality-types-traits" && (
              <div className="mt-3 flex flex-wrap gap-4">
                {["mbti", "enneagram", "big-five", "ai-analysis"].map((slug) => (
                  <Link
                    key={slug}
                    to="/systems/$slug"
                    params={{ slug }}
                    className="inline-flex min-h-11 items-center text-primary"
                  >
                    {
                      {
                        mbti: "MBTI",
                        enneagram: "Enneagram",
                        "big-five": "Big Five",
                        "ai-analysis": "Synthesis",
                      }[slug]
                    }{" "}
                    →
                  </Link>
                ))}
              </div>
            )}
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              {matches
                .filter((entry) => entry.topic === topic.id)
                .map(({ article, index }) => (
                  <Link
                    key={article.slug}
                    to="/articles/$slug"
                    params={{ slug: article.slug }}
                    className="panel group block min-w-0 p-5"
                  >
                    <div className="flex flex-wrap justify-between gap-2 text-xs uppercase tracking-widest text-primary/70">
                      <span>Dossier #{String(index + 1).padStart(2, "0")}</span>
                      <span>{article.readTime}</span>
                    </div>
                    <h3 className="mt-3 font-display text-2xl leading-tight group-hover:text-gold">
                      {article.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                      {article.excerpt}
                    </p>
                    <span className="mt-4 inline-block text-xs text-primary">Open case file →</span>
                  </Link>
                ))}
            </div>
          </section>
        ))}
        {matches.length === 0 && (
          <p className="mt-6 text-muted-foreground">
            No matching case files. Try another search term.
          </p>
        )}
        <div className="panel mt-10 p-6 text-center">
          <h2 className="font-display text-2xl">Curious how these patterns show up in you?</h2>
          <Link
            to="/input"
            className="mt-4 inline-flex min-h-11 items-center rounded-full border border-primary/50 px-5 text-primary"
          >
            Start My Report →
          </Link>
        </div>
      </div>
    </main>
  );
}
