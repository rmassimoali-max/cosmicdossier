import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/billing")({
  head: () => ({
    meta: [
      { title: "Payments & Billing | Cosmic Dossier" },
      {
        name: "description",
        content: "Payments & Billing information and support for Cosmic Dossier.",
      },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <main className="mx-auto max-w-3xl px-5 py-16">
      <p className="mb-3 text-xs uppercase tracking-widest text-primary">Cosmic Dossier</p>
      <h1 className="mb-8 font-display text-4xl text-foreground">Payments &amp; Billing</h1>
      <div className="space-y-8">
        <section>
          <h2 className="mb-3 text-xl text-primary">Premium access</h2>
          <p className="leading-relaxed text-muted-foreground">
            Review the price and included features displayed at checkout before purchasing. Stripe
            processes payments; never send card details to support.
          </p>
        </section>
        <section>
          <h2 className="mb-3 text-xl text-primary">Trouble accessing a purchase</h2>
          <p className="leading-relaxed text-muted-foreground">
            If a completed payment does not unlock the expected content, contact support with your
            receipt reference and the affected page. Avoid purchasing again until the issue is
            investigated.
          </p>
        </section>
        <section>
          <h2 className="mb-3 text-xl text-primary">Refund and billing requests</h2>
          <p className="leading-relaxed text-muted-foreground">
            Contact support about duplicate charges, failed delivery or other billing concerns.
            Requests are considered according to the circumstances and applicable consumer rights.
            Deleting an account does not automatically initiate a refund.
          </p>
        </section>

        <a className="text-primary underline" href="/contact">
          Contact support
        </a>
      </div>
    </main>
  );
}
