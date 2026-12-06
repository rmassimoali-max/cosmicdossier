import { MoodRelated } from "@/components/cosmic/MoodRelated";
import { createFileRoute, notFound } from "@tanstack/react-router";
import { StarField } from "@/components/cosmic/StarField";
import { SectionTitle, GoldLink } from "@/components/cosmic/ui";
import { NeurodevelopmentalArt } from "@/components/cosmic/NeurodevelopmentalArt";
import { neurodevelopmentalTopics } from "@/lib/neurodevelopmental";
import { neurodevelopmentalGuides } from "@/lib/neurodevelopmental-guides";

const base = "https://www.cosmicdossier.com";
const conditionNames: Record<string, string[]> = {
  "tic-disorders-and-tourette-syndrome": [
    "Tourette syndrome",
    "Persistent motor or vocal tic disorder",
    "Provisional tic disorder",
  ],
  "communication-and-motor-disorders": [
    "Language disorder",
    "Childhood-onset fluency disorder",
    "Developmental coordination disorder",
  ],
};
const diagnoses = new Set<string>(
  neurodevelopmentalTopics.filter((topic) => topic.group === "clinical").map((topic) => topic.slug),
);

export const Route = createFileRoute("/neurodevelopmental/$slug")({
  loader: ({ params }) => {
    const topic = neurodevelopmentalTopics.find((entry) => entry.slug === params.slug);
    if (!topic) throw notFound();
    return { topic, guide: neurodevelopmentalGuides[topic.slug] };
  },
  head: ({ loaderData }) => {
    if (!loaderData) return { meta: [{ title: "Not found | Cosmic Dossier" }] };
    const { topic, guide } = loaderData;
    const url = base + "/neurodevelopmental/" + topic.slug;
    const title = topic.seoTitle;
    const schemas = [
      {
        "@context": "https://schema.org",
        "@type": diagnoses.has(topic.slug) ? "MedicalWebPage" : "Article",
        name: topic.name,
        headline: topic.name,
        description: guide.description,
        url,
        mainEntityOfPage: url,
        ...(diagnoses.has(topic.slug)
          ? {
              about: (conditionNames[topic.slug] ?? [topic.name]).map((name) => ({
                "@type": "MedicalCondition",
                name,
              })),
            }
          : {}),
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: guide.faq.map((f) => ({
          "@type": "Question",
          name: f.question,
          acceptedAnswer: { "@type": "Answer", text: f.answer },
        })),
      },
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: base + "/" },
          {
            "@type": "ListItem",
            position: 2,
            name: "Neurodevelopmental",
            item: base + "/neurodevelopmental",
          },
          { "@type": "ListItem", position: 3, name: topic.name, item: url },
        ],
      },
    ];
    return {
      meta: [
        { title },
        { name: "description", content: guide.description },
        { property: "og:title", content: title },
        { property: "og:description", content: guide.description },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
      scripts: schemas.map((schema) => ({
        type: "application/ld+json",
        children: JSON.stringify(schema),
      })),
    };
  },
  component: NeurodevelopmentalPage,
});

