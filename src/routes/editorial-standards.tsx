import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/editorial-standards")({
  head: () => ({
    meta: [
      { title: "Editorial Standards | Cosmic Dossier" },
      {
        name: "description",
        content: "Learn how Cosmic Dossier approaches educational content and corrections.",
      },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <main className="mx-auto max-w-3xl px-5 py-16">
      <p className="mb-3 text-xs uppercase tracking-widest text-primary">Cosmic Dossier</p>
      <h1 className="mb-8 font-display text-4xl text-foreground">Editorial Standards</h1>
      <div className="space-y-8">
        <section>
          <h2 className="mb-3 text-xl text-primary">Sources and scope</h2>
          <p className="leading-relaxed text-muted-foreground">
            We aim to distinguish established research, theoretical models and interpretive
            material, and to provide references where appropriate.
          </p>
        </section>
        <section>
          <h2 className="mb-3 text-xl text-primary">Review and limitations</h2>
          <p className="leading-relaxed text-muted-foreground">
            Our educational content is not a substitute for clinical care. We do not claim
            independent clinician review unless explicitly documented.
          </p>
        </section>
        <section>
          <h2 className="mb-3 text-xl text-primary">Corrections</h2>
          <p className="leading-relaxed text-muted-foreground">
            Readers can report factual errors, unclear claims or outdated references through our
            support address. Include the page URL and the passage in question.
          </p>
        </section>
        <a className="inline-block text-primary underline" href="mailto:support@cosmicdossier.com">
          Email Cosmic Dossier Support
        </a>
      </div>
    </main>
  );
}
