import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/disclaimer")({
  head: () => ({
    meta: [
      { title: "Educational Disclaimer | Cosmic Dossier" },
      {
        name: "description",
        content: "Understand the educational scope and limitations of Cosmic Dossier.",
      },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <main className="mx-auto max-w-3xl px-5 py-16">
      <p className="mb-3 text-xs uppercase tracking-widest text-primary">Cosmic Dossier</p>
      <h1 className="mb-8 font-display text-4xl text-foreground">Educational Disclaimer</h1>
      <div className="space-y-8">
        <section>
          <h2 className="mb-3 text-xl text-primary">Educational purpose</h2>
          <p className="leading-relaxed text-muted-foreground">
            Cosmic Dossier provides educational information and self-reflection tools. It does not
            provide medical or mental health diagnosis, treatment, or professional advice.
          </p>
        </section>
        <section>
          <h2 className="mb-3 text-xl text-primary">Assessment limitations</h2>
          <p className="leading-relaxed text-muted-foreground">
            Self-report results depend on your responses and circumstances. Original or adapted
            questionnaires and integrated interpretations should not be treated as clinically
            validated diagnostic instruments.
          </p>
        </section>
        <section>
          <h2 className="mb-3 text-xl text-primary">Astrology and psychological science</h2>
          <p className="leading-relaxed text-muted-foreground">
            Astrology is offered as a symbolic interpretive framework, not an empirically
            established method of measuring personality or predicting outcomes.
          </p>
        </section>
        <section>
          <h2 className="mb-3 text-xl text-primary">When to seek help</h2>
          <p className="leading-relaxed text-muted-foreground">
            Consult a qualified professional for concerns about your health or functioning. In an
            immediate emergency, contact local emergency services. In the United States, call or
            text 988 for suicide or mental health crisis support.
          </p>
        </section>
        <a className="text-primary underline" href="/contact">
          Contact support
        </a>
      </div>
    </main>
  );
}
