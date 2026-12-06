import { createFileRoute } from "@tanstack/react-router";
import { ReadingRouter, type ReadingOption } from "@/components/cosmic/ReadingRouter";
import { StarField } from "@/components/cosmic/StarField";
import { SectionTitle } from "@/components/cosmic/ui";
import { psychoticTopics, psychoticGuides, type PsychoticSlug } from "@/lib/psychotic-disorders";

const url = "https://www.cosmicdossier.com/psychotic-disorders";
const title = "Schizophrenia Spectrum & Psychotic Disorders | Cosmic Dossier";
const description =
  "Explore psychosis, schizophrenia spectrum disorders, symptom domains, clinical assessment and early intervention.";

function readingGuide(slug: PsychoticSlug) {
  const topic = psychoticTopics.find((entry) => entry.slug === slug)!;
  return {
    title: topic.name,
    href: "/psychotic-disorders/" + slug,
    summary: topic.summary,
    upcoming: !psychoticGuides[slug],
  };
}

const readingOptions = [
  {
    label: "Understanding what psychosis means and core symptom domains",
    guides: [
      readingGuide("understanding-psychosis"),
      readingGuide("positive-negative-cognitive-symptoms"),
    ],
  },
  {
    label: "Hallucinations, fixed beliefs, or duration differences across diagnoses",
    guides: [
      readingGuide("hallucinations-and-delusions"),
      readingGuide("schizophrenia"),
      readingGuide("brief-psychotic-disorder"),
    ],
  },
  {
    label: "Psychotic symptoms alongside major mood episodes (depression or mania)",
    guides: [readingGuide("schizoaffective-disorder"), readingGuide("understanding-psychosis")],
  },
  {
    label: "Early warning signs, subtle perceptual shifts, or eccentric personality traits",
    guides: [
      readingGuide("early-psychosis-and-warning-signs"),
      readingGuide("schizotypal-vs-schizophrenia"),
    ],
  },
  {
    label: "Changes triggered by substances, medications, medical illness, or dissociation",
    guides: [
      readingGuide("substance-medication-induced-psychotic-disorder"),
      readingGuide("psychosis-vs-dissociation"),
    ],
  },
] satisfies readonly ReadingOption[];

export const Route = createFileRoute("/psychotic-disorders/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: title,
          description,
          url,
          mainEntity: {
            "@type": "ItemList",
            itemListElement: psychoticTopics
              .filter((topic) => psychoticGuides[topic.slug])
              .map((topic, index) => ({
                "@type": "ListItem",
                position: index + 1,
                name: topic.name,
                url: url + "/" + topic.slug,
              })),
          },
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            {
              "@type": "ListItem",
              position: 1,
              name: "Home",
              item: "https://www.cosmicdossier.com/",
            },
            { "@type": "ListItem", position: 2, name: "Psychotic Disorders", item: url },
          ],
        }),
      },
    ],
  }),
  component: PsychoticLanding,
});

