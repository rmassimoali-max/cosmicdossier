import { CaseCard } from "@/components/cosmic/ArticleTopics";
import { searchIndex, topics } from "@/lib/articleTopics";
import { createFileRoute, Link } from "@tanstack/react-router";
import { StarField } from "@/components/cosmic/StarField";
import { SectionTitle } from "@/components/cosmic/ui";
import { PDArt } from "@/components/cosmic/PDArt";
import { CLUSTER_INFO, PERSONALITY_DISORDERS, type PDCluster } from "@/lib/personality-disorders";

export const Route = createFileRoute("/personality-disorders/")({
  head: () => ({
    meta: [
      { title: "Understanding Personality Disorders | Cosmic Dossier" },
      {
        name: "description",
        content:
          "A clear, destigmatizing guide to the ten personality disorders, what factors into their development, and how each cluster differs.",
      },
      { property: "og:title", content: "Understanding Personality Disorders | Cosmic Dossier" },
      {
        property: "og:description",
        content: "The ten personality disorders explained by cluster, plus PD-Trait Specified.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: PDLanding,
});

const clinicalEntries = searchIndex.filter((entry) => entry.topic === topics[2].id);
const CLUSTERS: PDCluster[] = ["A", "B", "C"];

function PDLanding() {
  return (
    <main className="relative min-h-screen">
      <StarField count={45} />
      <div className="relative mx-auto max-w-5xl px-5 py-16 sm:py-20">
        <Link to="/" className="text-xs text-muted-foreground hover:text-primary">
          ← Cosmic Dossier
        </Link>

        <div className="mt-10 max-w-3xl">
          <SectionTitle as="h1" kicker="The Dossier Files">
            Understanding Personality Disorders
          </SectionTitle>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
            A personality disorder is a pervasive, long-term pattern of thinking, feeling and
            relating that differs markedly from cultural expectations, is inflexible across
            situations, and causes real distress or impairment. These aren't personality quirks —
            they're patterns significant enough to reshape a person's relationships, work and
            self-concept.
          </p>
        </div>

        <div className="panel mt-8 p-6 sm:p-8">
          <h2 className="font-display text-2xl text-gold">What factors into developing one</h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            No personality disorder has a single cause. The clinical consensus points to a
            biopsychosocial interaction: an inherited temperament (sensitivity to threat, reward, or
            novelty) meeting an environment during childhood and adolescence — inconsistent
            caregiving, chronic invalidation, trauma, or the opposite extreme of over-control — that
            shapes which coping strategies become durable, generalized patterns rather than
            situational responses. The same temperament in a different environment often produces a
            very different outcome, which is part of why these patterns aren't a matter of choice or
            character.
          </p>
          <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
            This page is educational, not a diagnostic tool. Personality disorders are diagnosed by
            qualified clinicians through structured assessment, not self-identification against a
            list of traits. If anything here resonates strongly, a conversation with a mental health
            professional is the right next step.
          </p>
        </div>

        <section className="panel mt-8 p-6 sm:p-8">
          <h2 className="font-display text-xl text-gold">Therapy &amp; Treatment Approaches</h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            Learn how different therapies work, what sessions may involve, and where the evidence
            for personality disorders is strong or limited.
          </p>
          <Link to="/therapy" className="mt-4 inline-block text-primary underline">
            Explore therapy guides →
          </Link>
        </section>

        {CLUSTERS.map((cluster) => (
          <section key={cluster} className="mt-12">
            <div className="flex items-center gap-3 text-xs text-primary/80">
              <span className="tracking-cosmic">{CLUSTER_INFO[cluster].label}</span>
              <span className="h-px flex-1 bg-primary/20" />
            </div>
            <p className="mt-3 max-w-2xl text-sm text-muted-foreground">
              {CLUSTER_INFO[cluster].description}
            </p>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {PERSONALITY_DISORDERS.filter((pd) => pd.cluster === cluster).map((pd) => (
                <Link
                  key={pd.slug}
                  to="/personality-disorders/$slug"
                  params={{ slug: pd.slug }}
                  className="panel group flex items-center gap-4 p-4 transition-transform duration-300 hover:-translate-y-1"
                >
                  <PDArt theme={pd.artTheme} className="h-16 w-16 shrink-0 rounded-lg" />
                  <div>
                    <h3 className="font-display text-lg text-foreground transition-colors group-hover:text-gold">
                      {pd.name}
                    </h3>
                    <p className="mt-1 text-xs text-muted-foreground">{pd.tagline}</p>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        ))}

        <section className="mt-12">
          <div className="flex items-center gap-3 text-xs text-primary/80">
            <span className="tracking-cosmic">{CLUSTER_INFO.other.label}</span>
            <span className="h-px flex-1 bg-primary/20" />
          </div>
          <p className="mt-3 max-w-2xl text-sm text-muted-foreground">
            {CLUSTER_INFO.other.description}
          </p>
          <div className="mt-5">
            {PERSONALITY_DISORDERS.filter((pd) => pd.cluster === "other").map((pd) => (
              <Link
                key={pd.slug}
                to="/personality-disorders/$slug"
                params={{ slug: pd.slug }}
                className="panel group flex items-center gap-4 p-4 transition-transform duration-300 hover:-translate-y-1 sm:max-w-md"
              >
                <PDArt theme={pd.artTheme} className="h-16 w-16 shrink-0 rounded-lg" />
                <div>
                  <h3 className="font-display text-lg text-foreground transition-colors group-hover:text-gold">
                    {pd.name}
                  </h3>
                  <p className="mt-1 text-xs text-muted-foreground">{pd.tagline}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>

        <section className="panel mt-6 p-6">
          <h2 className="font-display text-xl text-gold">Explore dimensional personality traits</h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            Trait dimensions can describe individual differences without assigning a diagnostic
            category. Our original educational questionnaire explores five broad domains of the
            DSM-5 alternative personality model; it cannot establish a personality disorder.
          </p>
          <a
            href="/tests/dimensional-personality-style"
            className="mt-3 inline-block text-primary underline"
          >
            Take the free Dimensional Personality Style assessment →
          </a>
        </section>
        <section className="mt-12">
          <h2 className="font-display text-2xl text-gold">Dossier Case Files</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {clinicalEntries.map((entry) => (
              <CaseCard key={entry.article.slug} {...entry} />
            ))}
          </div>
        </section>

        <div className="panel mt-12 p-6 text-center sm:p-8">
          <p className="font-display text-xl text-foreground">
            Curious how your own patterns show up?
          </p>
          <p className="mx-auto mt-2 max-w-xl text-sm text-muted-foreground">
            Cosmic Dossier isn't a clinical tool, but it does map healthy-range personality across
            MBTI, Enneagram, attachment style, Big Five and astrology in one dossier.
          </p>
          <Link
            to="/input"
            className="mt-5 inline-flex rounded-full px-7 py-3 font-display text-base text-primary-foreground"
            style={{ background: "var(--gradient-gold)" }}
          >
            Start My Report →
          </Link>
        </div>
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
            <a href="/psychotic-disorders/schizotypal-vs-schizophrenia" className="underline">
              Schizotypal personality disorder vs. schizophrenia →
            </a>
          </div>
        </section>
      </div>
    </main>
  );
}
