import { useEffect, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { getCompleteDossierAvailability } from "@/lib/dossier-access/access.functions";

export function CompleteDossierLink() {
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
      Compare all three premium unlocks — Complete Dossier Pass
    </a>
  );
}
