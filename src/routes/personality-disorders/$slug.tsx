import { ClinicalClassificationCard } from "@/components/cosmic/ClinicalClassificationCard";
import { buildMedicalConditions } from "@/lib/clinical-classification";
import { MoodRelated } from "@/components/cosmic/MoodRelated";
import { NeurodevelopmentalRelated } from "@/components/cosmic/NeurodevelopmentalRelated";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { StarField } from "@/components/cosmic/StarField";
import { GoldLink, SectionTitle } from "@/components/cosmic/ui";
import { PDArt } from "@/components/cosmic/PDArt";
import { CLUSTER_INFO, pdBySlug, PERSONALITY_DISORDERS } from "@/lib/personality-disorders";
import { getClinicalExpansion } from "@/lib/personality-disorder-expansions";
import { therapyGuideArticles } from "@/lib/articles";
import { therapyDisorderLinks } from "@/lib/therapyDisorderLinks";

const anxietyComparisons: Record<string, { slug: string; label: string; context: string }[]> = {
  avoidant: [
    {
      slug: "social-anxiety-disorder",
      label: "Social anxiety disorder",
      context:
        "Compare fear of social evaluation with pervasive interpersonal inhibition and feelings of inadequacy. The diagnoses can coexist.",
    },
  ],
  "obsessive-compulsive": [
    {
      slug: "obsessive-compulsive-disorder",
      label: "Obsessive-compulsive disorder (OCD)",
      context:
        "Distinguish intrusive obsessions and compulsions from enduring perfectionism and control.",
    },
    {
      slug: "generalized-anxiety-disorder",
      label: "Generalized anxiety disorder",
      context: "Compare persistent, difficult-to-control worry with rigid personality patterns.",
    },
  ],
  dependent: [
    {
      slug: "separation-anxiety-disorder",
      label: "Separation anxiety disorder",
      context: "Distinguish distress about separation from a pervasive need to be cared for.",
    },
  ],
  borderline: [
    {
      slug: "post-traumatic-stress-disorder",
      label: "PTSD and complex PTSD",
      context:
        "Explore trauma-specific symptoms and overlapping difficulties in emotion regulation and relationships without treating the diagnoses as interchangeable.",
    },
  ],
};

export const Route = createFileRoute("/personality-disorders/$slug")({
  loader: ({ params }) => {
    const pd = pdBySlug(params.slug);
    if (!pd) throw notFound();
    return pd;
  },
  head: ({ loaderData }) => {
    if (!loaderData) return { meta: [{ title: "Not found — Cosmic Dossier" }] };
    const expansion = getClinicalExpansion(loaderData);
    const url = `https://www.cosmicdossier.com/personality-disorders/${loaderData.slug}`;
    const description = loaderData.overview.slice(0, 155);
    const faqSchema = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: expansion.faq.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: { "@type": "Answer", text: item.answer },
      })),
    };
    const pageSchema = {
      "@context": "https://schema.org",
      "@type": "MedicalWebPage",
      name: loaderData.name,
      description,
      url,
      about: buildMedicalConditions(loaderData, url, loaderData.overview),
      audience: { "@type": "MedicalAudience", audienceType: "Patient" },
      isPartOf: {
        "@type": "WebSite",
        name: "Cosmic Dossier",
        url: "https://www.cosmicdossier.com",
      },
    };
    const breadcrumbSchema = {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.cosmicdossier.com/" },
        {
          "@type": "ListItem",
          position: 2,
          name: "Personality Disorders",
          item: "https://www.cosmicdossier.com/personality-disorders",
        },
        { "@type": "ListItem", position: 3, name: loaderData.name, item: url },
      ],
    };
    return {
      meta: [
        { title: `${loaderData.name} | Cosmic Dossier` },
        { name: "description", content: description },
        { property: "og:title", content: `${loaderData.name} | Cosmic Dossier` },
        { property: "og:description", content: loaderData.tagline },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
      scripts: [
        { type: "application/ld+json", children: JSON.stringify(pageSchema) },
        { type: "application/ld+json", children: JSON.stringify(faqSchema) },
        { type: "application/ld+json", children: JSON.stringify(breadcrumbSchema) },
      ],
    };
  },
  component: PDPage,
});

