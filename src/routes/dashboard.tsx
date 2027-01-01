import { DossierHydrationGate } from "@/components/cosmic/DossierSyncProvider";
import { getCompleteDossierAvailability } from "@/lib/dossier-access/access.functions";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useEffect, useState } from "react";
import {
  BookOpen,
  CheckCircle2,
  ClipboardList,
  FolderOpen,
  Heart,
  Settings,
  Sparkles,
} from "lucide-react";
import { canGenerateDossier, useSession } from "@/lib/session";
import { useUnlocked } from "@/lib/unlock";
import { usePremiumAccess } from "@/lib/dossier-access/presentation-context";
import {
  productAccessPresentation,
  unlockedProductCount,
  verifiedAccess,
} from "@/lib/dossier-access/presentation";
import { downloadDossierPdf } from "@/lib/pdf";
import { getCurrentAccount } from "@/lib/auth.functions";
import {
  assessmentAvailability,
  assessmentStatus,
} from "@/lib/assessments/comprehensive-psy5/assessment.functions";

import {
  evolutionaryAvailability,
  evolutionaryStatus,
} from "@/lib/assessments/evolutionary/assessment.functions";

export const Route = createFileRoute("/dashboard")({
  loader: () => getCompleteDossierAvailability(),
  head: () => ({
    meta: [
      { title: "My Dashboard | Cosmic Dossier" },
      { name: "robots", content: "noindex, nofollow, noarchive" },
      { name: "description", content: "Your private Cosmic Dossier account dashboard." },
    ],
  }),
  component: () => (
    <DossierHydrationGate>
      <DashboardPage />
    </DossierHydrationGate>
  ),
});

const destinations = [
  {
    title: "My Dossiers",
    description: "Create or update your integrated personality profile across devices.",
    to: "/build",
    action: "Build a dossier",
    icon: BookOpen,
  },
  {
    title: "Saved Assessments",
    description: "View previous results, retake assessments, or add results to your dossier.",
    to: "/saved-assessments",
    action: "View Saved Assessments",
    icon: FolderOpen,
  },
  {
    title: "Explore Assessments",
    description: "Browse the assessment library and discover new dimensions of your profile.",
    to: "/tests",
    action: "Browse Assessments",
    icon: ClipboardList,
  },
  {
    title: "Relationship Insights",
    description: "Compare two profiles using the existing synastry experience.",
    to: "/input",
    action: "Explore synastry",
    icon: Heart,
  },
  {
    title: "Purchases & Unlocks",
    description:
      "Account-linked purchase history is coming soon. Existing receipts still work as before.",
    to: "/account",
    action: "Account settings",
    icon: Settings,
  },
] as const;

