import { useEffect, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { getPsy5DossierSummary } from "./assessments/comprehensive-psy5/assessment.functions";
import type { Psy5Summary } from "./assessments/comprehensive-psy5/dossier-summary";

type State =
  { status: "loading" | "error"; summary: null } | { status: "ready"; summary: Psy5Summary | null };

/** Paid data is scoped to this report mount, never localStorage or the shared dossier cache. */
export function usePsy5DossierSummary(unlocked: boolean) {
  const load = useServerFn(getPsy5DossierSummary);
  const [state, setState] = useState<State>({ status: "loading", summary: null });

  useEffect(() => {
    if (!unlocked) {
      setState({ status: "loading", summary: null });
      return;
    }
    let active = true;
    let revision = 0;
    const check = async () => {
      const current = ++revision;
      setState({ status: "loading", summary: null });
      try {
        const summary = await load();
        if (active && revision === current) setState({ status: "ready", summary });
      } catch {
        if (active && revision === current) setState({ status: "error", summary: null });
      }
    };
    const refresh = () => void check();
    const onStorage = (event: StorageEvent) => {
      if (event.key === "cosmic-dossier:access-event" || event.key === null) refresh();
    };
    refresh();
    window.addEventListener("cosmic-unlock", refresh);
    window.addEventListener("focus", refresh);
    window.addEventListener("storage", onStorage);
    return () => {
      active = false;
      window.removeEventListener("cosmic-unlock", refresh);
      window.removeEventListener("focus", refresh);
      window.removeEventListener("storage", onStorage);
    };
  }, [unlocked, load]);

  return unlocked ? state : { status: "loading" as const, summary: null };
}
