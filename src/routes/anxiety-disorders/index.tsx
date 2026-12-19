import { CaseCard } from "@/components/cosmic/ArticleTopics";
import { searchIndex } from "@/lib/articleTopics";
import { MoodRelated } from "@/components/cosmic/MoodRelated";
import { ReadingRouter, type ReadingOption } from "@/components/cosmic/ReadingRouter";
import { AnxietyArt } from "@/components/cosmic/AnxietyArt";
import { createFileRoute, Link } from "@tanstack/react-router";
import { StarField } from "@/components/cosmic/StarField";
import { SectionTitle } from "@/components/cosmic/ui";
import { anxietyDisorders, anxietyGroups, publishedAnxietySlugs } from "@/lib/anxiety-disorders";

const relatedSlugs = [
  "personality-traits-vs-personality-disorders",
  "what-actually-happens-during-an-attachment-trigger",
  "the-two-dimensions-of-attachment",
];
const related = searchIndex.filter(({ article }) => relatedSlugs.includes(article.slug));

const url = "https://www.cosmicdossier.com/anxiety-disorders";
const readingOptions = [
  {
    label: 'Constant "what-if" worry across work, health, or daily life',
    guides: [
      {
        title: "Generalized Anxiety Disorder (GAD)",
        href: "/anxiety-disorders/generalized-anxiety-disorder",
        summary: "Explores persistent worry across multiple everyday domains.",
      },
      {
        title: "Obsessive-Compulsive Disorder (OCD)",
        href: "/anxiety-disorders/obsessive-compulsive-disorder",
        summary: "Distinguishes intrusive obsessions and compulsions from generalized worry.",
      },
    ],
  },
  {
    label: "Sudden physical surges of fear, racing heart, or feeling trapped",
    guides: [
      {
        title: "Panic Disorder",
        href: "/anxiety-disorders/panic-disorder",
        summary: "Explores recurrent unexpected panic attacks and concerns about further attacks.",
      },
      {
        title: "Agoraphobia",
        href: "/anxiety-disorders/agoraphobia",
        summary: "Examines fear of situations where escape or help may be difficult.",
      },
    ],
  },
  {
    label: "Fear of judgment, scrutiny, or freezing up when expected to speak",
    guides: [
      {
        title: "Social Anxiety Disorder",
        href: "/anxiety-disorders/social-anxiety-disorder",
        summary: "Explores fear of negative evaluation in social situations.",
      },
      {
        title: "Selective Mutism",
        href: "/anxiety-disorders/selective-mutism",
        summary:
          "Examines persistent difficulty speaking in specific settings despite speaking in others.",
      },
    ],
  },
  {
    label: "Intense fear tied to a specific trigger or separation from a loved one",
    guides: [
      {
        title: "Specific Phobias",
        href: "/anxiety-disorders/specific-phobias",
        summary: "Explores fear associated with particular objects or situations.",
      },
      {
        title: "Separation Anxiety Disorder",
        href: "/anxiety-disorders/separation-anxiety-disorder",
        summary: "Examines excessive fear concerning separation from attachment figures.",
      },
    ],
  },
  {
    label: "Anxiety symptoms linked to medications, substances, physical illness, or past trauma",
    guides: [
      {
        title: "Substance/Medication-Induced Anxiety Disorder",
        href: "/anxiety-disorders/substance-medication-induced-anxiety",
        summary: "Examines anxiety attributable to substance or medication effects.",
      },
      {
        title: "Anxiety Disorder Due to Another Medical Condition",
        href: "/anxiety-disorders/anxiety-due-to-medical-condition",
        summary: "Explores anxiety attributable to physiological effects of a medical condition.",
      },
      {
        title: "Post-Traumatic Stress Disorder (PTSD)",
        href: "/trauma/post-traumatic-stress-disorder",
        summary:
          "Examines trauma-related symptoms following qualifying exposure rather than direct substance or medical effects.",
      },
    ],
  },
] satisfies readonly ReadingOption[];

const title = "Understanding Anxiety Disorders: Guide | Cosmic Dossier";
const description =
  "Understand anxiety disorders, their symptoms, clinical thresholds, and treatment options, including how OCD and PTSD differ from primary anxiety disorders.";