function DashboardPage() {
  const { available: passAvailable } = Route.useLoaderData();
  const snapshot = usePremiumAccess();
  const access = verifiedAccess(snapshot);
  const ownedCount = unlockedProductCount(snapshot);
  const evolutionaryAccess = productAccessPresentation(snapshot, "evolutionary");
  const session = useSession();
  const unlocked = useUnlocked();
  const getAccount = useServerFn(getCurrentAccount);
  const availability = useServerFn(assessmentAvailability);
  const inventoryStatus = useServerFn(assessmentStatus);
  const [inventory, setInventory] = useState<
    "hidden" | "loading" | "unpaid" | "ready" | "progress" | "complete" | "error"
  >("hidden");
  const evolutionaryRelease = useServerFn(evolutionaryAvailability);
  const loadEvolutionaryStatus = useServerFn(evolutionaryStatus);
  const [evolutionary, setEvolutionary] = useState<
    "hidden" | "loading" | "ready" | "progress" | "unpaid" | "paid" | "unverified" | "error"
  >("hidden");
  const [inventoryChecked, setInventoryChecked] = useState(false);
  const [evolutionaryChecked, setEvolutionaryChecked] = useState(false);
  const [evolutionaryAnswered, setEvolutionaryAnswered] = useState(0);
  const [answered, setAnswered] = useState(0);
  const [email, setEmail] = useState<string | null>(null);
  const [status, setStatus] = useState<"loading" | "signed-in" | "signed-out" | "error">("loading");

  useEffect(() => {
    let active = true;
    void getAccount()
      .then((account) => {
        if (!active) return;
        setEmail(account.email);
        setStatus(account.email ? "signed-in" : "signed-out");
      })
      .catch(() => {
        if (active) setStatus("error");
      });
    return () => {
      active = false;
    };
  }, [getAccount]);

  useEffect(() => {
    if (status !== "signed-in") return;
    let active = true;
    void (async () => {
      try {
        const release = await availability();
        if (!active || !release.available) return;
        setInventory("loading");
        const state = await inventoryStatus();
        if (!active) return;
        setAnswered(Object.keys(state.attempt?.responses ?? {}).length);
        setInventory(
          !state.paid
            ? "unpaid"
            : state.attempt?.submitted_at
              ? "complete"
              : state.attempt
                ? "progress"
                : "ready",
        );
      } catch {
        if (active) setInventory("error");
      } finally {
        if (active) setInventoryChecked(true);
      }
    })();
    return () => {
      active = false;
    };
  }, [status, availability, inventoryStatus]);

  useEffect(() => {
    if (status !== "signed-in") return;
    let active = true;
    void (async () => {
      try {
        const release = await evolutionaryRelease();
        if (!active || !release.available) return;
        setEvolutionary("loading");
        try {
          const state = await loadEvolutionaryStatus();
          if (!active) return;
          setEvolutionaryAnswered(state.answered);
          setEvolutionary(state.state);
        } catch {
          if (active) setEvolutionary("error");
        }
      } catch {
        // Keep unavailable assessments hidden.
      } finally {
        if (active) setEvolutionaryChecked(true);
      }
    })();
    return () => {
      active = false;
    };
  }, [status, evolutionaryRelease, loadEvolutionaryStatus]);

  const dossierReady =
    canGenerateDossier(session) || inventory === "complete" || evolutionary === "paid";

  if (status !== "signed-in") {
    return (
      <main className="mx-auto flex min-h-screen max-w-xl flex-col justify-center px-6 py-24">
        <section className="panel p-8">
          <p className="tracking-cosmic text-xs text-primary">Your private universe</p>
          <h1 className="mt-3 font-display text-4xl text-gold">My Dashboard</h1>
          {status === "loading" ? (
            <p role="status" className="mt-5 text-muted-foreground">
              Checking your account…
            </p>
          ) : status === "error" ? (
            <div className="mt-5">
              <p role="alert" className="text-muted-foreground">
                We couldn't verify your session. Please try again.
              </p>
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="mt-4 rounded-full border border-border px-5 py-3 text-sm"
              >
                Retry
              </button>
            </div>
          ) : (
            <>
              <p className="mt-5 text-muted-foreground">Sign in to open your personal dashboard.</p>
              <Link to="/sign-in" className="mt-5 inline-block text-sm text-primary">
                Sign in to continue
              </Link>
            </>
          )}
        </section>
      </main>
    );
  }

  return (
    <main className="mx-auto min-h-screen max-w-5xl px-6 py-24">
      <header className="panel p-7 sm:p-10">
        <p className="tracking-cosmic text-xs text-primary">Cosmic Dossier / Private Account</p>
        <h1 className="mt-3 font-display text-4xl text-gold sm:text-5xl">My Dashboard</h1>
        <p className="mt-3 text-muted-foreground">Your universe, organized.</p>
        {passAvailable && ownedCount > 0 && (
          <Link
            to="/pricing"
            className="mt-4 inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/5 px-4 py-2 text-sm text-primary"
          >
            <CheckCircle2 className="size-4" aria-hidden="true" />
            {access?.hasCompleteAccess
              ? "Complete access active"
              : `${ownedCount} of 3 premium products unlocked`}
          </Link>
        )}
        <p className="mt-6 text-sm text-foreground/90">
          Signed in as <span className="break-all text-primary">{email}</span>
        </p>
        <Link to="/account" className="mt-3 inline-block text-sm text-primary">
          Manage account
        </Link>
      </header>

      <section aria-labelledby="dashboard-explore" className="mt-8">
        <h2 id="dashboard-explore" className="font-display text-3xl text-gold">
          Your workspace
        </h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Your account saves profile details and assessment selections across devices. Reports are
          generated from your saved data.
        </p>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          {destinations.map((item) => (
            <article
              key={item.title}
              className={`panel flex flex-col p-6 ${item.title === "My Dossiers" ? "border-primary/40 sm:col-span-2" : ""}`}
            >
              <item.icon aria-hidden="true" className="mb-3 size-6 text-primary" />
              <h3 className="font-display text-2xl text-foreground">{item.title}</h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                {item.title === "Purchases & Unlocks" && passAvailable
                  ? access?.hasCompleteAccess
                    ? "All three premium products are unlocked on your account."
                    : "Review your premium access, restore eligible purchases and see your personalized upgrade price."
                  : item.description}
              </p>
              {item.title === "My Dossiers" &&
              !dossierReady &&
              (!inventoryChecked || !evolutionaryChecked) ? (
                <p role="status" className="mt-5 text-sm text-muted-foreground">
                  Checking your saved assessments…
                </p>
              ) : (
                <Link
                  to={
                    item.title === "My Dossiers" && dossierReady
                      ? "/report"
                      : item.title === "Purchases & Unlocks" && passAvailable
                        ? "/pricing"
                        : item.to
                  }
                  search={item.title === "Relationship Insights" ? { mode: "synastry" } : {}}
                  className="mt-5 inline-flex min-h-11 w-fit items-center rounded-full border border-primary/40 px-4 py-2 text-sm text-primary transition-colors hover:bg-primary/10 focus-visible:outline-2 focus-visible:outline-ring"
                >
                  {item.title === "My Dossiers"
                    ? dossierReady
                      ? "View My Dossier"
                      : session.p1.name.trim()
                        ? "Continue Building"
                        : "Build My Dossier"
                    : item.title === "Purchases & Unlocks" && passAvailable
                      ? "Manage premium access"
                      : item.action}{" "}
                  →
                </Link>
              )}
              {item.title === "My Dossiers" && unlocked && session.dossier?.p1 ? (
                <button
                  type="button"
                  className="mt-3 text-left text-sm text-primary"
                  onClick={() => {
                    const dossier = session.dossier?.p1;
                    if (dossier)
                      void downloadDossierPdf({
                        person: session.p1,
                        chart: session.charts?.p1,
                        dossier,
                        synastry: session.dossier?.synastry,
                        partner: session.p2,
                      });
                  }}
                >
                  Download PDF
                </button>
              ) : null}
              {item.title === "My Dossiers" && canGenerateDossier(session) ? (
                <Link to="/input" className="mt-3 text-sm text-muted-foreground">
                  Edit details
                </Link>
              ) : null}
            </article>
          ))}
          <article className="panel flex flex-col p-6 sm:col-span-2">
            <Sparkles aria-hidden="true" className="mb-3 size-6 text-primary" />
            <h3 className="font-display text-2xl text-foreground">Natal Chart</h3>
            <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
              {session.p1.dob && session.p1.birthPlace.trim()
                ? "Birth details saved to your dossier."
                : "Add an optional astrological profile to your dossier."}
            </p>
            <Link to="/input" search={{ mode: "natal" }} className="mt-5 text-sm text-primary">
              {session.p1.dob && session.p1.birthPlace.trim()
                ? "Edit Birth Details"
                : "Generate Personal Chart"}{" "}
              →
            </Link>
            {session.charts?.p1 && (
              <Link to="/report" className="mt-3 text-sm text-primary">
                View Chart in Dossier →
              </Link>
            )}
          </article>
        </div>
      </section>

      {inventory !== "hidden" && (
        <section className="panel mt-8 p-6" aria-labelledby="saved-psy5">
          <h2 id="saved-psy5" className="font-display text-2xl text-gold">
            Comprehensive Personality &amp; Trait Inventory
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            33 scales · 5 domains · Account-saved assessment
          </p>
          <p role="status" className="mt-4">
            {inventory === "loading"
              ? "Checking assessment…"
              : inventory === "complete"
                ? "Completed"
                : inventory === "progress"
                  ? "In progress"
                  : inventory === "ready"
                    ? "Purchased · Ready to begin"
                    : inventory === "error"
                      ? "Could not verify assessment status."
                      : "Available for $4.00"}
          </p>
          {inventory === "progress" && (
            <div className="mt-3">
              <progress className="w-full" max={220} value={answered} />
              <p className="text-sm">{answered} of 220 responses saved</p>
            </div>
          )}
          {inventory !== "loading" && (
            <a
              href="/assessments/comprehensive-psy5-personality-inventory"
              className="mt-5 inline-block text-primary"
            >
              {inventory === "complete"
                ? "View results"
                : inventory === "progress"
                  ? "Resume assessment"
                  : inventory === "ready"
                    ? "Begin assessment"
                    : inventory === "error"
                      ? "Open assessment"
                      : "Explore assessment ($4.00)"}
            </a>
          )}
        </section>
      )}

      {evolutionary !== "hidden" && (
        <section className="panel mt-8 p-6" aria-labelledby="saved-evolutionary">
          <h2 id="saved-evolutionary" className="font-display text-2xl text-gold">
            Evolutionary Personality &amp; Clinical Distress Inventory
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            120 items ·{" "}
            {evolutionaryAccess === "owned"
              ? "Full report unlocked"
              : evolutionaryAccess === "available"
                ? "Free preview · $4.00 full report"
                : "Check report access"}{" "}
            · Account-saved assessment
          </p>
          <p role="status" className="mt-4">
            {
              {
                loading: "Checking assessment…",
                ready: "Ready to begin",
                progress: "In progress",
                unpaid: "Completed · Free results available",
                paid: "Completed · Full report unlocked",
                unverified: "Completed · Payment verification temporarily unavailable",
                error: "Could not verify assessment status.",
              }[evolutionary]
            }
          </p>
          {evolutionary === "progress" && (
            <div className="mt-3">
              <progress
                aria-label="Evolutionary assessment progress"
                className="w-full"
                max={120}
                value={evolutionaryAnswered}
              />
              <p className="text-sm">{evolutionaryAnswered} of 120 responses saved</p>
            </div>
          )}
          {evolutionary !== "loading" && (
            <a
              href="/assessments/evolutionary-personality-inventory"
              className="mt-5 inline-block text-primary"
            >
              {
                {
                  ready: "Start Assessment",
                  progress: "Resume Assessment",
                  unpaid: "View Free Results",
                  paid: "View Full Report",
                  unverified: "View Results / Retry Verification",
                  error: "Open Assessment",
                }[evolutionary]
              }{" "}
              →
            </a>
          )}
        </section>
      )}
    </main>
  );
}
