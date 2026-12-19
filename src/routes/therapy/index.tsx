import { ArticleFigure } from "@/components/cosmic/ArticleFigure";
import { articleIllustrations } from "@/lib/article-illustrations";
import { CaseCard } from "@/components/cosmic/ArticleTopics";
import { searchIndex, topics, topicLibraryCount } from "@/lib/articleTopics";
import { MoodRelated } from "@/components/cosmic/MoodRelated";
import { createFileRoute } from "@tanstack/react-router";
import { TherapyFocusWidget } from "@/components/cosmic/TherapyFocusWidget";
import { StarField } from "@/components/cosmic/StarField";
import { SectionTitle } from "@/components/cosmic/ui";
import { therapyGuideArticles } from "@/lib/articles";

const topic = topics[4];
const illustration = articleIllustrations[topic.id];
const groups = [
  {
    title: "Systemic & Relational",
    slugs: [
      "family-systems-therapy",
      "internal-family-systems-ifs-therapy",
      "emotionally-focused-therapy-eft",
      "interpersonal-therapy-ipt",
    ],
  },
  {
    title: "Humanistic & Experiential",
    slugs: ["gestalt-therapy", "person-centered-therapy-rogerian", "existential-therapy"],
  },
  {
    title: "Cognitive & Behavioral",
    slugs: [
      "cognitive-behavioral-therapy-cbt",
      "dialectical-behavior-therapy-dbt",
      "acceptance-and-commitment-therapy-act",
      "exposure-therapy",
      "schema-therapy",
    ],
  },
  {
    title: "Psychodynamic & Depth",
    slugs: [
      "psychodynamic-therapy",
      "jungian-therapy",
      "mentalization-based-treatment-mbt",
      "transference-focused-psychotherapy-tfp",
    ],
  },
  {
    title: "Trauma-Focused & Somatic",
    slugs: ["emdr-therapy", "somatic-experiencing-therapy", "cognitive-processing-therapy"],
  },
];

const entries = searchIndex.filter((entry) => entry.topic === topic.id);
const ungrouped = entries.filter(
  (entry) => !groups.some((group) => group.slugs.includes(entry.article.slug)),
);

const base = "https://www.cosmicdossier.com";
const title = "Therapy & Treatment Approaches | Cosmic Dossier";
const description =
  "Compare psychotherapy approaches for trauma, anxiety, personality disorders, and relationship difficulties, including CBT, CPT, EMDR, and DBT.";
const faq = [
  {
    question: "Which therapies are recommended for PTSD?",
    answer:
      "Major guidelines recommend trauma-focused treatments including cognitive processing therapy, prolonged exposure, and EMDR. Individual assessment guides treatment selection.",
  },
  {
    question: "Is the same therapy appropriate for every anxiety disorder?",
    answer:
      "No. Disorder-specific CBT, exposure-based approaches, and exposure and response prevention for OCD are examples of treatments selected according to clinical needs.",
  },
  {
    question: "Are all trauma-informed therapies equally supported?",
    answer:
      "No. Evidence varies by condition and protocol. Trauma-informed care is not itself a specific evidence-based PTSD treatment.",
  },
  {
    question: "Can this directory recommend a treatment for me?",
    answer:
      "No. It provides educational comparisons. A qualified clinician can assess symptoms, safety, preferences, and treatment options.",
  },
];
export const Route = createFileRoute("/therapy/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
    ],
    scripts: [
      {
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        name: title,
        description,
        url: base + "/therapy",
        mainEntity: {
          "@type": "ItemList",
          itemListElement: therapyGuideArticles.map((article, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: article.title,
            url: base + "/articles/" + article.slug,
          })),
        },
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faq.map((f) => ({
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
          { "@type": "ListItem", position: 2, name: "Therapy", item: base + "/therapy" },
        ],
      },
    ].map((schema) => ({ type: "application/ld+json", children: JSON.stringify(schema) })),
  }),
  component: TherapyDirectory,
});

