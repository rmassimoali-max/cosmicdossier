import { createFileRoute } from "@tanstack/react-router";
import { ReadingRouter, type ReadingOption } from "@/components/cosmic/ReadingRouter";
import { StarField } from "@/components/cosmic/StarField";
import { SectionTitle } from "@/components/cosmic/ui";
import { moodTopics, moodGuides, type MoodSlug } from "@/lib/mood-disorders";

const url = "https://www.cosmicdossier.com/mood-disorders";
const title = "Mood & Affective Disorders: Guides | Cosmic Dossier";
const description =
  "Explore depressive and bipolar disorders, mood episodes, seasonal patterns and emotional regulation through educational clinical guides.";

function readingGuide(slug: MoodSlug) {
  const topic = moodTopics.find((entry) => entry.slug === slug)!;
  return {
    title: topic.name,
    href: "/mood-disorders/" + slug,
    summary: topic.summary,
    upcoming: !moodGuides[slug],
  };
}

const readingOptions = [
  {
    label: "Persistent low mood or loss of pleasure",
    guides: [
      readingGuide("major-depressive-disorder"),
      readingGuide("anhedonia-and-emotional-blunting"),
      readingGuide("unipolar-vs-bipolar-depression"),
    ],
  },
  {
    label: "Chronic low-grade depression",
    guides: [
      readingGuide("persistent-depressive-disorder"),
      readingGuide("major-depressive-disorder"),
    ],
  },
  {
    label: "Highs and lows or episodes of elevated energy",
    guides: [
      readingGuide("bipolar-i-disorder"),
      readingGuide("bipolar-ii-disorder"),
      readingGuide("hypomania-vs-mania"),
    ],
  },
  {
    label: "Cyclical premenstrual or seasonal shifts",
    guides: [
      readingGuide("premenstrual-dysphoric-disorder"),
      readingGuide("seasonal-affective-disorder"),
    ],
  },
  {
    label: "Emotional reactivity versus mood episodes",
    guides: [
      readingGuide("emotional-dysregulation-vs-mood-episodes"),
      readingGuide("cyclothymic-disorder"),
      readingGuide("mixed-features"),
    ],
  },
] satisfies readonly ReadingOption[];

export const Route = createFileRoute("/mood-disorders/")({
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
            itemListElement: moodTopics
              .filter((topic) => moodGuides[topic.slug])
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
            { "@type": "ListItem", position: 2, name: "Mood Disorders", item: url },
          ],
        }),
      },
    ],
  }),
  component: MoodLanding,
});

function MoodLanding() {
  return (
    <main className="relative min-h-screen">
      <StarField count={45} />
      <div className="relative mx-auto max-w-5xl px-5 py-16 sm:py-20">
        <a href="/" className="text-xs text-muted-foreground hover:text-primary">
          ← Cosmic Dossier
        </a>
        <header className="mt-10 max-w-3xl">
          <SectionTitle as="h1" kicker="The Dossier Files">
            Mood &amp; Affective Disorders
          </SectionTitle>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
            Low mood, grief, elevated energy and irritability are part of human experience. Clinical
            depressive and bipolar disorders involve particular patterns of symptoms, duration,
            severity and functional impact. An intense emotion alone does not establish a diagnosis,
            and grief and depression can coexist.
          </p>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            Assessment considers changes from a person's usual functioning, sleep, energy, activity,
            context and the longitudinal course of symptoms. A history of mania or hypomania can
            change how depressive symptoms are understood.
          </p>
        </header>
        <section className="panel mt-8 p-6 sm:p-8">
          <h2 className="font-display text-2xl text-gold">Understanding mood patterns</h2>
          {[
            [
              "Course over time",
              "Clinicians distinguish sustained episodes from chronic symptoms, brief emotional reactions and recurring seasonal or menstrual patterns.",
            ],
            [
              "Medical and medication rule-outs",
              "Thyroid conditions, sleep disorders, substances, withdrawal and medication effects can contribute to mood changes. New or unexplained symptoms warrant medical assessment.",
            ],
            [
              "Diagnostic boundaries",
              "Seasonal patterns and mixed features are specifiers in DSM-5-TR, not separate diagnoses. Anhedonia and emotional dysregulation can occur across multiple conditions.",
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
            Care may include psychotherapy, medication and other interventions depending on
            diagnosis, severity and individual needs. Treatment approaches for bipolar and
            depressive disorders differ; medication decisions require a qualified clinician.
          </p>
          <a href="/therapy" className="mt-4 inline-block text-primary underline">
            Explore therapy guides →
          </a>
        </section>
        <ReadingRouter
          id="mood-disorders-reading-router"
          title="Explore Mood Guides by Pattern"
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
              {moodTopics
                .filter((topic) => topic.group === group.id)
                .map((topic) => {
                  const ready = Boolean(moodGuides[topic.slug]);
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
                      href={"/mood-disorders/" + topic.slug}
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
            <a href="/anxiety-disorders" className="underline">
              Anxiety Disorders →
            </a>
            <a href="/trauma" className="underline">
              Trauma →
            </a>
            <a href="/neurodevelopmental" className="underline">
              Neurodevelopmental →
            </a>
            <a href="/therapy" className="underline">
              Therapy &amp; Treatment Approaches →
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
              ["NIMH: Depression", "https://www.nimh.nih.gov/health/topics/depression"],
              ["NIMH: Bipolar Disorder", "https://www.nimh.nih.gov/health/topics/bipolar-disorder"],
              ["NICE NG222: Depression in adults", "https://www.nice.org.uk/guidance/ng222"],
              ["NICE CG185: Bipolar disorder", "https://www.nice.org.uk/guidance/cg185"],
              [
                "VA/DoD: Major Depressive Disorder",
                "https://www.healthquality.va.gov/guidelines/MH/mdd/",
              ],
              ["VA/DoD: Bipolar Disorder", "https://www.healthquality.va.gov/guidelines/MH/bd/"],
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
            Seek professional support for persistent distress or changes in functioning. Rapidly
            escalating energy, markedly reduced need for sleep, psychotic symptoms or suicidal
            thoughts warrant prompt assessment. In the US, call or text{" "}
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
        <section className="panel mt-8 p-6 sm:p-8">
          <h2 className="font-display text-xl text-gold">Related psychotic spectrum guides</h2>
          <p className="mt-3 text-sm leading-7 text-muted-foreground">
            Overlapping experiences require assessment in context; these educational guides do not
            establish a diagnosis.
          </p>
          <div className="mt-4 flex flex-wrap gap-4 text-sm text-primary">
            <a href="/psychotic-disorders" className="underline">
              Psychotic disorders library →
            </a>
            <a href="/psychotic-disorders/understanding-psychosis" className="underline">
              Psychosis and mood episodes →
            </a>
          </div>
        </section>
      </div>
    </main>
  );
}
