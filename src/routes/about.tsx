import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Cosmic Dossier | Cosmic Dossier" },
      { name: "description", content: "Explore the purpose and philosophy behind Cosmic Dossier." },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <main className="mx-auto max-w-3xl px-5 py-16">
      <p className="mb-3 text-xs uppercase tracking-widest text-primary">Cosmic Dossier</p>
      <h1 className="mb-8 font-display text-4xl text-foreground">About Cosmic Dossier</h1>
      <div className="space-y-8">
        <section className="panel space-y-4 p-6 sm:p-8" aria-labelledby="our-philosophy">
          <h2 id="our-philosophy" className="text-xl text-primary">
            Our philosophy
          </h2>
          <p className="font-display text-2xl leading-snug text-gold">
            Cosmic Dossier approaches personality as an architecture to be examined, not a defect to
            be corrected.
          </p>
          <p className="leading-relaxed text-muted-foreground">
            Human behavior emerges from overlapping dispositions, developmental experiences,
            environmental pressures, adaptive responses, and internal conflicts. Some patterns are
            advantageous in particular contexts and costly in others.
          </p>
          <p className="leading-relaxed text-muted-foreground">
            Our purpose is neither to romanticize maladaptive behavior nor to reduce individuals to
            their most difficult characteristics.
          </p>
          <p className="leading-relaxed text-muted-foreground">
            We provide frameworks for understanding what exists, why it may exist, and how it
            interacts with other dimensions of personality.
          </p>
          <p className="leading-relaxed font-medium text-foreground">
            Understanding is not endorsement. Explanation is not absolution. Self-knowledge does not
            require self-condemnation.
          </p>
          <p className="leading-relaxed text-muted-foreground">
            What you choose to do with that knowledge remains your own.
          </p>
        </section>
        <section>
          <h2 className="mb-3 text-xl text-primary">Our purpose</h2>
          <p className="leading-relaxed text-muted-foreground">
            Cosmic Dossier is an independent educational project exploring personality,
            relationships and self-reflection. Our aim is to make complex frameworks accessible
            without reducing people to labels.
          </p>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            Part of the inspiration behind Cosmic Dossier is a desire to challenge the stigma
            surrounding mental health and foster a deeper appreciation for mental and emotional
            well-being. Psychological struggles are not personal shortcomings, nor are they
            experiences that should divide us. They are part of the shared human experience.
          </p>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            By encouraging self-understanding, compassion, and open conversations about mental
            health, we hope to help create a culture in which vulnerability is met with empathy
            rather than judgment, differences are approached with curiosity rather than fear, and no
            one feels defined solely by their struggles. In understanding ourselves more deeply, we
            may also learn to understand one another more generously.
          </p>
        </section>
        <section>
          <h2 className="mb-3 text-xl text-primary">Different ways to explore</h2>
          <p className="leading-relaxed text-muted-foreground">
            Psychological assessments and educational guides are available independently of
            astrology. Astrology is offered as a symbolic framework, not a scientific measure of
            personality or mental health.
          </p>
        </section>
        <section>
          <h2 className="mb-3 text-xl text-primary">Our boundaries</h2>
          <p className="leading-relaxed text-muted-foreground">
            This website does not provide diagnosis, therapy or individualized clinical advice. Our
            content is not represented as independently clinically reviewed.
          </p>
        </section>
        <a className="inline-block text-primary underline" href="mailto:support@cosmicdossier.com">
          Email Cosmic Dossier Support
        </a>
      </div>
    </main>
  );
}
