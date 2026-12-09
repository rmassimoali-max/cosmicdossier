import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "Terms of Use | Cosmic Dossier" },
      {
        name: "description",
        content: "Terms of Use for Cosmic Dossier educational tools and services.",
      },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <main className="mx-auto max-w-3xl px-5 py-16">
      <p className="mb-3 text-xs uppercase tracking-widest text-primary">Cosmic Dossier</p>
      <h1 className="mb-8 font-display text-4xl text-foreground">Terms of Use</h1>
      <div className="space-y-8">
        <section>
          <h2 className="mb-3 text-xl text-primary">Educational service</h2>
          <p className="leading-relaxed text-muted-foreground">
            Cosmic Dossier provides educational content and self-reflection tools, not diagnosis,
            treatment or professional advice. Astrology is a symbolic framework and is not a
            scientifically established personality measurement method.
          </p>
        </section>
        <section>
          <h2 className="mb-3 text-xl text-primary">Responsible use</h2>
          <p className="leading-relaxed text-muted-foreground">
            Provide information you are authorized to use. Do not misuse accounts, attempt to bypass
            payment or security controls, interfere with service availability, or use results to
            make consequential decisions about another person.
          </p>
        </section>
        <section>
          <h2 className="mb-3 text-xl text-primary">Accounts and purchases</h2>
          <p className="leading-relaxed text-muted-foreground">
            Keep account credentials secure. Premium features are described at the point of
            purchase. Stripe processes payments. Contact support for duplicate charges, access
            failures or other billing concerns. Nothing in these terms limits rights or remedies
            that cannot lawfully be waived.
          </p>
        </section>
        <section>
          <h2 className="mb-3 text-xl text-primary">Reports and content</h2>
          <p className="leading-relaxed text-muted-foreground">
            Results depend on the information supplied and the limitations of each framework.
            Reports are intended for personal reflection, not clinical, employment, insurance or
            other high-stakes decisions. Respect applicable intellectual property rights when using
            site content.
          </p>
        </section>
        <section>
          <h2 className="mb-3 text-xl text-primary">Availability and changes</h2>
          <p className="leading-relaxed text-muted-foreground">
            Features and educational content may change as the service develops. We do not guarantee
            uninterrupted availability or error-free interpretations. Contact support to report
            errors or request assistance.
          </p>
        </section>
        <section>
          <h2 className="mb-3 text-xl text-primary">Contact</h2>
          <p className="leading-relaxed text-muted-foreground">
            Questions about these terms may be directed to support@cosmicdossier.com.
          </p>
        </section>
        <a className="text-primary underline" href="mailto:support@cosmicdossier.com">
          Contact support
        </a>
      </div>
    </main>
  );
}