function TherapyDirectory() {
  return (
    <main className="relative min-h-screen">
      <StarField count={45} />
      <div className="relative mx-auto max-w-5xl px-5 py-16 sm:py-20">
        <a href="/articles" className="text-xs text-muted-foreground hover:text-primary">
          ← The Dossier Library
        </a>
        <header className="mt-8">
          <SectionTitle as="h1" kicker="THE DOSSIER FILES">
            Therapy &amp; Treatment Approaches
          </SectionTitle>
          <p className="mt-4 max-w-3xl leading-7 text-muted-foreground">
            Explore how different psychotherapy approaches work, what sessions may involve, and
            where the evidence is strongest. Treatment depends on the condition, individual
            preferences, current safety, and professional assessment.
          </p>
          <p className="mt-3 text-sm text-muted-foreground">
            {topicLibraryCount(topic)} guides · Core overview + {entries.length} modality guides
          </p>
        </header>
        {illustration && (
          <div className="max-w-3xl">
            <ArticleFigure illustration={illustration} />
          </div>
        )}
        <section className="panel mt-8 p-6 sm:p-8">
          <h2 className="font-display text-xl text-gold">Trauma and complex PTSD</h2>
          <p className="mt-3 text-sm leading-7 text-muted-foreground">
            Cognitive processing therapy, prolonged exposure, and EMDR are established PTSD
            treatments. Complex PTSD may also require attention to emotion regulation, self-concept,
            relationships, and practical safety. Evidence specific to ICD-11 CPTSD is still
            developing. Parts-oriented, schema-focused, and somatic approaches have different levels
            of evidence and should not be treated as interchangeable with first-line PTSD protocols.
          </p>
          <a href="/trauma" className="mt-4 inline-block text-primary underline">
            Explore trauma guides →
          </a>
        </section>
        <section className="panel mt-6 p-6 sm:p-8">
          <h2 className="font-display text-xl text-gold">Anxiety and related disorders</h2>
          <p className="mt-3 text-sm leading-7 text-muted-foreground">
            Disorder-specific CBT and exposure-based treatments are supported for many anxiety
            disorders. Exposure and response prevention is an established treatment for OCD, which
            is classified separately from anxiety disorders. Other approaches may address associated
            distress, relationship difficulties, or treatment preferences; evidence varies by
            diagnosis.
          </p>
          <a href="/anxiety-disorders" className="mt-4 inline-block text-primary underline">
            Explore anxiety guides →
          </a>
        </section>
        <TherapyFocusWidget />
        <section className="mt-10">
          <p className="text-xs tracking-cosmic text-primary/80">TREATMENT LIBRARY</p>
          {groups.map((group) => (
            <section key={group.title} className="mt-8">
              <h2 className="font-display text-2xl text-gold">{group.title}</h2>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                {entries
                  .filter((entry) => group.slugs.includes(entry.article.slug))
                  .map((entry) => (
                    <CaseCard key={entry.article.slug} {...entry} />
                  ))}
              </div>
            </section>
          ))}
          {ungrouped.length > 0 && (
            <section className="mt-8">
              <h2 className="font-display text-2xl text-gold">Additional approaches</h2>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                {ungrouped.map((entry) => (
                  <CaseCard key={entry.article.slug} {...entry} />
                ))}
              </div>
            </section>
          )}
        </section>
        <section className="panel mt-8 p-6 sm:p-8">
          <h2 className="font-display text-xl text-gold">Frequently asked questions</h2>
          {faq.map((f) => (
            <div key={f.question} className="mt-5">
              <h3 className="font-display text-lg text-foreground">{f.question}</h3>
              <p className="mt-2 text-sm leading-7 text-muted-foreground">{f.answer}</p>
            </div>
          ))}
        </section>
        <section className="panel mt-8 p-6 sm:p-8">
          <h2 className="font-display text-xl text-gold">Clinical guidance and support</h2>
          <p className="mt-3 text-sm leading-7 text-muted-foreground">
            This directory is educational and does not prescribe treatment. Consult a qualified
            clinician. In the US, call or text{" "}
            <a href="https://988lifeline.org/" className="text-primary underline">
              988
            </a>{" "}
            for crisis support or text HOME to 741741 through{" "}
            <a href="https://www.crisistextline.org/" className="text-primary underline">
              Crisis Text Line
            </a>
            . Call 911 for immediate danger or a medical emergency.
          </p>
          <ul className="mt-4 space-y-2 text-sm">
            <li>
              <a
                href="https://www.healthquality.va.gov/guidelines/mh/ptsd/"
                className="text-primary underline"
              >
                VA/DoD PTSD and acute stress disorder guideline
              </a>
            </li>
            <li>
              <a href="https://www.nice.org.uk/guidance/ng116" className="text-primary underline">
                NICE PTSD guideline
              </a>
            </li>
            <li>
              <a href="https://www.nice.org.uk/guidance/cg113" className="text-primary underline">
                NICE generalized anxiety and panic disorder guideline
              </a>
            </li>
          </ul>
        </section>
        <MoodRelated group="therapy" />
      </div>
    </main>
  );
}
