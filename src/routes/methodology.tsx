import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/methodology")({
  head: () => ({
    meta: [
      { title: "Our Methodology | Cosmic Dossier" },
      {
        name: "description",
        content: "Understand the frameworks, scoring and limitations behind Cosmic Dossier.",
      },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <main className="mx-auto max-w-3xl px-5 py-16">
      <p className="mb-3 text-xs uppercase tracking-widest text-primary">Cosmic Dossier</p>
      <h1 className="mb-8 font-display text-4xl text-foreground">Our Methodology</h1>
      <div className="space-y-8">
        <section>
          <h2 className="mb-3 text-xl text-primary">Assessment interpretation</h2>
          <p className="leading-relaxed text-muted-foreground">
            Self-report questionnaires describe patterns in responses. Results depend on the
            instrument, context and accuracy of self-report. They are not clinical diagnoses or
            fixed identities.
          </p>
        </section>
        <section>
          <h2 className="mb-3 text-xl text-primary">Evidence and interpretation</h2>
          <p className="leading-relaxed text-muted-foreground">
            Different personality frameworks have different levels of empirical support. Consult
            each assessment's references and scoring notes; adapted questionnaires should not be
            assumed to have the validation of their source instruments.
          </p>
        </section>
        <section>
          <h2 className="mb-3 text-xl text-primary">Astrology and synthesis</h2>
          <p className="leading-relaxed text-muted-foreground">
            Astrological interpretations are symbolic and optional. Combining frameworks does not
            establish a validated clinical profile.
          </p>
        </section>
        <a className="inline-block text-primary underline" href="mailto:support@cosmicdossier.com">
          Email Cosmic Dossier Support
        </a>
      </div>
    </main>
  );
}
