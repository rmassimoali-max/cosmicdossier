import { Fragment } from "react";
import { ClinicalClassificationCard } from "@/components/cosmic/ClinicalClassificationCard";
import { buildMedicalConditions } from "@/lib/clinical-classification";
import { MoodRelated } from "@/components/cosmic/MoodRelated";
import { NeurodevelopmentalRelated } from "@/components/cosmic/NeurodevelopmentalRelated";
import { AnxietyArt } from "@/components/cosmic/AnxietyArt";
import { createFileRoute, Link, notFound, redirect } from "@tanstack/react-router";
import { StarField } from "@/components/cosmic/StarField";
import { SectionTitle, GoldLink } from "@/components/cosmic/ui";
import { anxietyDisorders, publishedAnxietySlugs } from "@/lib/anxiety-disorders";
import { anxietyGuides } from "@/lib/anxiety-disorder-expansions";

const seoTitles: Record<string, string> = {
  "generalized-anxiety-disorder": "GAD: Symptoms & Treatment | Cosmic Dossier",
  "panic-disorder": "Panic Disorder: Symptoms & Treatment | Cosmic Dossier",
  "social-anxiety-disorder": "Social Anxiety Disorder: Treatment | Cosmic Dossier",
  agoraphobia: "Agoraphobia: Symptoms & Treatment | Cosmic Dossier",
  "specific-phobias": "Specific Phobias: Symptoms & Treatment | Cosmic Dossier",
  "separation-anxiety-disorder": "Separation Anxiety Disorder: Treatment | Cosmic Dossier",
  "selective-mutism": "Selective Mutism: Symptoms & Treatment | Cosmic Dossier",
  "substance-medication-induced-anxiety": "Substance-Induced Anxiety: Treatment | Cosmic Dossier",
  "anxiety-due-to-medical-condition": "Anxiety Due to Medical Conditions | Cosmic Dossier",
  "obsessive-compulsive-disorder": "OCD: Symptoms & Treatment | Cosmic Dossier",
};

