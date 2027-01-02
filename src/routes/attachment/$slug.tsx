import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { StarField } from "@/components/cosmic/StarField";
import { GoldLink, SectionTitle } from "@/components/cosmic/ui";
import { attachmentStyleBySlug, ATTACHMENT_STYLES } from "@/lib/attachment-styles";

import { ATTACHMENT_EXPANSIONS } from "@/lib/attachment-expansions";

export const Route = createFileRoute("/attachment/$slug")({
  loader: ({ params }) => {
    const style = attachmentStyleBySlug(params.slug);
    if (!style) throw notFound();
    return style;
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return { meta: [{ title: "Not found — Cosmic Dossier" }] };
    }
    const expansion = ATTACHMENT_EXPANSIONS[loaderData.slug];
    const url = `https://www.cosmicdossier.com/attachment/${loaderData.slug}`;
    const schemas = [
      {
        "@context": "https://schema.org",
        "@type": "Article",
        headline: loaderData.name,
        description: loaderData.overview,
        url,
        mainEntityOfPage: url,
        publisher: { "@type": "Organization", name: "Cosmic Dossier" },
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: expansion.faq.map(([question, answer]) => ({
          "@type": "Question",
          name: question,
          acceptedAnswer: { "@type": "Answer", text: answer },
        })),
      },
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: "https://www.cosmicdossier.com/",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Attachment",
            item: "https://www.cosmicdossier.com/attachment",
          },
          { "@type": "ListItem", position: 3, name: loaderData.name, item: url },
        ],
      },
    ];
    return {
      scripts: schemas.map((schema) => ({
        type: "application/ld+json",
        children: JSON.stringify(schema),
      })),
      meta: [
        { title: `${loaderData.name} | Cosmic Dossier` },
        { name: "description", content: loaderData.overview.slice(0, 155) },
        { property: "og:title", content: `${loaderData.name} | Cosmic Dossier` },
        { property: "og:description", content: loaderData.tagline },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: AttachmentStylePage,
});

