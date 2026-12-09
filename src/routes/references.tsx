import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/references")({
  head: () => ({
    meta: [
      { title: "References & Research | Cosmic Dossier" },
      {
        name: "description",
        content: "References & Research information and support for Cosmic Dossier.",
      },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <main className="mx-auto max-w-3xl px-5 py-16">
      <p className="mb-3 text-xs uppercase tracking-widest text-primary">Cosmic Dossier</p>
      <h1 className="mb-8 font-display text-4xl text-foreground">References &amp; Research</h1>
      <div className="space-y-8">
        <section>
          <h2 className="mb-3 text-xl text-primary">Psychological frameworks</h2>
          <p className="leading-relaxed text-muted-foreground">
            Our educational library discusses established psychological frameworks alongside
            original and adapted self-reflection tools. Consult the references on individual guides
            for their supporting literature.
          </p>
        </section>
        <section>
          <h2 className="mb-3 text-xl text-primary">Research and measurement</h2>
          <p className="leading-relaxed text-muted-foreground">
            A published theory or questionnaire does not automatically validate an adapted
            assessment or an integrated dossier. Interpret scores in light of the specific
            instrument and its limitations.
          </p>
        </section>
        <section>
          <h2 className="mb-3 text-xl text-primary">Astrology</h2>
          <p className="leading-relaxed text-muted-foreground">
            Astrological interpretations are symbolic and are not presented as empirical
            psychological measurements.
          </p>
        </section>
        <section>
          <h2 className="mb-3 text-xl text-primary">Corrections and source questions</h2>
          <p className="leading-relaxed text-muted-foreground">
            If you identify a citation error or unsupported claim, contact support with the page URL
            and relevant source.
          </p>
        </section>
        <a className="block text-primary underline" href="/articles">
          Explore educational articles
        </a>
        <a className="text-primary underline" href="/contact">
          Contact support
        </a>
      </div>
    </main>
  );
}
