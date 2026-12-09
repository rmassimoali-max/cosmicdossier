import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/contact")({
  head: () => ({ meta: [{ title: "Contact Cosmic Dossier | Cosmic Dossier" }, { name: "description", content: "Contact Cosmic Dossier for support, billing, privacy and editorial inquiries." }] }),
  component: Page,
});

function Page() {
  return (
    <main className="mx-auto max-w-3xl px-5 py-16">
      <p className="mb-3 text-xs uppercase tracking-widest text-primary">Cosmic Dossier</p>
      <h1 className="mb-8 font-display text-4xl text-foreground">Contact Cosmic Dossier</h1>
      <div className="space-y-8">
        <section><h2 className="mb-3 text-xl text-primary">How to reach us</h2><p className="leading-relaxed text-muted-foreground">Email support@cosmicdossier.com for general questions, technical support, billing, privacy requests or editorial corrections.</p></section>
        <section><h2 className="mb-3 text-xl text-primary">Help us investigate</h2><p className="leading-relaxed text-muted-foreground">Include the relevant page URL and a short description of the issue. For billing questions, include a receipt reference if available, never your full card number.</p></section>
        <section><h2 className="mb-3 text-xl text-primary">Protect your privacy</h2><p className="leading-relaxed text-muted-foreground">Do not send passwords, assessment answers, medical records or other sensitive personal information. This inbox is not a crisis service or a source of clinical advice.</p></section>
        <a className="inline-block text-primary underline" href="mailto:support@cosmicdossier.com">Email Cosmic Dossier Support</a>
      </div>
    </main>
  );
}