function AttachmentStylePage() {
  const style = Route.useLoaderData();
  const expansion = ATTACHMENT_EXPANSIONS[style.slug];
  const others = ATTACHMENT_STYLES.filter((s) => s.slug !== style.slug);

  return (
    <main className="relative min-h-screen">
      <StarField count={35} />
      <article className="relative mx-auto max-w-3xl px-5 py-16 sm:py-20">
        <Link to="/attachment" className="text-xs text-muted-foreground hover:text-primary">
          ← All attachment styles
        </Link>

        <header className="mt-8">
          <SectionTitle as="h1">{style.name}</SectionTitle>
          <p className="mt-4 text-lg italic leading-relaxed text-foreground/75">{style.tagline}</p>
        </header>

        <div className="panel mt-8 p-6 sm:p-9">
          <h2 className="font-display text-xl text-gold">Overview</h2>
          <p className="mt-3 text-[0.98rem] leading-8 text-foreground/90">{style.overview}</p>
        </div>

        <div className="panel mt-6 p-6 sm:p-8">
          <h2 className="font-display text-xl text-gold">How it shows up</h2>
          <div className="mt-4 space-y-4">
            {style.howItShowsUp.map((item) => (
              <div key={item.context}>
                <p className="text-xs uppercase tracking-widest text-primary/70">{item.context}</p>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{item.example}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="panel mt-6 p-6 sm:p-8">
          <h2 className="font-display text-xl text-gold">How it's theorized to develop</h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{style.development}</p>
        </div>

        <section className="panel mt-6 p-6 sm:p-8">
          <h2 className="font-display text-xl text-gold">
            Triggers, Nervous System &amp; Coping Strategies
          </h2>
          {expansion.triggers.map((paragraph) => (
            <p key={paragraph} className="mt-3 text-sm leading-7 text-muted-foreground">
              {paragraph}
            </p>
          ))}
        </section>

        <section className="panel mt-6 p-6 sm:p-8">
          <h2 className="font-display text-xl text-gold">
            Communication Patterns: Reactive Habit vs. Secure Reframe
          </h2>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[480px] border-collapse text-left text-sm">
              <thead>
                <tr>
                  {["Situation", "Default Habit", "Secure Reframe"].map((heading) => (
                    <th
                      key={heading}
                      scope="col"
                      className="border-b border-primary/30 p-3 text-gold"
                    >
                      {heading}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {expansion.scripts.map(([situation, habit, reframe]) => (
                  <tr key={situation} className="border-b border-primary/15">
                    <th scope="row" className="p-3 align-top font-medium">
                      {situation}
                    </th>
                    <td className="p-3 align-top text-muted-foreground">{habit}</td>
                    <td className="p-3 align-top">{reframe}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="panel mt-6 p-6 sm:p-8">
          <h2 className="font-display text-xl text-gold">
            What It Is vs. What It Isn't (Differential &amp; Clinical Boundaries)
          </h2>
          {expansion.differential.map((paragraph) => (
            <p key={paragraph} className="mt-3 text-sm leading-7 text-muted-foreground">
              {paragraph}
            </p>
          ))}
          <p className="mt-4 text-sm leading-7 text-muted-foreground">
            Attachment patterns are not anxiety disorder diagnoses. Persistent fear or avoidance
            that interferes with daily life may warrant a separate clinical assessment.
          </p>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <Link to="/anxiety-disorders" className="text-primary underline">
                Understanding anxiety disorders
              </Link>
            </li>
            {style.slug === "anxious" && (
              <li>
                <Link
                  to="/anxiety-disorders/$slug"
                  params={{ slug: "separation-anxiety-disorder" }}
                  className="text-primary underline"
                >
                  Separation anxiety disorder and attachment-related fears
                </Link>
              </li>
            )}
            {style.slug === "fearful-avoidant" && (
              <li>
                <a href="/trauma/post-traumatic-stress-disorder" className="text-primary underline">
                  PTSD and trauma-related symptoms
                </a>
              </li>
            )}
          </ul>
          {(style.slug === "anxious" || style.slug === "fearful-avoidant") && (
            <div className="mt-4 text-sm leading-7 text-muted-foreground">
              <p>
                Attachment insecurity can overlap with protective responses to adversity, but
                attachment style alone does not establish trauma exposure or a clinical diagnosis.
              </p>
              <div className="mt-3 flex flex-wrap gap-3">
                <a href="/trauma/attachment-trauma" className="text-primary underline">
                  Attachment and developmental trauma
                </a>
                <a
                  href="/trauma/nervous-system-and-trauma-responses"
                  className="text-primary underline"
                >
                  Fight, flight, freeze and fawn
                </a>
                {style.slug === "fearful-avoidant" && (
                  <a href="/trauma/complex-ptsd" className="text-primary underline">
                    Complex PTSD
                  </a>
                )}
              </div>
            </div>
          )}
          {expansion.clinicalLinks.length > 0 && (
            <ul className="mt-4 space-y-2 text-sm">
              {expansion.clinicalLinks.map(([slug, label]) => (
                <li key={slug}>
                  <Link
                    to="/personality-disorders/$slug"
                    params={{ slug }}
                    className="text-primary underline"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>

        <div className="panel mt-6 p-6 sm:p-8">
          <h2 className="font-display text-xl text-gold">Does this sound familiar?</h2>
          <p className="mt-2 text-xs text-muted-foreground">
            These aren't a diagnostic checklist — just questions people with this pattern often
            recognize themselves in.
          </p>
          <ul className="mt-4 space-y-3">
            {style.reflectionPrompts.map((q) => (
              <li
                key={q}
                className="border-l-2 border-primary/40 pl-4 text-sm italic text-foreground/85"
              >
                {q}
              </li>
            ))}
          </ul>
        </div>

        <section className="panel mt-6 p-6 sm:p-8">
          <h2 className="font-display text-xl text-gold">
            {style.slug === "secure"
              ? "Maintaining Security & Earned Security"
              : "Beginning to heal this pattern"}
          </h2>
          {expansion.growth.map((paragraph) => (
            <p key={paragraph} className="mt-3 text-sm leading-7 text-muted-foreground">
              {paragraph}
            </p>
          ))}
        </section>

        <section className="panel mt-6 p-6 sm:p-8">
          <h2 className="font-display text-xl text-gold">Helpful Therapy Approaches</h2>
          <ul className="mt-4 space-y-3 text-sm leading-7">
            {expansion.therapies.map(([slug, label, explanation]) => (
              <li key={slug}>
                <Link to="/articles/$slug" params={{ slug }} className="text-primary underline">
                  {label}
                </Link>
                <span className="text-muted-foreground">: {explanation}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="panel mt-6 p-6 sm:p-8">
          <h2 className="font-display text-xl text-gold">Frequently Asked Questions</h2>
          <div className="mt-4 space-y-5">
            {expansion.faq.map(([question, answer]) => (
              <div key={question}>
                <h3 className="font-medium text-foreground">{question}</h3>
                <p className="mt-2 text-sm leading-7 text-muted-foreground">{answer}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="panel mt-6 p-6 sm:p-8">
          <h2 className="font-display text-xl text-gold">References &amp; Academic Sources</h2>
          <ul className="mt-4 space-y-3 break-words text-sm leading-7 text-muted-foreground">
            {expansion.references.map((reference) => (
              <li key={reference}>{reference}</li>
            ))}
          </ul>
        </section>

        <div className="panel mt-8 p-6 sm:p-8">
          <p className="text-xs leading-relaxed text-muted-foreground">
            This page is educational, not a diagnosis. Attachment style is best understood by a
            qualified therapist, who can consider your specific history and relationships — not
            determined by a self-assessment alone.
          </p>
        </div>

        <div className="panel mt-8 p-6 sm:p-8">
          <p className="tracking-cosmic text-xs text-primary/80">THE DOSSIER CONNECTION</p>
          <h2 className="mt-2 font-display text-2xl text-gold">See your own pattern.</h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            Cosmic Dossier includes a short attachment assessment as part of your full personality
            dossier, read alongside your MBTI, Enneagram, Big Five and astrology.
          </p>
          <GoldLink to="/input" className="mt-5 inline-flex">
            Build My Dossier →
          </GoldLink>
        </div>

        <section className="panel mt-8 p-6 sm:p-8">
          <h2 className="font-display text-xl text-gold">Attachment in everyday relationships</h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            Explore how attachment patterns interact with emotional regulation, boundaries and
            communication in these practical psychology guides.
          </p>
          {style.slug === "anxious" && (
            <p className="mt-3 text-sm leading-7 text-muted-foreground">
              Attachment anxiety can lead to{" "}
              <a
                href="/articles/why-some-people-need-reassurance-constantly"
                className="text-primary underline"
              >
                repeated reassurance seeking
              </a>{" "}
              when closeness feels uncertain, or{" "}
              <a
                href="/articles/the-psychology-of-people-pleasing"
                className="text-primary underline"
              >
                people-pleasing
              </a>{" "}
              when disagreement feels threatening. Neither strategy alone establishes an attachment
              style; the context and recurring function matter.
            </p>
          )}
          <ul className="mt-4 space-y-3 text-sm">
            {(style.slug === "anxious" || style.slug === "fearful-avoidant") && (
              <li>
                <Link
                  to="/articles/$slug"
                  params={{ slug: "limerence-vs-love-psychology" }}
                  className="text-primary underline"
                >
                  Limerence vs. Love: The Neuroscience of Obsessive Infatuation
                </Link>
              </li>
            )}
            <li>
              <Link
                to="/articles/$slug"
                params={{ slug: "psychology-of-anthropomorphism-attachment-ai" }}
                className="text-primary underline"
              >
                Why we fall in love with machines: anthropomorphism, attachment, and AI
              </Link>
            </li>
            <li>
              <Link
                to="/articles/$slug"
                params={{ slug: "what-actually-happens-during-an-attachment-trigger" }}
                className="text-primary underline"
              >
                What happens during an attachment trigger
              </Link>
            </li>
            <li>
              <Link
                to="/articles/$slug"
                params={{ slug: "avoidance-vs-healthy-independence" }}
                className="text-primary underline"
              >
                Avoidance versus healthy independence
              </Link>
            </li>
            <li>
              <Link
                to="/articles/$slug"
                params={{ slug: "why-some-people-need-reassurance-constantly" }}
                className="text-primary underline"
              >
                Why some people need reassurance constantly
              </Link>
            </li>
            <li>
              <Link
                to="/articles/$slug"
                params={{ slug: "the-psychology-of-people-pleasing" }}
                className="text-primary underline"
              >
                The psychology of people-pleasing
              </Link>
            </li>
            <li>
              <Link
                to="/articles/$slug"
                params={{ slug: "the-pursuer-distancer-cycle-explained" }}
                className="text-primary underline"
              >
                The pursuer-distancer cycle explained
              </Link>
            </li>
          </ul>
        </section>

        <section className="mt-12">
          <div className="flex items-center gap-3 text-xs text-primary/80">
            <span className="tracking-cosmic">THE OTHER STYLES</span>
            <span className="h-px flex-1 bg-primary/20" />
          </div>
          <div className="mt-5 grid gap-3">
            {others.map((item) => (
              <Link
                key={item.slug}
                to="/attachment/$slug"
                params={{ slug: item.slug }}
                className="panel p-5 transition-transform duration-300 hover:-translate-y-0.5"
              >
                <h3 className="font-display text-lg text-foreground">{item.name}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{item.tagline}</p>
              </Link>
            ))}
          </div>
        </section>
      </article>
    </main>
  );
}