const base = "https://www.cosmicdossier.com";
export const Route = createFileRoute("/anxiety-disorders/$slug")({
  beforeLoad: ({ params }) => {
    if (params.slug === "post-traumatic-stress-disorder")
      throw redirect({ href: "/trauma/post-traumatic-stress-disorder", statusCode: 301 });
  },
  loader: ({ params }) => {
    const disorder = anxietyDisorders.find((d) => d.slug === params.slug);
    const guide = anxietyGuides[params.slug];
    if (!disorder || !guide || !publishedAnxietySlugs.includes(disorder.slug)) throw notFound();
    return { disorder, guide };
  },
  head: ({ loaderData }) => {
    if (!loaderData) return { meta: [{ title: "Not found | Cosmic Dossier" }] };
    const { disorder, guide } = loaderData;
    const url = base + "/anxiety-disorders/" + disorder.slug;
    const title = seoTitles[disorder.slug] ?? guide.title;
    const schemas = [
      {
        "@context": "https://schema.org",
        "@type": "MedicalWebPage",
        name: disorder.name,
        description: guide.description,
        url,
        ...(disorder.isDiagnosableCondition
          ? { about: buildMedicalConditions(disorder, url, guide.description) }
          : {}),
        audience: { "@type": "MedicalAudience", audienceType: "Patient" },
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
            name: "Anxiety Disorders",
            item: base + "/anxiety-disorders",
          },
          { "@type": "ListItem", position: 3, name: disorder.name, item: url },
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
  component: AnxietyPage,
});

function AnxietyPage() {
  const { disorder, guide } = Route.useLoaderData();
  const related = anxietyDisorders.filter(
    (d) => d.slug !== disorder.slug && publishedAnxietySlugs.includes(d.slug),
  );
  return (
    <main className="relative min-h-screen">
      <StarField count={35} />
      <article className="relative mx-auto max-w-3xl px-5 py-16 sm:py-20">
        <a href="/anxiety-disorders" className="text-xs text-muted-foreground hover:text-primary">
          ← All anxiety disorders
        </a>
        <header className="mt-8">
          <AnxietyArt slug={disorder.slug} className="mb-8 h-48 w-full rounded-2xl sm:h-64" />
          <p className="tracking-cosmic text-xs text-primary/80">{guide.classification}</p>
          <SectionTitle as="h1">{disorder.name}</SectionTitle>
          <p className="mt-4 text-lg italic leading-relaxed text-foreground/75">
            “{disorder.tagline}”
          </p>
          <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
            Illustrative experience, not a diagnostic criterion. This educational guide does not
            diagnose or replace professional assessment or treatment.
          </p>
        </header>
        {guide.sections.map((section, index) => (
          <Fragment key={section.heading}>
            {index === 1 && <ClinicalClassificationCard classification={disorder} />}
            <section className="panel mt-6 p-6 sm:p-8">
              <h2 className="font-display text-xl text-gold">{section.heading}</h2>
              {section.paragraphs.map((p) => (
                <p key={p} className="mt-3 text-sm leading-7 text-muted-foreground">
                  {p}
                </p>
              ))}
              {index === 1 && (
                <div className="mt-6 overflow-x-auto">
                  <h3 className="font-display text-lg text-gold">
                    Everyday traits vs. clinical threshold
                  </h3>
                  <p className="mt-2 text-xs text-muted-foreground">
                    Broad educational contrasts, not a self-scoring checklist.
                  </p>
                  <table className="mt-3 w-full min-w-[560px] border-collapse text-left text-xs leading-6 text-muted-foreground">
                    <thead>
                      <tr className="border-b border-primary/20 text-foreground">
                        <th scope="col" className="p-3">
                          Dimension
                        </th>
                        <th scope="col" className="p-3">
                          Everyday / Healthy-Range Stress
                        </th>
                        <th scope="col" className="p-3">
                          Clinical Disorder Threshold
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {guide.comparison.map(([dimension, everyday, clinical]) => (
                        <tr key={dimension} className="border-b border-border/60 last:border-0">
                          <th scope="row" className="p-3 text-foreground">
                            {dimension}
                          </th>
                          <td className="p-3">{everyday}</td>
                          <td className="p-3">{clinical}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
              {section.heading === "Differential diagnosis and overlap" && (
                <div className="mt-4 flex flex-wrap gap-3">
                  {guide.related.map((link) => (
                    <a key={link.href} href={link.href} className="text-sm text-primary underline">
                      {link.label} →
                    </a>
                  ))}
                </div>
              )}
            </section>
          </Fragment>
        ))}
        <section className="panel mt-6 p-6 sm:p-8">
          <h2 className="font-display text-xl text-gold">Frequently asked questions</h2>
          {guide.faq.map((f) => (
            <div key={f.question} className="mt-5">
              <h3 className="font-display text-lg text-foreground">{f.question}</h3>
              <p className="mt-2 text-sm leading-7 text-muted-foreground">{f.answer}</p>
            </div>
          ))}
        </section>
        <section className="panel mt-6 p-6 sm:p-8">
          <h2 className="font-display text-xl text-gold">Clinical references</h2>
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
          <Link to="/therapy" className="mt-4 inline-block text-primary underline">
            Explore therapy guides →
          </Link>
        </section>
        <div className="panel mt-8 p-6 sm:p-8">
          <p className="tracking-cosmic text-xs text-primary/80">THE DOSSIER CONNECTION</p>
          <h2 className="mt-2 font-display text-2xl text-gold">
            See healthy-range patterns in context.
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            Explore personality and attachment patterns for reflection, not clinical diagnosis.
          </p>
          {["generalized-anxiety-disorder", "obsessive-compulsive-disorder"].includes(
            disorder.slug,
          ) && (
            <p className="mt-4 text-sm text-muted-foreground">
              Explore how you respond to unknown outcomes with the{" "}
              <a href="/tests/intolerance-of-uncertainty" className="text-primary underline">
                Intolerance of Uncertainty reflection
              </a>
              . It cannot diagnose or rule out a disorder.
            </p>
          )}
          {disorder.slug === "social-anxiety-disorder" && (
            <p className="mt-4 text-sm text-muted-foreground">
              Explore apprehension about social evaluation with the{" "}
              <a href="/tests/social-anxiety-traits" className="text-primary underline">
                Social Anxiety Traits reflection
              </a>
              . Explore concern about rejection and expectations of rejection with the{" "}
              <a href="/tests/rejection-sensitivity" className="text-primary underline">
                Rejection Sensitivity reflection
              </a>
              . This educational questionnaire cannot diagnose or rule out a disorder.
            </p>
          )}
          <GoldLink to="/input" className="mt-5 inline-flex">
            Build My Dossier →
          </GoldLink>
        </div>
        {["generalized-anxiety-disorder", "obsessive-compulsive-disorder"].includes(
          disorder.slug,
        ) ? (
          <p>
            Explore{" "}
            <a href="/tests/perfectionism" className="text-primary underline">
              Multidimensional Perfectionism
            </a>
            , an educational reflection on standards, doubts and reactions to errors, not a
            diagnostic screen.
          </p>
        ) : null}
        <NeurodevelopmentalRelated slug={disorder.slug} />
        {related.length > 0 && (
          <section className="mt-8">
            <h2 className="font-display text-xl text-gold">Related clinical guides</h2>
            <div className="mt-4 grid gap-3">
              {related.map((d) => (
                <a
                  key={d.slug}
                  href={
                    (d.slug === "post-traumatic-stress-disorder"
                      ? "/trauma/"
                      : "/anxiety-disorders/") + d.slug
                  }
                  className="panel flex items-center gap-3 p-4 text-primary"
                >
                  <AnxietyArt slug={d.slug} className="h-12 w-12 shrink-0 rounded-lg" />
                  {d.name} →
                </a>
              ))}
            </div>
          </section>
        )}
        <MoodRelated group="anxiety" slug={disorder.slug} />
      </article>
    </main>
  );
}