export const Route = createFileRoute("/anxiety-disorders/")({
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
            itemListElement: anxietyDisorders
              .filter((d) => publishedAnxietySlugs.includes(d.slug))
              .map((d, i) => ({
                "@type": "ListItem",
                position: i + 1,
                name: d.name,
                url:
                  d.slug === "post-traumatic-stress-disorder"
                    ? "https://www.cosmicdossier.com/trauma/post-traumatic-stress-disorder"
                    : url + "/" + d.slug,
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
            { "@type": "ListItem", position: 2, name: "Anxiety Disorders", item: url },
          ],
        }),
      },
    ],
  }),
  component: AnxietyLanding,
});

function AnxietyLanding() {
  return (
    <main className="relative min-h-screen">
      <StarField count={45} />
      <div className="relative mx-auto max-w-5xl px-5 py-16 sm:py-20">
        <Link to="/" className="text-xs text-muted-foreground hover:text-primary">
          ← Cosmic Dossier
        </Link>
        <div className="mt-10 max-w-3xl">
          <SectionTitle as="h1" kicker="The Dossier Files">
            Understanding Anxiety Disorders
          </SectionTitle>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
            Anxiety is part of a functioning threat-detection system. It helps us anticipate
            uncertainty, prepare for challenges, and respond to danger. An anxiety disorder is not
            simply a stronger version of everyday worry: it involves a clinically significant
            pattern of fear, anxiety, or related behavior that causes distress or interferes with
            daily life.
          </p>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            Under the DSM-5-TR framework, clinicians consider the nature of the feared situation,
            the persistence and context of symptoms, avoidance, developmental expectations, and
            alternative explanations. Duration requirements differ by diagnosis. A person can
            experience intense anxiety without meeting criteria for a disorder, and a person does
            not need a diagnosis to deserve support.
          </p>
        </div>
        <section className="panel mt-8 p-6 sm:p-8">
          <h2 className="font-display text-2xl text-gold">What factors into developing one</h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            Anxiety disorders emerge through interacting biological, psychological, and social
            influences. Inherited temperament and threat sensitivity can affect how readily a person
            responds to uncertainty. Learning and conditioning can associate otherwise safe
            situations with danger. Chronic stress, adversity, trauma, physical illness, and social
            circumstances may increase vulnerability, although none is necessary or sufficient to
            explain every case.
          </p>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            Cognitive and behavioral loops can help maintain anxiety. Anticipating catastrophe,
            monitoring bodily sensations, seeking repeated reassurance, or avoiding feared
            situations may bring short-term relief while limiting opportunities to learn that a
            feared outcome is unlikely or manageable. These processes vary across conditions and are
            not evidence of weakness or deliberate choice.
          </p>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            Anxiety can also reflect medication effects, withdrawal, or physical conditions. New or
            unexplained symptoms deserve appropriate medical assessment rather than an assumption
            that they are psychological.
          </p>
          <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
            This library is educational, not a diagnostic tool or substitute for individualized
            medical or mental health care. The illustrative first-person experiences below are not
            diagnostic criteria and do not describe everyone with a condition.
          </p>
        </section>
        <section className="panel mt-8 p-6 sm:p-8">
          <h2 className="font-display text-xl text-gold">Therapy &amp; Treatment Approaches</h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            Anxiety disorders are treatable. Depending on the diagnosis, evidence-based care may
            include cognitive behavioral therapy, exposure-based interventions, medication, or a
            combination. OCD and PTSD have specialized treatment approaches, while medically induced
            anxiety requires attention to its underlying cause.
          </p>
          <Link to="/therapy" className="mt-4 inline-block text-primary underline">
            Explore therapy guides →
          </Link>
        </section>
        <section className="panel mt-6 p-6 sm:p-8">
          <h2 className="font-display text-xl text-gold">Trauma and stressor-related disorders</h2>
          <p className="mt-3 text-sm leading-7 text-muted-foreground">
            PTSD was historically classified with anxiety disorders, but DSM-5 and DSM-5-TR place it
            in a separate trauma and stressor-related category. Explore the dedicated{" "}
            <a href="/trauma" className="text-primary underline">
              trauma library
            </a>{" "}
            and{" "}
            <a href="/trauma/complex-ptsd" className="text-primary underline">
              complex PTSD guide
            </a>{" "}
            for diagnostic distinctions and treatment context.
          </p>
        </section>
        <ReadingRouter
          id="anxiety-disorders-reading-router"
          title="Explore Anxiety Guides by Pattern"
          prompt="Which pattern are you interested in reading about?"
          options={readingOptions}
        />
        {anxietyGroups.map((group) => (
          <section key={group.id} className="mt-12">
            <div className="flex items-center gap-3 text-xs text-primary/80">
              <h2 className="tracking-cosmic">{group.label}</h2>
              <span className="h-px flex-1 bg-primary/20" />
            </div>
            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted-foreground">
              {group.description}
            </p>
            {group.id === "historical" && (
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                OCD now belongs to Obsessive-Compulsive and Related Disorders, and PTSD to Trauma-
                and Stressor-Related Disorders. Intrusive obsessions and compulsions, and
                trauma-linked re-experiencing, avoidance, and changes in mood or arousal,
                respectively, require distinct assessment and treatment. Anxiety can occur in both,
                and clinicians still consider overlap and co-occurring diagnoses.
              </p>
            )}
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {anxietyDisorders
                .filter((d) => d.group === group.id)
                .map((d) => {
                  const ready = publishedAnxietySlugs.includes(d.slug);
                  const body = (
                    <>
                      <AnxietyArt slug={d.slug} className="h-16 w-16 shrink-0 rounded-lg" />
                      <div>
                        <h3 className="font-display text-lg text-foreground group-hover:text-gold">
                          {d.name}
                        </h3>
                        <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                          “{d.tagline}”
                        </p>
                        {!ready && (
                          <p className="mt-2 text-xs text-muted-foreground">Guide in development</p>
                        )}
                      </div>
                    </>
                  );
                  return ready ? (
                    <a
                      key={d.slug}
                      href={
                        (d.slug === "post-traumatic-stress-disorder"
                          ? "/trauma/"
                          : "/anxiety-disorders/") + d.slug
                      }
                      className="panel group flex items-center gap-4 p-4 transition-transform duration-300 hover:-translate-y-1"
                    >
                      {body}
                    </a>
                  ) : (
                    <div key={d.slug} className="panel flex items-center gap-4 p-4">
                      {body}
                    </div>
                  );
                })}
            </div>
          </section>
        ))}
        <section className="mt-10">
          <h2 className="font-display text-2xl text-gold">Related Dossier Case Files</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {related.map((entry) => (
              <CaseCard key={entry.article.slug} {...entry} />
            ))}
          </div>
        </section>
        <p className="mt-6 text-xs leading-relaxed text-muted-foreground">
          This collection focuses on selected named diagnoses. DSM-5-TR also includes other
          specified and unspecified anxiety disorder categories.
        </p>
        <section className="panel mt-8 p-6 sm:p-8">
          <h2 className="font-display text-xl text-gold">Clinical references</h2>
          <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
            <li>
              American Psychiatric Association. Diagnostic and Statistical Manual of Mental
              Disorders, Fifth Edition, Text Revision (DSM-5-TR), 2022.
            </li>
            <li>
              <a
                className="text-primary underline"
                href="https://www.nimh.nih.gov/health/topics/anxiety-disorders"
              >
                National Institute of Mental Health: Anxiety Disorders
              </a>
            </li>
            <li>
              <a className="text-primary underline" href="https://www.nice.org.uk/guidance/cg113">
                NICE: Generalised anxiety disorder and panic disorder in adults
              </a>
            </li>
          </ul>
        </section>
        <section className="panel mt-8 p-6 sm:p-8">
          <h2 className="font-display text-xl text-gold">When to seek support</h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            If anxiety is interfering with your life, consider speaking with a qualified mental
            health professional or primary care clinician. In the US, call or text{" "}
            <a href="https://988lifeline.org/" className="text-primary underline">
              988
            </a>{" "}
            for crisis support, or text HOME to 741741 through{" "}
            <a href="https://www.crisistextline.org/" className="text-primary underline">
              Crisis Text Line
            </a>
            . Call 911 for immediate danger or a medical emergency. New severe chest pain, fainting,
            or difficulty breathing should not be assumed to be anxiety.
          </p>
        </section>
        <div className="panel mt-12 p-6 text-center sm:p-8">
          <p className="tracking-cosmic text-xs text-primary/80">THE DOSSIER CONNECTION</p>
          <h2 className="mt-2 font-display text-xl text-foreground">
            Explore healthy-range patterns in context.
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-sm text-muted-foreground">
            Cosmic Dossier explores personality and attachment patterns for reflection. Its
            assessments do not diagnose anxiety disorders or replace clinical care.
          </p>
          <Link
            to="/input"
            className="mt-5 inline-flex rounded-full px-7 py-3 font-display text-base text-primary-foreground"
            style={{ background: "var(--gradient-gold)" }}
          >
            Start My Report →
          </Link>
        </div>
        <MoodRelated group="anxiety" />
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
              Early psychosis and warning signs →
            </a>
          </div>
        </section>
      </div>
    </main>
  );
}
