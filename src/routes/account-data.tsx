import { getCompleteDossierAvailability } from "@/lib/dossier-access/access.functions";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/account-data")({
  loader: () => getCompleteDossierAvailability(),
  head: () => ({
    meta: [
      { name: "robots", content: "noindex, nofollow" },
      { title: "Account & Data | Cosmic Dossier" },
      {
        name: "description",
        content: "Account & Data information and support for Cosmic Dossier.",
      },
    ],
  }),
  component: Page,
});

function Page() {
  const { available: passAvailable } = Route.useLoaderData();
  return (
    <main className="mx-auto max-w-3xl px-5 py-16">
      <p className="mb-3 text-xs uppercase tracking-widest text-primary">Cosmic Dossier</p>
      <h1 className="mb-8 font-display text-4xl text-foreground">Account &amp; Data</h1>
      <div className="space-y-8">
        <section>
          <h2 className="mb-3 text-xl text-primary">Manage your account</h2>
          <p className="leading-relaxed text-muted-foreground">
            Visit your account page to manage your account or initiate account deletion.
          </p>
        </section>
        <section>
          <h2 className="mb-3 text-xl text-primary">Saved assessments</h2>
          <p className="leading-relaxed text-muted-foreground">
            Use your dashboard to review and manage saved assessment results. Deleting a saved
            result does not necessarily remove copies you have downloaded or shared.
          </p>
        </section>
        {passAvailable && (
          <section>
            <h2 className="mb-3 text-xl text-primary">Premium access and dossier storage</h2>
            <p className="leading-relaxed text-muted-foreground">
              Account-linked premium access can be verified when you sign in on another device. This
              also restores your account-saved dossier profile and assessment selections. Older
              browser-only profiles can be imported from the original browser. Keep your exported
              reports and use the same account to access eligible saved assessments and premium
              purchases.
            </p>
            <a href="/pricing" className="mt-3 inline-block text-primary underline">
              Manage premium access
            </a>
          </section>
        )}
        <section>
          <h2 className="mb-3 text-xl text-primary">Your privacy choices</h2>
          <p className="leading-relaxed text-muted-foreground">
            Manage optional analytics using the analytics preferences control. For access,
            correction or deletion requests, contact support. Separate payment records, support
            correspondence and backups may be retained where appropriate.
          </p>
        </section>
        <a className="block text-primary underline" href="/account">
          Manage account
        </a>
        <a className="block text-primary underline" href="/dashboard">
          Open dashboard
        </a>
        <a className="text-primary underline" href="/contact">
          Contact support
        </a>
      </div>
    </main>
  );
}
