import { Link } from "@tanstack/react-router";
import { CheckCircle2, Sparkles } from "lucide-react";
import { usePremiumAccess } from "@/lib/dossier-access/presentation-context";
import {
  displayedPassPrice,
  displayDollars,
  unlockedProductCount,
  verifiedAccess,
} from "@/lib/dossier-access/presentation";

export function CompleteDossierOffer() {
  const snapshot = usePremiumAccess();
  const access = verifiedAccess(snapshot);
  const complete = access?.hasCompleteAccess === true;
  const ownedCount = unlockedProductCount(snapshot);
  const price = displayedPassPrice(snapshot);

  return (
    <article className="panel rounded-2xl border border-primary/60 p-6 sm:p-9">
      <div className="flex flex-wrap items-start justify-between gap-6">
        <div className="max-w-xl">
          {complete ? (
            <CheckCircle2 aria-hidden="true" className="mb-3 size-6 text-primary" />
          ) : (
            <Sparkles aria-hidden="true" className="mb-3 size-6 text-primary" />
          )}
          <h2 className="font-display text-3xl text-gold">
            {complete ? "Your Complete Dossier access" : "The Complete Dossier Pass"}
          </h2>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            {complete
              ? "Your full Cosmic Dossier, Comprehensive PSY-5 Inventory, and Evolutionary Personality & Clinical Distress Inventory are unlocked on your account."
              : "Unlock your full Cosmic Dossier, Comprehensive PSY-5 Inventory, and Evolutionary Personality & Clinical Distress Inventory with one purchase."}
          </p>
        </div>
        <div>
          {complete ? (
            <p className="font-display text-2xl text-gold" data-premium-access="complete">
              Complete access active
            </p>
          ) : price !== null ? (
            <>
              <p className="font-display text-4xl text-gold">{displayDollars(price)}</p>
              <p className="mt-1 text-xs text-muted-foreground">
                {ownedCount > 0 ? "Your upgrade price" : "One-time purchase"}
              </p>
            </>
          ) : (
            <p role="status" className="text-sm text-muted-foreground">
              {snapshot.status === "loading" ? "Checking access…" : "Check your account access"}
            </p>
          )}
        </div>
      </div>
      {!complete && (
        <p className="mt-4 text-sm text-muted-foreground">
          {ownedCount > 0
            ? `${ownedCount} of 3 premium products unlocked. Your quote reflects eligible previous payments and remaining products.`
            : "Already purchased premium access? Eligible previous payments reduce your upgrade price."}
        </p>
      )}
      <Link
        to={complete ? "/dashboard" : "/pricing"}
        className="mt-6 inline-flex min-h-11 items-center rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground"
      >
        {complete
          ? "Open My Dashboard →"
          : ownedCount > 0
            ? "View My Upgrade →"
            : price === null
              ? "Check My Access →"
              : "Explore Complete Access →"}
      </Link>
    </article>
  );
}