function NeurodevelopmentalPage() {
  const { topic, guide } = Route.useLoaderData();
  const related = neurodevelopmentalTopics.filter((entry) => entry.slug !== topic.slug);
  const links = [...new Map(guide.related.map((link) => [link.href, link])).values()];
  return (
    <main className="relative min-h-screen">
      <StarField count={35} />
      <article className="relative mx-auto max-w-3xl px-5 py-16 sm:py-20">
        <a href="/neurodevelopmental" className="text-xs text-muted-foreground hover:text-primary">
          ← All neurodevelopmental guides
        </a>
        <header className="mt-8">
          <NeurodevelopmentalArt
            slug={topic.slug}
            className="mb-8 h-48 w-full rounded-2xl sm:h-64"
          />
          <p className="tracking-cosmic text-xs text-primary/80">{topic.classification}</p>
          <SectionTitle as="h1">{topic.name}</SectionTitle>
          <p className="mt-4 text-lg italic leading-relaxed text-foreground/75">
            “{topic.tagline}”
          </p>
          <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
            Illustrative experience, not a diagnostic criterion. This educational guide does not
            diagnose or replace professional assessment or treatment.
          </p>
        </header>
        <nav aria-label="On this page" className="panel mt-6 p-6">
          <h2 className="font-display text-lg text-gold">Inside this file</h2>
          <ul className="mt-3 space-y-2 text-sm">
            {guide.sections.map((section, index) => (
              <li key={section.heading}>
                <a className="text-primary hover:underline" href={"#section-" + (index + 1)}>
                  {section.heading}
                </a>
              </li>
            ))}
            <li>
              <a className="text-primary hover:underline" href="#comparisons">
                Comparison tables
              </a>
            </li>
            <li>
              <a className="text-primary hover:underline" href="#faq">
                Frequently asked questions
              </a>
            </li>
          </ul>
        </nav>
        {guide.sections.map((section, index) => (
          <section
            id={"section-" + (index + 1)}
            key={section.heading}
            className="panel mt-6 scroll-mt-24 p-6 sm:p-8"
          >
            <h2 className="font-display text-xl text-gold">{section.heading}</h2>
            {section.paragraphs.map((p) => (
              <p key={p} className="mt-3 text-sm leading-7 text-muted-foreground">
                {p}
              </p>
            ))}
          </section>
        ))}
        <div id="comparisons" className="scroll-mt-24">
          {guide.comparisons.map((comparison) => (
            <section key={comparison.heading} className="panel mt-6 p-6 sm:p-8">
              <h2 className="font-display text-xl text-gold">{comparison.heading}</h2>
              <p className="mt-2 text-xs text-muted-foreground">
                Educational contrasts, not a self-scoring diagnostic checklist.
              </p>
              <div
                className="mt-4 overflow-x-auto"
                role="region"
                aria-label={comparison.heading}
                tabIndex={0}
              >
                <table className="w-full min-w-[560px] border-collapse text-left text-xs leading-6 text-muted-foreground">
                  <thead>
                    <tr className="border-b border-primary/20 text-foreground">
                      {comparison.columns.map((column) => (
                        <th key={column} scope="col" className="p-3">
                          {column}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {comparison.rows.map(([first, second, third]) => (
                      <tr key={first} className="border-b border-border/60 last:border-0">
                        <th scope="row" className="p-3 text-foreground">
                          {first}
                        </th>
                        <td className="p-3">{second}</td>
                        <td className="p-3">{third}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          ))}
        </div>
        <section className="panel mt-6 p-6 sm:p-8">
          <h2 className="font-display text-xl text-gold">Related frameworks and guides</h2>
          <ul className="mt-4 space-y-3 text-sm">
            {links.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="text-primary underline">
                  {link.label} →
                </a>
              </li>
            ))}
          </ul>
        </section>
        <section id="faq" className="panel mt-6 scroll-mt-24 p-6 sm:p-8">
          <h2 className="font-display text-xl text-gold">Frequently asked questions</h2>
          {guide.faq.map((f) => (
            <div key={f.question} className="mt-5">
              <h3 className="font-display text-lg text-foreground">{f.question}</h3>
              <p className="mt-2 text-sm leading-7 text-muted-foreground">{f.answer}</p>
            </div>
          ))}
        </section>
        <section className="panel mt-6 p-6 sm:p-8">
          <h2 className="font-display text-xl text-gold">Clinical and academic references</h2>
          <ul className="mt-3 space-y-2 text-sm">
            {guide.references.map((ref) => (
              <li key={ref.href}>
                <a href={ref.href} className="text-primary underline">
                  {ref.label}
                </a>
              </li>
            ))}
          </ul>
        </section>
        <section className="panel mt-6 p-6 sm:p-8">
          <h2 className="font-display text-xl text-gold">When to seek support</h2>
          <p className="mt-3 text-sm leading-7 text-muted-foreground">
            If symptoms cause distress or interfere with daily life, speak with a qualified
            clinician. In the US, call or text{" "}
            <a className="text-primary underline" href="https://988lifeline.org/">
              988
            </a>{" "}
            for crisis support, or text HOME to 741741 through{" "}
            <a className="text-primary underline" href="https://www.crisistextline.org/">
              Crisis Text Line
            </a>
            . Call 911 for immediate danger or a medical emergency.
          </p>
          <a href="/therapy" className="mt-4 inline-block text-primary underline">
            Explore therapy guides →
          </a>
        </section>
        <section className="panel mt-8 p-6 sm:p-8">
          <p className="tracking-cosmic text-xs text-primary/80">THE DOSSIER CONNECTION</p>
          <h2 className="mt-2 font-display text-2xl text-gold">
            Explore your patterns in context.
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            Explore personality and attachment for reflection, not clinical diagnosis.
          </p>
          <GoldLink to="/input" className="mt-5 inline-flex">
            Build My Dossier →
          </GoldLink>
        </section>
        <section className="mt-8">
          <h2 className="font-display text-xl text-gold">More neurodevelopmental files</h2>
          <div className="mt-4 grid gap-3">
            {related.map((entry) => (
              <a
                key={entry.slug}
                href={"/neurodevelopmental/" + entry.slug}
                className="panel flex items-center gap-3 p-4 text-primary hover:border-primary/40"
              >
                <NeurodevelopmentalArt
                  slug={entry.slug}
                  className="h-12 w-12 shrink-0 rounded-lg"
                />
                {entry.name} →
              </a>
            ))}
          </div>
        </section>
        <MoodRelated group="neurodevelopmental" slug={topic.slug} />
      </article>
    </main>
  );
}
