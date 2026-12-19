import { useServerFn } from "@tanstack/react-start";
import { useState } from "react";
import { signOutAccount } from "./auth.functions";
import { removeLocalEvolutionarySummary } from "./session";
import { notifyDossierAccessChanged } from "./unlock";

/** Sign out from either account control and discard the old authenticated React tree. */
export function useSignOut() {
  const signOut = useServerFn(signOutAccount);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function submit() {
    if (pending) return;
    setPending(true);
    setError(null);
    try {
      const result = await signOut();
      if (!result.success) throw new Error("Sign-out failed.");

      // Preserve guest assessments and legacy receipts. Only the account-bound
      // in-memory summary is removed, as before.
      removeLocalEvolutionarySummary();
      notifyDossierAccessChanged(true);

      // A full navigation (rather than an SPA route change) remounts all
      // account-dependent screens, providers and cached server-function state.
      // Replace the current history entry so Back does not immediately reopen it.
      window.location.replace("/");
    } catch {
      setError("Could not sign out. Please try again.");
      setPending(false);
    }
  }

  return { submit, pending, error };
}
