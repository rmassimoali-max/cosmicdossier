import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy | Cosmic Dossier" },
      {
        name: "description",
        content: "Privacy Policy for Cosmic Dossier educational tools and services.",
      },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <main className="mx-auto max-w-3xl px-5 py-16">
      <p className="mb-3 text-xs uppercase tracking-widest text-primary">Cosmic Dossier</p>
      <h1 className="mb-8 font-display text-4xl text-foreground">Privacy Policy</h1>
      <div className="space-y-8">
        <section>
          <h2 className="mb-3 text-xl text-primary">Scope</h2>
          <p className="leading-relaxed text-muted-foreground">
            This policy describes how Cosmic Dossier handles information when you use its
            educational tools, assessments, accounts and support services.
          </p>
        </section>
        <section>
          <h2 className="mb-3 text-xl text-primary">Information you provide</h2>
          <p className="leading-relaxed text-muted-foreground">
            You may provide an email address, assessment responses and results, birth date, time and
            location, relationship chart information, and support messages. Only enter another
            person's information when you have permission to do so. Assessment information may be
            sensitive.
          </p>
        </section>
        <section>
          <h2 className="mb-3 text-xl text-primary">How information is used</h2>
          <p className="leading-relaxed text-muted-foreground">
            Information is used to calculate and display reports, provide requested account and
            assessment features, verify purchases, respond to support inquiries, and protect the
            service from abuse.
          </p>
        </section>
        <section>
          <h2 className="mb-3 text-xl text-primary">Storage and service providers</h2>
          <p className="leading-relaxed text-muted-foreground">
            Cosmic Dossier uses Vercel for hosting, Supabase for account authentication and saved
            assessment and account dossier profile storage (including birth details and selected
            assessment scores), Stripe for payment processing, Google Analytics for usage
            measurement, Cloudflare Turnstile for abuse prevention, and Resend for email. Website
            support submissions also generate a limited notification to our Gmail inbox without the
            visitor's message or email address. Some session and preference information is stored in
            your browser. New free assessment attempts automatically save in your browser and, for
            Person 1, sync to your account when signed in. Unsynced guest attempts transfer to the
            first account you sign into on this browser. Person 2 results are kept in the Dossier
            profile, not your personal saved-assessment history. Use only your own account on shared
            devices and clear browser storage when appropriate.
          </p>
        </section>
        <section>
          <h2 className="mb-3 text-xl text-primary">Analytics and security</h2>
          <p className="leading-relaxed text-muted-foreground">
            Use the analytics preferences control to manage optional analytics. Security services
            may process network and device information to detect abuse. Authentication and
            security-related storage may be necessary for requested features.
          </p>
        </section>
        <section>
          <h2 className="mb-3 text-xl text-primary">Your choices and requests</h2>
          <p className="leading-relaxed text-muted-foreground">
            You can manage saved assessments through your dashboard and request account deletion
            through the account page. Contact support for access, correction, deletion or other
            privacy requests. Account deletion does not necessarily erase separate transaction
            records, support correspondence or provider backups. Clearing browser storage may remove
            locally stored preferences and session information.
          </p>
        </section>
        <section>
          <h2 className="mb-3 text-xl text-primary">Retention and contact</h2>
          <p className="leading-relaxed text-muted-foreground">
            Retention depends on the purpose of the information and applicable legal, security and
            operational requirements. For questions about retention, international processing or
            privacy rights, contact support@cosmicdossier.com. Do not include sensitive assessment
            answers or payment credentials in support messages.
          </p>
        </section>
        <a className="text-primary underline" href="mailto:support@cosmicdossier.com">
          Contact support
        </a>
      </div>
    </main>
  );
}
