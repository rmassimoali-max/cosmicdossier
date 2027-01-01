import { getCompleteDossierAvailability } from "@/lib/dossier-access/access.functions";
import { removeLocalEvolutionarySummary } from "@/lib/session";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useEffect, useState } from "react";
import { deleteAccount, getCurrentAccount } from "@/lib/auth.functions";
import { useSignOut } from "@/lib/use-sign-out";
import { notifyDossierAccessChanged } from "@/lib/unlock";

export const Route = createFileRoute("/account")({
  loader: () => getCompleteDossierAvailability(),
  head: () => ({
    meta: [
      { title: "My account | Cosmic Dossier" },
      { name: "robots", content: "noindex, nofollow, noarchive" },
    ],
  }),
  component: AccountPage,
});

function AccountPage() {
  const { available: passAvailable } = Route.useLoaderData();
  const getAccount = useServerFn(getCurrentAccount);
  const signOut = useSignOut();
  const removeAccount = useServerFn(deleteAccount);
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState<string | null>(null);
  const [email, setEmail] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    void getAccount()
      .then((account) => {
        if (active) setEmail(account.email);
      })
      .catch(() => {
        if (active) setEmail(null);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [getAccount]);

  return (
    <main className="mx-auto flex min-h-screen max-w-lg flex-col justify-center px-6 py-24">
      <div className="panel p-8">
        <h1 className="font-display text-4xl text-gold">My account</h1>
        {loading ? (
          <p role="status" className="mt-4">
            Checking your account…
          </p>
        ) : email ? (
          <>
            <p className="mt-4 text-muted-foreground">Signed in as {email}</p>
            <p className="mt-4 text-sm text-muted-foreground">
              {passAvailable
                ? "Your account can restore eligible purchases and retain premium access across devices. Your saved dossier profile and assessment selections are available across devices."
                : "Your dossier profile and assessment selections are saved to your account. Signing in does not unlock a paid report."}
            </p>
            <Link to="/dashboard" className="mt-5 inline-block text-sm text-primary">
              Open my dashboard
            </Link>
            {passAvailable && (
              <Link to="/pricing" className="mt-3 block text-sm text-primary">
                Manage premium access and restore purchases
              </Link>
            )}
            <Link to="/input" className="mt-3 block text-sm text-primary">
              Continue building my dossier
            </Link>
            <button
              type="button"
              className="mt-6 rounded-full border border-border px-5 py-3 text-sm"
              disabled={signOut.pending || deleting}
              onClick={() => void signOut.submit()}
            >
              {signOut.pending ? "Signing out…" : "Sign out"}
            </button>
            {signOut.error && (
              <p role="alert" className="mt-3 text-sm text-destructive">
                {signOut.error}
              </p>
            )}
            <button
              type="button"
              disabled={deleting || signOut.pending}
              className="mt-6 block text-sm text-destructive"
              onClick={async () => {
                if (
                  !window.confirm("Permanently delete your account? Purchases are non-refundable.")
                ) {
                  return;
                }
                setDeleting(true);
                setDeleteError(null);
                try {
                  const result = await removeAccount();
                  if (!result.success) {
                    setDeleteError(result.message);
                    setDeleting(false);
                    return;
                  }
                  removeLocalEvolutionarySummary();
                  try {
                    localStorage.removeItem("cosmic-dossier:stripe-session");
                  } catch {
                    // Browser storage may be unavailable.
                  }
                  notifyDossierAccessChanged(true);
                  window.location.assign("/");
                } catch {
                  setDeleteError("Could not delete your account. Please try again.");
                  setDeleting(false);
                }
              }}
            >
              {deleting ? "Deleting account…" : "Delete account"}
            </button>
            {deleteError && <p role="alert">{deleteError}</p>}
          </>
        ) : (
          <p className="mt-4 text-muted-foreground">
            You're not signed in.{" "}
            <Link to="/sign-in" className="text-primary">
              Sign in by email
            </Link>
            .
          </p>
        )}
      </div>
    </main>
  );
}