function PDPage() {
  const pd = Route.useLoaderData();
  const clinical = getClinicalExpansion(pd);
  const therapies = therapyGuideArticles.filter((article) =>
    (therapyDisorderLinks[pd.slug] ?? []).includes(article.slug),
  );
  const related = PERSONALITY_DISORDERS.filter(
    (item) => item.cluster === pd.cluster && item.slug !== pd.slug,
  ).slice(0, 3);

  return (
    <main className="relative min-h-screen">
      <StarField count={35} />
      <article className="relative mx-auto max-w-3xl px-5 py-16 sm:py-20">
        <Link
          to="/personality-disorders"
          className="text-xs text-muted-foreground hover:text-primary"
        >
          ← All personality disorders
        </Link>
        <PDArt theme={pd.artTheme} className="mt-8 h-48 w-full rounded-2xl sm:h-64" />
        <header className="mt-8">
          <p className="tracking-cosmic text-xs text-primary/80">
            {pd.cluster === "other" ? CLUSTER_INFO.other.label : CLUSTER_INFO[pd.cluster].label}
          </p>
          <SectionTitle as="h1">{pd.name}</SectionTitle>
          <p className="mt-4 text-lg italic leading-relaxed text-foreground/75">"{pd.tagline}"</p>
        </header>

        <section className="panel mt-8 p-6 sm:p-9">
          <h2 className="font-display text-xl text-gold">Overview</h2>
          <p className="mt-3 text-[0.98rem] leading-8 text-foreground/90">{pd.overview}</p>
          <p className="mt-4 text-sm leading-7 text-muted-foreground">{clinical.overview}</p>
        </section>

        <ClinicalClassificationCard classification={pd} />

        <section className="panel mt-6 p-6 sm:p-8">
          <h2 className="font-display text-xl text-gold">Core features</h2>
          <p className="mt-3 text-sm leading-7 text-muted-foreground">
            The following summarizes the relevant DSM-5-TR features in everyday language. It is
            educational rather than a self-scoring checklist: diagnosis depends on the full pattern,
            threshold, developmental history, context, and impairment.
          </p>
          <ul className="mt-4 space-y-3 text-sm leading-7 text-muted-foreground">
            {clinical.criteria.map((item) => (
              <li key={item} className="flex gap-2">
                <span className="text-primary/80">✦</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="panel mt-6 p-6 sm:p-8">
          <h2 className="font-display text-xl text-gold">How it can develop</h2>
          <p className="mt-3 text-sm leading-7 text-muted-foreground">{clinical.development}</p>
        </section>

        <section className="panel mt-6 p-6 sm:p-8">
          <h2 className="font-display text-xl text-gold">
            Differential diagnosis: What it looks like vs. what it isn't
          </h2>
          <p className="mt-3 text-sm leading-7 text-muted-foreground">{clinical.differential}</p>
          {["borderline", "avoidant", "dependent", "paranoid", "schizotypal", "schizoid"].includes(
            pd.slug,
          ) && (
            <div className="mt-5 rounded-lg border border-primary/20 p-4 text-sm leading-7 text-muted-foreground">
              <h3 className="font-display text-lg text-gold">Trauma-related distinctions</h3>
              <p className="mt-2">
                {
                  (
                    {
                      borderline:
                        "CPTSD and BPD may share emotion regulation and relationship difficulties, but their diagnostic requirements differ and both can coexist.",
                      avoidant:
                        "Trauma-related withdrawal may overlap with fear of rejection, but does not establish enduring avoidant personality pathology.",
                      dependent:
                        "Appeasement and reliance on others may be protective responses to danger rather than evidence of a pervasive dependent personality pattern.",
                      paranoid:
                        "Vigilance following betrayal or ongoing danger should be distinguished from pervasive, disproportionate suspiciousness.",
                      schizoid:
                        "Interpersonal detachment differs from the subjective sense of unreality or disruptions of identity and memory found in dissociative disorders.",
                      schizotypal:
                        "Dissociation and trauma-related perceptual experiences require assessment distinct from enduring schizotypal patterns.",
                    } as Record<string, string>
                  )[pd.slug]
                }
              </p>
              <div className="mt-3 flex flex-wrap gap-3">
                <a href="/trauma/complex-ptsd" className="text-primary underline">
                  Complex PTSD
                </a>
                <a href="/trauma/attachment-trauma" className="text-primary underline">
                  Attachment trauma
                </a>
                {pd.slug === "dependent" && (
                  <a
                    href="/trauma/nervous-system-and-trauma-responses"
                    className="text-primary underline"
                  >
                    Protective appeasement
                  </a>
                )}
                {pd.slug === "paranoid" && (
                  <a
                    href="/trauma/betrayal-and-relational-trauma"
                    className="text-primary underline"
                  >
                    Betrayal trauma
                  </a>
                )}
                {["borderline", "schizoid", "schizotypal"].includes(pd.slug) && (
                  <>
                    <a
                      href="/trauma/dissociative-identity-disorder"
                      className="text-primary underline"
                    >
                      Dissociative Identity Disorder (DID)
                    </a>
                    <a
                      href="/trauma/depersonalization-derealization-disorder"
                      className="text-primary underline"
                    >
                      Depersonalization / Derealization Disorder (DPDR)
                    </a>
                  </>
                )}
                {pd.slug === "schizotypal" && (
                  <a
                    href="/trauma/dissociation-and-dissociative-responses"
                    className="text-primary underline"
                  >
                    Dissociation
                  </a>
                )}
              </div>
            </div>
          )}
          {anxietyComparisons[pd.slug]?.map((item) => (
            <div key={item.slug} className="mt-4 text-sm leading-7 text-muted-foreground">
              <a
                href={
                  (item.slug === "post-traumatic-stress-disorder"
                    ? "/trauma/"
                    : "/anxiety-disorders/") + item.slug
                }
                className="text-primary underline"
              >
                {item.label}
              </a>
              <p>{item.context}</p>
            </div>
          ))}
          <p className="mt-3 text-sm leading-7 text-muted-foreground">
            The practical distinction is not whether a person sometimes shows a related trait. It is
            whether the pattern is persistent, inflexible, developmentally established, and
            associated with meaningful impairment after other explanations have been considered. A
            careful assessment can conclude that a trait is present without assigning a disorder.
          </p>
        </section>

        <section className="panel mt-6 p-6 sm:p-8">
          <h2 className="font-display text-xl text-gold">Trait Spectrum Comparison Table</h2>
          <p className="mt-3 text-sm leading-7 text-muted-foreground">
            These are broad contrasts, not diagnostic rules. Stress responses and healthy traits
            vary across people and cultures.
          </p>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[760px] border-collapse text-left text-xs leading-6 text-muted-foreground">
              <thead>
                <tr className="border-b border-primary/20 text-foreground">
                  <th scope="col" className="p-3">
                    Dimension
                  </th>
                  <th scope="col" className="p-3">
                    Healthy Trait / Normal Variation
                  </th>
                  <th scope="col" className="p-3">
                    Attachment / Stress Response
                  </th>
                  <th scope="col" className="p-3">
                    Clinical Personality Disorder
                  </th>
                </tr>
              </thead>
              <tbody>
                {[
                  "Core Motivation",
                  "Emotional Experience",
                  "Flexibility Under Stress",
                  "Functional Impact",
                ].map((label, index) => (
                  <tr key={label} className="border-b border-border/60 last:border-0">
                    <th scope="row" className="p-3 text-foreground">
                      {label}
                    </th>
                    {(clinical.rows[index] ?? []).map((cell, column) => (
                      <td key={column} className="p-3 align-top">
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="panel mt-6 p-6 sm:p-8">
          <h2 className="font-display text-xl text-gold">
            Growth orientation &amp; how therapy works
          </h2>
          <p className="mt-3 text-sm leading-7 text-muted-foreground">{clinical.therapy}</p>
          <p className="mt-3 text-sm leading-7 text-muted-foreground">{clinical.closing}</p>
        </section>

        <section className="panel mt-6 p-6 sm:p-8">
          <h2 className="font-display text-xl text-gold">Frequently Asked Questions</h2>
          <div className="mt-4 space-y-5">
            {clinical.faq.map((item) => (
              <div key={item.question}>
                <h3 className="font-semibold text-foreground">{item.question}</h3>
                <p className="mt-2 text-sm leading-7 text-muted-foreground">{item.answer}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="panel mt-6 p-6 sm:p-8">
          <h2 className="font-display text-xl text-gold">References &amp; Clinical Sources</h2>
          <p className="mt-2 text-sm leading-7 text-muted-foreground">
            These sources support general diagnostic frameworks and selected clinical concepts. They
            are not a substitute for an individual assessment.
          </p>
          <ol className="mt-4 list-decimal space-y-3 pl-5 text-xs leading-6 text-muted-foreground">
            {clinical.references.map((ref) => (
              <li key={ref.title}>
                {ref.href ? (
                  <a
                    className="text-primary underline"
                    href={ref.href}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {ref.title}
                  </a>
                ) : (
                  ref.title
                )}
              </li>
            ))}
          </ol>
        </section>

        {therapies.length > 0 && (
          <section className="panel mt-8 p-6 sm:p-8">
            <h2 className="font-display text-xl text-gold">Related Therapy Approaches</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Explore approaches discussed in relation to these patterns. Evidence varies by
              disorder and modality; these links are educational, not treatment recommendations.
            </p>
            <ul className="mt-4 space-y-3">
              {therapies.map((article) => (
                <li key={article.slug}>
                  <Link
                    to="/articles/$slug"
                    params={{ slug: article.slug }}
                    className="text-primary underline"
                  >
                    {article.title}
                  </Link>
                </li>
              ))}
            </ul>
            <Link to="/therapy" className="mt-4 inline-block text-primary underline">
              Explore all therapy guides
            </Link>
          </section>
        )}

        <section className="panel mt-8 p-6 sm:p-8">
          <h2 className="font-display text-xl text-gold">
            Non-clinical parallels (Healthy-range frameworks)
          </h2>
          <p className="mt-3 text-sm leading-7 text-muted-foreground">
            Normal-range frameworks can describe tendencies that overlap loosely with clinical
            language without diagnosing a disorder. The Big Five describes broad trait dimensions;
            PSY-5 scales describe personality dimensions relevant to psychopathology research;
            attachment frameworks describe patterns in closeness and security. A trait score is not
            a diagnosis, and elevated scores require context. MBTI, Enneagram, and astrology are
            non-clinical interpretive tools: they do not diagnose personality disorders, establish
            clinical risk, or replace psychiatric evaluation. Cosmic Dossier uses these frameworks
            for reflection, not clinical screening or treatment.
          </p>
          <p className="mt-3 text-sm leading-7 text-muted-foreground">
            For a non-diagnostic trait perspective, explore the{" "}
            <Link
              to="/assessments/comprehensive-psy5-personality-inventory"
              className="text-primary underline"
            >
              PSY-5 personality inventory
            </Link>{" "}
            and its educational limitations.
          </p>
        </section>

        <section className="panel mt-8 p-6 sm:p-8">
          <p className="text-xs leading-relaxed text-muted-foreground">
            This page is educational and destigmatizing in intent, not a diagnostic tool.
            Personality disorders are diagnosed by qualified clinicians through structured clinical
            assessment — not self-identification against a list of traits. If anything here
            resonates strongly, a conversation with a mental health professional is the right next
            step.
          </p>
          {(pd.slug === "borderline" || pd.slug === "antisocial") && (
            <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
              {pd.slug === "borderline"
                ? "If you are in immediate emotional crisis or may hurt yourself, call or text 988 in the US or Canada, contact local emergency services, or go to the nearest emergency department. If you are elsewhere, use your local crisis line or emergency number."
                : "If you are concerned that you may seriously harm yourself or someone else, move away from immediate means of harm and contact local emergency services or a crisis service now. In the US or Canada, call or text 988 for mental health crisis support; use emergency services when there is immediate danger."}
            </p>
          )}
        </section>

        <div className="panel mt-8 p-6 sm:p-8">
          <p className="tracking-cosmic text-xs text-primary/80">THE DOSSIER CONNECTION</p>
          <h2 className="mt-2 font-display text-2xl text-gold">
            See healthy-range patterns in context.
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            Cosmic Dossier maps personality across MBTI, Enneagram, attachment style, Big Five and
            astrology — a different, non-clinical lens on the patterns that make you, you.
          </p>
          <GoldLink to="/input" className="mt-5 inline-flex">
            Build My Dossier →
          </GoldLink>
        </div>

        <NeurodevelopmentalRelated slug={pd.slug} />
        {related.length ? (
          <section className="mt-12">
            <div className="flex items-center gap-3 text-xs text-primary/80">
              <span className="tracking-cosmic">SAME CLUSTER</span>
              <span className="h-px flex-1 bg-primary/20" />
            </div>
            <div className="mt-5 grid gap-3">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  to="/personality-disorders/$slug"
                  params={{ slug: item.slug }}
                  className="panel flex items-center gap-4 p-5 transition-transform duration-300 hover:-translate-y-0.5"
                >
                  <PDArt theme={item.artTheme} className="h-12 w-12 shrink-0 rounded-lg" />
                  <div>
                    <h3 className="font-display text-lg text-foreground">{item.name}</h3>
                    <p className="mt-1 text-xs text-muted-foreground">{item.tagline}</p>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        ) : null}
        <MoodRelated group="personality" slug={pd.slug} />
      </article>
    </main>
  );
}
