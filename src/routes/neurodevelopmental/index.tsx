import { MoodRelated } from "@/components/cosmic/MoodRelated";
import { ReadingRouter, type ReadingOption } from "@/components/cosmic/ReadingRouter";
import { createFileRoute } from "@tanstack/react-router";
import { StarField } from "@/components/cosmic/StarField";
import { SectionTitle } from "@/components/cosmic/ui";
import { NeurodevelopmentalArt } from "@/components/cosmic/NeurodevelopmentalArt";
import { neurodevelopmentalGroups, neurodevelopmentalTopics } from "@/lib/neurodevelopmental";

const url = "https://www.cosmicdossier.com/neurodevelopmental";
const readingOptions = [
  {
    label: "Attention regulation, task initiation, restlessness, and executive functioning",
    guides: [
      {
        title: "Attention-Deficit/Hyperactivity Disorder (ADHD)",
        href: "/neurodevelopmental/adhd",
        summary:
          "Explores developmental patterns of inattention and hyperactivity or impulsivity and clinical impairment criteria.",
      },
      {
        title: "Sensory Processing & Executive Functioning",
        href: "/neurodevelopmental/sensory-processing-and-executive-functioning",
        summary:
          "Examines cross-cutting sensory and executive processes that are not specific to one diagnosis.",
      },
    ],
  },
  {
    label: "Social communication styles, routines, sensory sensitivity, and autistic traits",
    guides: [
      {
        title: "Autism Spectrum Disorder (ASD)",
        href: "/neurodevelopmental/autism-spectrum-disorder",
        summary:
          "Explores developmental social communication differences and restricted or repetitive patterns.",
      },
      {
        title: "Masking, Camouflaging & Neurodivergent Burnout",
        href: "/neurodevelopmental/masking-and-neurodivergent-burnout",
        summary:
          "Examines adaptation to social expectations and associated exhaustion as non-diagnostic concepts.",
      },
    ],
  },
  {
    label: "Overlapping autism and ADHD traits (needing routine while craving novelty)",
    guides: [
      {
        title: "AuDHD: Co-Occurring Autism & ADHD",
        href: "/neurodevelopmental/audhd-co-occurring-autism-and-adhd",
        summary:
          "Explores co-occurrence of two diagnoses rather than a separate diagnostic category.",
      },
      {
        title: "Attention-Deficit/Hyperactivity Disorder (ADHD)",
        href: "/neurodevelopmental/adhd",
        summary: "Examines ADHD-specific developmental criteria and functional impacts.",
      },
      {
        title: "Autism Spectrum Disorder (ASD)",
        href: "/neurodevelopmental/autism-spectrum-disorder",
        summary: "Examines autism-specific developmental criteria and support needs.",
      },
    ],
  },
  {
    label: "Motor or vocal tics, speech fluency, or physical coordination differences",
    guides: [
      {
        title: "Tic Disorders & Tourette Syndrome",
        href: "/neurodevelopmental/tic-disorders-and-tourette-syndrome",
        summary: "Explores motor and vocal tics and distinctions among tic disorders.",
      },
      {
        title: "Communication & Developmental Coordination Disorders",
        href: "/neurodevelopmental/communication-and-motor-disorders",
        summary:
          "Examines developmental communication and coordination differences distinct from tic phenomena.",
      },
    ],
  },
  {
    label: "Reading, writing, or math processing differences in school or adulthood",
    guides: [
      {
        title: "Specific Learning Disorders",
        href: "/neurodevelopmental/specific-learning-disorders",
        summary:
          "Explores persistent difficulties acquiring academic skills and associated diagnostic criteria.",
      },
      {
        title: "Sensory Processing & Executive Functioning",
        href: "/neurodevelopmental/sensory-processing-and-executive-functioning",
        summary:
          "Examines broader processes affecting learning and daily tasks without establishing a learning disorder.",
      },
    ],
  },
] satisfies readonly ReadingOption[];

const title = "Neurodevelopmental Conditions & Traits | Cosmic Dossier";
const description =
  "Explore ADHD, autism, learning, communication, motor and tic disorders, alongside sensory differences and neurodivergent experiences.";

export const Route = createFileRoute("/neurodevelopmental/")({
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
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: title,
          description,
          url,
          mainEntity: {
            "@type": "ItemList",
            itemListElement: neurodevelopmentalTopics.map((topic, index) => ({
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
            { "@type": "ListItem", position: 2, name: "Neurodevelopmental", item: url },
          ],
        }),
      },
    ],
  }),
  component: NeurodevelopmentalLanding,
});

