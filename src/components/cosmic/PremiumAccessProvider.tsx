import { useEffect, useState, type ReactNode } from "react";
import { useServerFn } from "@tanstack/react-start";
import { getPremiumAccessDisplay } from "@/lib/dossier-access/access.functions";
import { PremiumAccessContext } from "@/lib/dossier-access/presentation-context";
import type { PremiumAccessSnapshot } from "@/lib/dossier-access/presentation";

export function PremiumAccessProvider({ children }: { children: ReactNode }) {
  const readAccess = useServerFn(getPremiumAccessDisplay);
  const [snapshot, setSnapshot] = useState<PremiumAccessSnapshot>({ status: "loading" });

  useEffect(() => {
    let active = true;
    let revision = 0;
    let timer: number | undefined;

    const refresh = () => {
      const current = ++revision;
      // Drop any stale ownership immediately when the account or purchase state may change.
      setSnapshot({ status: "loading" });
      window.clearTimeout(timer);
      // SiteNav, checkout confirmation, focus and storage can fire together.
      timer = window.setTimeout(() => {
        void readAccess()
          .then((result) => {
            if (active && revision === current) setSnapshot(result);
          })
          .catch(() => {
            if (active && revision === current) setSnapshot({ status: "error" });
          });
      }, 75);
    };

    const onStorage = (event: StorageEvent) => {
      if (
        event.key === null ||
        event.key === "cosmic-dossier:access-event" ||
        event.key === "cosmic-dossier:stripe-session"
      ) {
        refresh();
      }
    };

    refresh();
    window.addEventListener("cosmic-unlock", refresh);
    window.addEventListener("storage", onStorage);
    window.addEventListener("focus", refresh);

    return () => {
      active = false;
      revision++;
      window.clearTimeout(timer);
      window.removeEventListener("cosmic-unlock", refresh);
      window.removeEventListener("storage", onStorage);
      window.removeEventListener("focus", refresh);
    };
  }, [readAccess]);

  return <PremiumAccessContext.Provider value={snapshot}>{children}</PremiumAccessContext.Provider>;
}
