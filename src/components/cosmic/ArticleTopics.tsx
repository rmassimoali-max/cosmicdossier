import type { ReactNode } from "react";
import { ArticleFigure } from "@/components/cosmic/ArticleFigure";
import { articleIllustrations } from "@/lib/article-illustrations";
import { Link } from "@tanstack/react-router";
import { StarField } from "@/components/cosmic/StarField";
import { searchIndex, topics, topicLibraryCount } from "@/lib/articleTopics";

type Topic = (typeof topics)[number];
type Entry = (typeof searchIndex)[number];

export function CaseCard({ article, index }: Entry) {
  return (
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
      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{article.excerpt}</p>
      <span className="mt-4 inline-block text-xs text-primary">Open case file →</span>
    </Link>
  );
}

export function GuideCard({ topic }: { topic: Topic }) {
  return (
    <a href={topic.href} className="panel block border border-primary/50 p-5">
      <p className="text-xs uppercase tracking-widest text-primary">Core Guide</p>
      <h3 className="mt-2 font-display text-2xl">{topic.guide}</h3>
      <span className="mt-3 inline-block text-sm text-primary">Explore guide →</span>
    </a>
  );
}

export function TopicPage({ topic, companion }: { topic: Topic; companion?: ReactNode }) {
  const entries = searchIndex.filter((entry) => entry.topic === topic.id);
  return (
    <main className="relative min-h-screen">
      <StarField count={45} />
      <div className="relative mx-auto max-w-5xl px-5 pt-24 pb-16">
        <Link to="/articles" className="inline-flex min-h-11 items-center text-primary">
          ← Back to All Topics
        </Link>
        <h1 className="mt-4 font-display text-4xl text-gold sm:text-5xl">{topic.label}</h1>
        <p className="mt-4 max-w-3xl leading-relaxed text-muted-foreground">{topic.description}</p>
        {topic.id === "attachment-relationships" && (
          <p className="mt-3 text-sm text-muted-foreground">
            {topicLibraryCount(topic)} guides &amp; case files
          </p>
        )}
        {(() => {
          const illustration = articleIllustrations[topic.id];
          return illustration ? (
            <div className="max-w-3xl">
              <ArticleFigure illustration={illustration} />
            </div>
          ) : null;
        })()}
        <section className="mt-8">
          <h2 className="mb-4 font-display text-2xl">Start here</h2>
          <GuideCard topic={topic} />
        </section>
        {companion}
        <section className="mt-8">
          <h2 className="font-display text-2xl">Dossier Case Files</h2>
          {entries.length ? (
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              {entries.map((entry) => (
                <CaseCard key={entry.article.slug} {...entry} />
              ))}
            </div>
          ) : (
            <p className="mt-4 text-muted-foreground">More case files are coming to this topic.</p>
          )}
        </section>
      </div>
    </main>
  );
}
