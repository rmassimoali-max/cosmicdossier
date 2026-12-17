import { useEffect, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { getCompleteDossierAvailability } from "@/lib/dossier-access/access.functions";
import { usePremiumAccess } from "@/lib/dossier-access/presentation-context";
import {
  displayedPassPrice,
  displayDollars,
  unlockedProductCount,
  verifiedAccess,
} from "@/lib/dossier-access/presentation";

export function CompleteDossierLink() {
  const snapshot = usePremiumAccess();
  const price = displayedPassPrice(snapshot);
  const complete = verifiedAccess(snapshot)?.hasCompleteAccess === true;
  const ownedCount = unlockedProductCount(snapshot);
  const getAvailability = useServerFn(getCompleteDossierAvailability);
  const [available, setAvailable] = useState(false);

  useEffect(() => {
    let active = true;

    void getAvailability()
      .then((result) => {
        if (active) setAvailable(result.available);
      })
      .catch(() => {
        if (active) setAvailable(false);
      });

    return () => {
      active = false;
    };
  }, [getAvailability]);

  if (!available) return null;

  return (
    <a href="/pricing" className="block text-sm text-primary underline">
      {complete
        ? "Manage your unlocked premium access"
        : ownedCount > 0 && price !== null
          ? `Your Complete Dossier upgrade — ${displayDollars(price)}`
          : "Compare all three premium unlocks — Complete Dossier Pass"}
    </a>
  );
}
