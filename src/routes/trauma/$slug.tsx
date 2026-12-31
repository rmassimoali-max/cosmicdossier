import { Fragment } from "react";
import { ClinicalClassificationCard } from "@/components/cosmic/ClinicalClassificationCard";
import { buildMedicalConditions } from "@/lib/clinical-classification";
import { MoodRelated } from "@/components/cosmic/MoodRelated";
import { NeurodevelopmentalRelated } from "@/components/cosmic/NeurodevelopmentalRelated";
import { createFileRoute, notFound } from "@tanstack/react-router";
import { StarField } from "@/components/cosmic/StarField";
import { SectionTitle, GoldLink } from "@/components/cosmic/ui";
import { TraumaArt } from "@/components/cosmic/TraumaArt";
import { traumaTopics } from "@/lib/trauma";
import { traumaGuides } from "@/lib/trauma-guides";

const base = "https://www.cosmicdossier.com";
export const Route = createFileRoute("/trauma/$slug")({
  loader: ({ params }) => {
    const topic = traumaTopics.find((entry) => entry.slug === params.slug);
    if (!topic) throw notFound();
    return { topic, guide: traumaGuides[topic.slug] };
  },
  head: ({ loaderData }) => {
    if (!loaderData) return { meta: [{ title: "Not found | Cosmic Dossier" }] };
    const { topic, guide } = loaderData;
    const url = base + "/trauma/" + topic.slug;
    const title = topic.name + " | Cosmic Dossier";
    const isDissociativeGuide =
      topic.slug === "dissociative-identity-disorder" ||
      topic.slug === "depersonalization-derealization-disorder";
    const schemas = [
      {
        "@context": "https://schema.org",
        "@type": topic.isDiagnosableCondition ? "MedicalWebPage" : "Article",
        name: topic.name,
        headline: topic.name,
        description: guide.description,
        url,
        mainEntityOfPage: url,
        ...(topic.isDiagnosableCondition
          ? { about: buildMedicalConditions(topic, url, guide.description) }
          : {}),
      },
      ...(isDissociativeGuide
        ? [
            {
              "@context": "https://schema.org",
              "@type": "Article",
              headline: topic.name,
              description: guide.description,
              mainEntityOfPage: url,
              author: { "@type": "Organization", name: "Cosmic Dossier Editorial Team" },
              publisher: { "@type": "Organization", name: "Cosmic Dossier" },
              datePublished: "2026-12-19",
              dateModified: "2026-12-19",
            },
          ]
        : []),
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
          { "@type": "ListItem", position: 2, name: "Trauma", item: base + "/trauma" },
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
  component: TraumaPage,
});

function TraumaPage() {
  const { topic, guide } = Route.useLoaderData();
  const related = traumaTopics.filter((entry) => entry.slug !== topic.slug);
  const links = [...new Map(guide.related.map((link) => [link.href, link])).values()];
  return (
    <main className="relative min-h-screen">
      <StarField count={35} />
      <article className="relative mx-auto max-w-3xl px-5 py-16 sm:py-20">
        <a href="/trauma" className="text-xs text-muted-foreground hover:text-primary">
          ← All trauma guides
        </a>
        <header className="mt-8">
          <TraumaArt slug={topic.slug} className="mb-8 h-48 w-full rounded-2xl sm:h-64" />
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
          <Fragment key={section.heading}>
            {index === 1 && <ClinicalClassificationCard classification={topic} />}
            <section id={"section-" + (index + 1)} className="panel mt-6 scroll-mt-24 p-6 sm:p-8">
              <h2 className="font-display text-xl text-gold">{section.heading}</h2>
              {section.paragraphs.map((p) => (
                <p key={p} className="mt-3 text-sm leading-7 text-muted-foreground">
                  {p}
                </p>
              ))}
            </section>
          </Fragment>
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
          {topic.slug === "depersonalization-derealization-disorder" && (
            <p className="mt-4 text-sm text-muted-foreground">
              Distinguish immersive attention, everyday drift, and subjective detachment in the{" "}
              <a
                href="/tests/dissociative-absorption-experiences"
                className="text-primary underline"
              >
                Dissociative &amp; Absorption Experiences Inventory
              </a>
              . The educational reflection does not assess diagnostic criteria.
            </p>
          )}
          {topic.slug === "attachment-trauma" && (
            <p className="mt-4 text-sm text-muted-foreground">
              Explore concern about rejection and expectations of rejection with the{" "}
              <a href="/tests/rejection-sensitivity" className="text-primary underline">
                Rejection Sensitivity reflection
              </a>
              . This educational questionnaire cannot diagnose or rule out a disorder.
            </p>
          )}
          <GoldLink to="/input" className="mt-5 inline-flex">
            Build My Dossier →
          </GoldLink>
        </section>
        <NeurodevelopmentalRelated slug={topic.slug} />
        <section className="mt-8">
          <h2 className="font-display text-xl text-gold">More trauma files</h2>
          <div className="mt-4 grid gap-3">
            {related.map((entry) => (
              <a
                key={entry.slug}
                href={"/trauma/" + entry.slug}
                className="panel flex items-center gap-3 p-4 text-primary hover:border-primary/40"
              >
                <TraumaArt slug={entry.slug} className="h-12 w-12 shrink-0 rounded-lg" />
                {entry.name} →
              </a>
            ))}
          </div>
        </section>
        <MoodRelated group="trauma" slug={topic.slug} />
      </article>
    </main>
  );
}
