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
        <section>
          <h2 className="mb-3 text-xl text-primary">Our purpose</h2>
          <p className="leading-relaxed text-muted-foreground">
            Cosmic Dossier is an independent educational project exploring personality,
            relationships and self-reflection. Our aim is to make complex frameworks accessible
            without reducing people to labels.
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
