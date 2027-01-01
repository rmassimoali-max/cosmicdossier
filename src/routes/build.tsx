import { useDossierSync } from "@/lib/dossier-sync-context";
import { canGenerateDossier, useSession } from "@/lib/session";
import { Link, createFileRoute } from "@tanstack/react-router";
import { Brain, Orbit } from "lucide-react";
import { StarField } from "@/components/cosmic/StarField";

export const Route = createFileRoute("/build")({
  head: () => ({
    meta: [
      { title: "Build Your Dossier | Cosmic Dossier" },
      {
        name: "description",
        content: "Choose personality assessments or astrology to begin your personal dossier.",
      },
    ],
  }),
  component: BuildPage,
});

function BuildPage() {
  const sync = useDossierSync();
  const session = useSession();
  return (
    <main className="relative min-h-screen overflow-hidden">
      <StarField />
      <section className="relative mx-auto max-w-4xl px-5 pt-24 pb-16 text-center">
        <img
          src="/brand/full-signature.svg"
          alt="Cosmic Dossier"
          width={1200}
          height={430}
          className="mx-auto mb-8 h-auto w-full max-w-md"
        />
        <h1 className="font-display text-4xl text-gold sm:text-5xl">
          Your Story. Your Starting Point.
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
          Choose where you would like to begin. Combine both systems or explore either
          independently.
        </p>
        {sync.status === "ready" && sync.accountId && canGenerateDossier(session) && (
          <Link
            to="/report"
            className="mt-6 inline-block rounded-full border border-primary/40 px-6 py-3 text-primary"
          >
            View My Dossier →
          </Link>
        )}
        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          <Link
            to="/tests"
            className="panel flex flex-col items-center gap-4 rounded-2xl border border-primary/40 p-7 transition-colors hover:border-primary"
          >
            <Brain className="h-10 w-10 text-primary" aria-hidden="true" />
            <h2 className="font-display text-2xl text-gold">Start with Assessments</h2>
            <p className="text-muted-foreground">
              Explore your personality, emotional patterns, and psychological traits.
            </p>
            <p className="text-sm text-gold">
              MBTI · Enneagram · Attachment · Big Five · Dark Triad & more
            </p>
          </Link>
          <Link
            to="/systems/$slug"
            params={{ slug: "astrology" }}
            className="panel flex flex-col items-center gap-4 rounded-2xl border border-primary/40 p-7 transition-colors hover:border-primary"
          >
            <Orbit className="h-10 w-10 text-primary" aria-hidden="true" />
            <h2 className="font-display text-2xl text-gold">Start with Astrology / Synastry</h2>
            <p className="text-muted-foreground">
              Explore your birth chart and relationship dynamics.
            </p>
            <p className="text-sm text-gold">Natal Chart · Planets · Houses · Synastry</p>
          </Link>
        </div>
        <p className="mt-8 text-sm text-muted-foreground">
          There is no required starting point. Your dossier grows with you.
        </p>
      </section>
    </main>
  );
}
