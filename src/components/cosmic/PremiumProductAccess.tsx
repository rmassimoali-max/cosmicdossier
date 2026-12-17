import { CheckCircle2 } from "lucide-react";
import type { PremiumProduct } from "@/lib/complete-dossier-access";
import { usePremiumAccess } from "@/lib/dossier-access/presentation-context";
import { productAccessPresentation, verifiedAccess } from "@/lib/dossier-access/presentation";

export function PremiumProductAccess({
  product,
  large = false,
}: {
  product: PremiumProduct;
  large?: boolean;
}) {
  const snapshot = usePremiumAccess();
  const state = productAccessPresentation(snapshot, product);

  if (state === "owned") {
    return (
      <p className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1" data-premium-access="owned">
        <CheckCircle2 className="size-4 text-primary" aria-hidden="true" />
        <span className="font-semibold text-primary">Unlocked</span>
        <span className="text-xs text-muted-foreground">
          {verifiedAccess(snapshot)?.hasCompleteAccess
            ? "Included with your complete access"
            : "Included with your account"}
        </span>
      </p>
    );
  }

  if (state === "checking" || state === "unverified") {
    return (
      <p role="status" className="mt-4 text-xs text-muted-foreground">
        {state === "checking" ? "Checking access…" : "Open to check your access"}
      </p>
    );
  }

  return (
    <p className="mt-4 flex flex-wrap items-baseline gap-x-3 gap-y-1">
      <span className={large ? "font-display text-2xl text-gold" : "font-display text-gold"}>
        $4.00
      </span>
      <span className="text-xs text-muted-foreground">
        {product === "evolutionary" ? "One-time full report unlock" : "One-time assessment unlock"}
      </span>
    </p>
  );
}