function PsychoticLanding() {
  return (
    <main className="relative min-h-screen">
      <StarField count={45} />
      <div className="relative mx-auto max-w-5xl px-5 py-16 sm:py-20">
        <a href="/" className="text-xs text-muted-foreground hover:text-primary">
          ← Cosmic Dossier
        </a>
        <header className="mt-10 max-w-3xl">
          <SectionTitle as="h1" kicker="The Dossier Files">
            Schizophrenia Spectrum &amp; Psychotic Disorders
          </SectionTitle>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
            Psychosis describes disruptions in reality testing, perception, belief formation and
            thought organization. Motivation and cognition may also change in schizophrenia spectrum
            disorders. Psychosis is not a split personality and does not inherently make a person
            dangerous.
          </p>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            Clinical assessment considers the longitudinal course, functional changes, mood
            episodes, cultural context and medical or substance-related causes. Early assessment and
            individualized support can help recovery.
          </p>
        </header>
        <section className="panel mt-8 p-6 sm:p-8">
          <h2 className="font-display text-2xl text-gold">
            Understanding psychotic spectrum patterns
          </h2>
          {[
            [
              "Course over time",
              "Clinicians examine onset, duration, recurrence, functioning and the timing of mood episodes.",
            ],
            [
              "Medical and medication rule-outs",
              "Medical and neurological illness, substances, withdrawal and medications can contribute to psychosis. New symptoms warrant prompt medical assessment.",
            ],
            [
              "Diagnostic boundaries",
              "Psychosis can occur across several conditions. No single experience establishes schizophrenia, and early warning signs are not diagnostic.",
            ],
          ].map(([heading, body]) => (
            <div key={heading} className="mt-5">
              <h3 className="font-display text-lg text-foreground">{heading}</h3>
              <p className="mt-2 text-sm leading-7 text-muted-foreground">{body}</p>
            </div>
          ))}
          <p className="mt-5 text-xs leading-relaxed text-muted-foreground">
            This library is educational, not a diagnostic tool or substitute for professional
            assessment or treatment.
          </p>
        </section>
        <section className="panel mt-8 p-6 sm:p-8">
          <h2 className="font-display text-xl text-gold">Therapy &amp; Treatment Approaches</h2>
          <p className="mt-3 text-sm leading-7 text-muted-foreground">
            Care may include coordinated specialty care, medication, psychological interventions,
            family support and rehabilitation. Treatment is individualized with a qualified
            clinician.
          </p>
          <a href="/therapy" className="mt-4 inline-block text-primary underline">
            Explore therapy guides →
          </a>
        </section>
        <ReadingRouter
          id="psychotic-disorders-reading-router"
          title="Explore Psychotic Spectrum Guides by Pattern"
          prompt="Which pattern are you interested in reading about?"
          options={readingOptions}
        />
        {(
          [
            { id: "clinical", label: "Core Diagnostic Guides" },
            { id: "supporting", label: "Supporting Educational Guides" },
          ] as const
        ).map((group) => (
          <section key={group.id} className="mt-12">
            <div className="flex items-center gap-3 text-xs text-primary/80">
              <h2 className="tracking-cosmic">{group.label}</h2>
              <span className="h-px flex-1 bg-primary/20" />
            </div>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {psychoticTopics
                .filter((topic) => topic.group === group.id)
                .map((topic) => {
                  const ready = Boolean(psychoticGuides[topic.slug]);
                  const body = (
                    <>
                      <h3 className="font-display text-lg text-foreground">{topic.name}</h3>
                      <p className="mt-1 text-xs text-primary/80">{topic.classification}</p>
                      <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                        {topic.summary}
                      </p>
                      <p className="mt-2 text-xs text-muted-foreground">
                        {ready ? "Read guide →" : "Guide in development"}
                      </p>
                    </>
                  );
                  return ready ? (
                    <a
                      key={topic.slug}
                      href={"/psychotic-disorders/" + topic.slug}
                      className="panel block p-4 hover:border-primary/40"
                    >
                      {body}
                    </a>
                  ) : (
                    <div key={topic.slug} className="panel p-4">
                      {body}
                    </div>
                  );
                })}
            </div>
          </section>
        ))}
        <section className="panel mt-8 p-6 sm:p-8">
          <h2 className="font-display text-xl text-gold">Explore related frameworks</h2>
          <div className="mt-4 flex flex-wrap gap-4 text-sm text-primary">
            <a href="/mood-disorders" className="underline">
              Mood Disorders →
            </a>
            <a href="/anxiety-disorders" className="underline">
              Anxiety Disorders →
            </a>
            <a href="/trauma" className="underline">
              Trauma →
            </a>
            <a href="/neurodevelopmental" className="underline">
              Neurodevelopmental →
            </a>
            <a href="/personality-disorders" className="underline">
              Personality Disorders →
            </a>
          </div>
        </section>
        <section className="panel mt-8 p-6 sm:p-8">
          <h2 className="font-display text-xl text-gold">Clinical references</h2>
          <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
            <li>American Psychiatric Association. DSM-5-TR (2022).</li>
            {[
              ["WHO: ICD-11", "https://icd.who.int/"],
              ["NIMH: Schizophrenia", "https://www.nimh.nih.gov/health/topics/schizophrenia"],
              [
                "NIMH: RAISE Early Psychosis",
                "https://www.nimh.nih.gov/health/topics/schizophrenia/raise",
              ],
              [
                "NICE CG178: Psychosis and schizophrenia in adults",
                "https://www.nice.org.uk/guidance/cg178",
              ],
              [
                "APA Practice Guideline for Schizophrenia",
                "https://doi.org/10.1176/appi.books.9780890424841",
              ],
            ].map(([label, href]) => (
              <li key={href}>
                <a href={href} className="text-primary underline">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </section>
        <section className="panel mt-8 p-6 sm:p-8">
          <h2 className="font-display text-xl text-gold">When to seek support</h2>
          <p className="mt-3 text-sm leading-7 text-muted-foreground">
            Seek professional support for persistent distress or changes in functioning. New or
            worsening psychotic symptoms warrant prompt assessment. In the US, call or text{" "}
            <a href="https://988lifeline.org/" className="text-primary underline">
              988
            </a>{" "}
            for crisis support, or text HOME to 741741 through{" "}
            <a href="https://www.crisistextline.org/" className="text-primary underline">
              Crisis Text Line
            </a>
            . Call 911 for immediate danger or a medical emergency.
          </p>
        </section>
      </div>
    </main>
  );
}