function NeurodevelopmentalLanding() {
  return (
    <main className="relative min-h-screen">
      <StarField count={45} />
      <div className="relative mx-auto max-w-5xl px-5 py-16 sm:py-20">
        <a href="/" className="text-xs text-muted-foreground hover:text-primary">
          ← Cosmic Dossier
        </a>
        <header className="mt-10 max-w-3xl">
          <SectionTitle as="h1" kicker="The Dossier Files">
            Neurodevelopmental Conditions &amp; Traits
          </SectionTitle>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
            Neurodevelopmental conditions involve differences in development that can affect
            attention, communication, learning, movement and daily functioning. Strengths,
            challenges and support needs vary widely between individuals.
          </p>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            Neurodiversity recognizes variation in human development. Clinical diagnosis considers
            developmental history, specific criteria and functional impact, not whether someone
            relates to a list of traits.
          </p>
        </header>
        <section className="panel mt-8 p-6 sm:p-8">
          <h2 className="font-display text-2xl text-gold">
            Understanding developmental differences
          </h2>
          {[
            [
              "Developmental history",
              "Patterns begin during development, although recognition may occur much later. Assessment considers childhood history and current functioning.",
            ],
            [
              "Individual variation",
              "People with the same diagnosis may have different strengths, communication preferences and support needs.",
            ],
            [
              "Environment and accommodations",
              "Accessible environments, predictable expectations and individualized accommodations can reduce barriers without requiring people to conceal their differences.",
            ],
            [
              "Clinical overlap",
              "Anxiety, trauma, sleep difficulties and other conditions can overlap with developmental traits. A comprehensive assessment considers multiple explanations.",
            ],
          ].map(([heading, body]) => (
            <div key={heading} className="mt-5">
              <h3 className="font-display text-lg text-foreground">{heading}</h3>
              <p className="mt-2 text-sm leading-7 text-muted-foreground">{body}</p>
            </div>
          ))}
          <p className="mt-5 text-xs leading-relaxed text-muted-foreground">
            This library is educational, not a diagnostic tool or substitute for professional care.
            The first-person examples are illustrative, not universal experiences or diagnostic
            criteria.
          </p>
        </section>
        <section className="panel mt-8 p-6 sm:p-8">
          <h2 className="font-display text-xl text-gold">Therapy &amp; Treatment Approaches</h2>
          <p className="mt-3 text-sm leading-7 text-muted-foreground">
            Support may include accommodations, skills-based interventions, communication support
            and medication when clinically indicated. Goals should reflect individual needs and
            preferences.
          </p>
          <a href="/therapy" className="mt-4 inline-block text-primary underline">
            Explore therapy guides →
          </a>
        </section>
        <ReadingRouter
          id="neurodevelopmental-reading-router"
          title="Explore Neurodevelopmental Guides by Focus"
          prompt="Which developmental pattern or experience do you want to explore?"
          options={readingOptions}
        />
        {neurodevelopmentalGroups.map((group) => (
          <section key={group.id} className="mt-12">
            <div className="flex items-center gap-3 text-xs text-primary/80">
              <h2 className="tracking-cosmic">{group.label}</h2>
              <span className="h-px flex-1 bg-primary/20" />
            </div>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              {group.description}
            </p>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {neurodevelopmentalTopics
                .filter((topic) => topic.group === group.id)
                .map((topic) => (
                  <a
                    key={topic.slug}
                    href={"/neurodevelopmental/" + topic.slug}
                    className="panel flex items-center gap-4 p-4 hover:border-primary/40"
                  >
                    <NeurodevelopmentalArt
                      slug={topic.slug}
                      className="h-16 w-16 shrink-0 rounded-lg"
                    />
                    <div>
                      <h3 className="font-display text-lg text-foreground">{topic.name}</h3>
                      <p className="mt-1 text-xs text-primary/80">{topic.classification}</p>
                      <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                        “{topic.tagline}”
                      </p>
                      <p className="mt-2 text-xs text-primary">Read guide →</p>
                    </div>
                  </a>
                ))}
            </div>
          </section>
        ))}
        <section className="panel mt-8 p-6 sm:p-8">
          <h2 className="font-display text-xl text-gold">Explore related frameworks</h2>
          <p className="mt-3 text-sm leading-7 text-muted-foreground">
            Developmental differences can overlap with anxiety, trauma responses and
            personality-related patterns. Similar experiences do not establish a shared diagnosis or
            cause.
          </p>
          <div className="mt-4 flex flex-wrap gap-4 text-sm text-primary">
            <a className="underline" href="/anxiety-disorders">
              Anxiety Disorders →
            </a>
            <a className="underline" href="/trauma">
              Trauma →
            </a>
            <a className="underline" href="/personality-disorders">
              Personality Disorders →
            </a>
            <a className="underline" href="/attachment">
              Attachment Theory →
            </a>
            <a className="underline" href="/tests">
              Assessments (non-diagnostic) →
            </a>
          </div>
        </section>
        <section className="panel mt-8 p-6 sm:p-8">
          <h2 className="font-display text-xl text-gold">Clinical references</h2>
          <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
            <li>American Psychiatric Association. DSM-5-TR (2022).</li>
            <li>
              <a className="text-primary underline" href="https://icd.who.int/">
                WHO: ICD-11
              </a>
            </li>
            <li>
              <a className="text-primary underline" href="https://www.nice.org.uk/guidance/ng87">
                NICE: Attention deficit hyperactivity disorder
              </a>
            </li>
            <li>
              <a className="text-primary underline" href="https://www.nice.org.uk/guidance/cg142">
                NICE: Autism spectrum disorder in adults
              </a>
            </li>
          </ul>
        </section>
        <section className="panel mt-8 p-6 sm:p-8">
          <h2 className="font-display text-xl text-gold">When to seek support</h2>
          <p className="mt-3 text-sm leading-7 text-muted-foreground">
            If distress persists or interferes with daily life, consider a qualified mental health
            professional. In the US, call or text{" "}
            <a className="text-primary underline" href="https://988lifeline.org/">
              988
            </a>{" "}
            for crisis support, or text HOME to 741741 through{" "}
            <a className="text-primary underline" href="https://www.crisistextline.org/">
              Crisis Text Line
            </a>
            . Call 911 for immediate danger or a medical emergency.
          </p>
        </section>
        <MoodRelated group="neurodevelopmental" />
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
            <a href="/psychotic-disorders/early-psychosis-and-warning-signs" className="underline">
              Changes from developmental baseline →
            </a>
          </div>
        </section>
      </div>
    </main>
  );
}
