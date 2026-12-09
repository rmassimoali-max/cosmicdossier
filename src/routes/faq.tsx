import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/faq")({
  head: () => ({
    meta: [
      { title: "Frequently Asked Questions | Cosmic Dossier" },
      {
        name: "description",
        content: "Answers about Cosmic Dossier assessments, reports and support.",
      },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <main className="mx-auto max-w-3xl px-5 py-16">
      <p className="mb-3 text-xs uppercase tracking-widest text-primary">Cosmic Dossier</p>
      <h1 className="mb-8 font-display text-4xl text-foreground">Frequently Asked Questions</h1>
      <div className="space-y-8">
        <section>
          <h2 className="mb-3 text-xl text-primary">
            Do assessments diagnose mental health conditions?
          </h2>
          <p className="leading-relaxed text-muted-foreground">
            No. Assessments are educational self-reflection tools and do not establish a diagnosis.
          </p>
        </section>
        <section>
          <h2 className="mb-3 text-xl text-primary">Do I need to know my birth time?</h2>
          <p className="leading-relaxed text-muted-foreground">
            An accurate birth time is important for calculating the Ascendant and astrological
            houses. Interpret those features cautiously when your birth time is uncertain.
          </p>
        </section>
        <section>
          <h2 className="mb-3 text-xl text-primary">
            Are astrology and psychology the same thing?
          </h2>
          <p className="leading-relaxed text-muted-foreground">
            No. Cosmic Dossier distinguishes symbolic astrology from psychological research and
            self-report measures.
          </p>
        </section>
        <section>
          <h2 className="mb-3 text-xl text-primary">
            How do I get help with an assessment or payment?
          </h2>
          <p className="leading-relaxed text-muted-foreground">
            Contact support@cosmicdossier.com with the relevant page URL and a description of the
            problem. For payment issues, include a receipt reference if available, but never send
            card details or passwords.
          </p>
        </section>
        <section>
          <h2 className="mb-3 text-xl text-primary">Can I request a correction?</h2>
          <p className="leading-relaxed text-muted-foreground">
            Yes. Contact support with the page URL, the passage in question and, if available, a
            supporting reference.
          </p>
        </section>
        <a className="text-primary underline" href="/contact">
          Contact support
        </a>
      </div>
    </main>
  );
}
