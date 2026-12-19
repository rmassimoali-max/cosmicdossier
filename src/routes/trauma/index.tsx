import { MoodRelated } from "@/components/cosmic/MoodRelated";
import { ReadingRouter, type ReadingOption } from "@/components/cosmic/ReadingRouter";
import { createFileRoute } from "@tanstack/react-router";
import { StarField } from "@/components/cosmic/StarField";
import { SectionTitle } from "@/components/cosmic/ui";
import { TraumaArt } from "@/components/cosmic/TraumaArt";
import { traumaGroups, traumaTopics } from "@/lib/trauma";

const url = "https://www.cosmicdossier.com/trauma";
const readingOptions = [
  {
    label: "Lingering threat reactions, flashbacks, or hypervigilance after danger",
    guides: [
      {
        title: "Post-Traumatic Stress Disorder (PTSD)",
        href: "/trauma/post-traumatic-stress-disorder",
        summary:
          "Explores trauma-related symptoms lasting more than one month under DSM-5-TR criteria.",
      },
      {
        title: "Acute Stress Disorder (ASD)",
        href: "/trauma/acute-stress-disorder",
        summary:
          "Examines qualifying post-trauma symptoms lasting from three days to one month under DSM-5-TR criteria.",
      },
    ],
  },
  {
    label: "Long-term impacts of repeated or inescapable adversity on identity and relationships",
    guides: [
      {
        title: "Complex PTSD (CPTSD)",
        href: "/trauma/complex-ptsd",
        summary:
          "Explores the ICD-11 diagnosis combining PTSD symptoms with disturbances in self-organization.",
      },
      {
        title: "Attachment & Developmental Trauma",
        href: "/trauma/attachment-trauma",
        summary:
          "Examines developmental and relational frameworks that are not standalone diagnoses.",
      },
    ],
  },
  {
    label: "Heavy distress or overwhelm following a major life change or upheaval",
    guides: [
      {
        title: "Adjustment Disorders",
        href: "/trauma/adjustment-disorders",
        summary:
          "Explores clinically significant responses to identifiable stressors, including non-traumatic life changes.",
      },
      {
        title: "Post-Traumatic Stress Disorder (PTSD)",
        href: "/trauma/post-traumatic-stress-disorder",
        summary: "Examines a distinct symptom pattern following qualifying traumatic exposure.",
      },
    ],
  },
  {
    label: "Feeling detached from your body, surroundings, identity or memory",
    guides: [
      {
        title: "Dissociation, Depersonalization & Derealization",
        href: "/trauma/dissociation-and-dissociative-responses",
        summary:
          "Explores disruptions in the experience of self, surroundings, or continuity of awareness.",
      },
      {
        title: "Depersonalization / Derealization Disorder (DPDR)",
        href: "/trauma/depersonalization-derealization-disorder",
        summary: "Explores persistent unreality and detachment with intact reality testing.",
      },
      {
        title: "Dissociative Identity Disorder (DID)",
        href: "/trauma/dissociative-identity-disorder",
        summary: "Explores clinically significant disruption of identity, agency and memory.",
      },
    ],
  },
  {
    label: "Automatic survival reactions such as freezing or appeasing",
    guides: [
      {
        title: "Fight, Flight, Freeze & Fawn Responses",
        href: "/trauma/nervous-system-and-trauma-responses",
        summary: "Examines broad defensive response patterns rather than diagnostic categories.",
      },
      {
        title: "Dissociation, Depersonalization & Derealization",
        href: "/trauma/dissociation-and-dissociative-responses",
        summary: "Explores disruptions in awareness that can accompany overwhelming experiences.",
      },
    ],
  },
  {
    label: "Relational harm, gaslighting, or invalidation from someone you depended on",
    guides: [
      {
        title: "Betrayal Trauma & Chronic Invalidation",
        href: "/trauma/betrayal-and-relational-trauma",
        summary:
          "Explores relational harm and the effects of violated trust or persistent invalidation.",
      },
      {
        title: "Attachment & Developmental Trauma",
        href: "/trauma/attachment-trauma",
        summary:
          "Examines how early caregiving adversity may shape relational expectations and regulation.",
      },
    ],
  },
] satisfies readonly ReadingOption[];

const title = "Trauma, Stressor-Related & Dissociative Disorders | Cosmic Dossier";
const description =
  "Explore PTSD, complex PTSD, acute stress, adjustment disorders, DID, DPDR and relational trauma through clinically grounded educational guides.";

export const Route = createFileRoute("/trauma/")({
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
            itemListElement: traumaTopics.map((topic, index) => ({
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
            { "@type": "ListItem", position: 2, name: "Trauma", item: url },
          ],
        }),
      },
    ],
  }),
  component: TraumaLanding,
});

function TraumaLanding() {
  return (
    <main className="relative min-h-screen">
      <StarField count={45} />
      <div className="relative mx-auto max-w-5xl px-5 py-16 sm:py-20">
        <a href="/" className="text-xs text-muted-foreground hover:text-primary">
          ← Cosmic Dossier
        </a>
        <header className="mt-10 max-w-3xl">
          <SectionTitle as="h1" kicker="The Dossier Files">
            Understanding Trauma, Stressor-Related &amp; Dissociative Patterns
          </SectionTitle>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
            Trauma is not understood solely through what happened. Overwhelming experiences can
            exceed a person's available resources for coping and integration, affecting threat
            perception, memory, identity, and relationships. Responses vary widely, and distress
            after adversity does not inevitably become a disorder.
          </p>
          <p className="mt-3 text-sm text-muted-foreground">
            {traumaTopics.length + 1} guides · Core overview + {traumaTopics.length} spoke guides
          </p>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            The broad psychological concept of trauma is distinct from the specific exposure
            requirements for PTSD and acute stress disorder. Other stressful experiences can cause
            substantial suffering without meeting those requirements.
          </p>
        </header>
        <section className="panel mt-8 p-6 sm:p-8">
          <h2 className="font-display text-2xl text-gold">What shapes trauma responses?</h2>
          {[
            [
              "Neurobiology",
              "Threat detection involves distributed brain networks, including the amygdala and prefrontal cortex. The hypothalamic-pituitary-adrenal (HPA) axis helps regulate stress hormones. Research finds variable changes in these systems after adversity; no single brain pattern establishes a diagnosis.",
            ],
            [
              "Developmental timing",
              "Experiences during childhood can influence developing capacities for emotion regulation, learning, and trust. Outcomes depend on many factors, and development remains responsive to later experiences and support.",
            ],
            [
              "Relational safety",
              "Reliable caregiving, social support, and practical safety can buffer stress. Ongoing danger, isolation, or dependence on someone causing harm may complicate recovery.",
            ],
            [
              "Protective adaptations",
              "Avoidance, vigilance, emotional numbing, and appeasement can serve protective functions in threatening contexts. When they persist in safer settings, they may restrict flexibility and connection. These patterns are not character flaws or diagnostic criteria by themselves.",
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
            Recovery is possible. Evidence-based PTSD treatments include cognitive processing
            therapy, prolonged exposure, and EMDR. Treatment selection depends on the condition,
            current safety, individual preferences, and clinical assessment.
          </p>
          <a href="/therapy" className="mt-4 inline-block text-primary underline">
            Explore therapy guides →
          </a>
        </section>
        <ReadingRouter
          id="trauma-reading-router"
          title="Explore Trauma &amp; Stress Guides by Focus"
          prompt="What area are you looking to understand?"
          options={readingOptions}
        />
        {traumaGroups.map((group) => (
          <section key={group.id} className="mt-12">
            <div className="flex items-center gap-3 text-xs text-primary/80">
              <h2 className="tracking-cosmic">{group.label}</h2>
              <span className="h-px flex-1 bg-primary/20" />
            </div>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              {group.description}
            </p>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {traumaTopics
                .filter((topic) => topic.group === group.id)
                .map((topic) => (
                  <a
                    key={topic.slug}
                    href={"/trauma/" + topic.slug}
                    className="panel flex items-center gap-4 p-4 hover:border-primary/40"
                  >
                    <TraumaArt slug={topic.slug} className="h-16 w-16 shrink-0 rounded-lg" />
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
            Trauma symptoms can overlap with anxiety, attachment insecurity, and personality
            disorders. Overlap does not establish a shared diagnosis or cause.
          </p>
          <div className="mt-4 flex flex-wrap gap-4 text-sm text-primary">
            <a className="underline" href="/anxiety-disorders">
              Anxiety Disorders →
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
              <a className="text-primary underline" href="https://www.nice.org.uk/guidance/ng116">
                NICE: Post-traumatic stress disorder
              </a>
            </li>
            <li>
              <a
                className="text-primary underline"
                href="https://www.healthquality.va.gov/guidelines/mh/ptsd/"
              >
                VA/DoD: PTSD and Acute Stress Disorder guideline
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
        <MoodRelated group="trauma" />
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
            <a href="/psychotic-disorders/psychosis-vs-dissociation" className="underline">
              Psychosis vs. dissociation →
            </a>
          </div>
        </section>
      </div>
    </main>
  );
}
