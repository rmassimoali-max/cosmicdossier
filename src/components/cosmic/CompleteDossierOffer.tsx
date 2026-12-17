import { Link } from "@tanstack/react-router";
import { Sparkles } from "lucide-react";

export function CompleteDossierOffer() {
  return (
    <article className="panel rounded-2xl border border-primary/60 p-6 sm:p-9">
      <div className="flex flex-wrap items-start justify-between gap-6">
        <div className="max-w-xl">
          <Sparkles aria-hidden="true" className="mb-3 size-6 text-primary" />
          <h2 className="font-display text-3xl text-gold">The Complete Dossier Pass</h2>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            Unlock your full Cosmic Dossier, Comprehensive PSY-5 Inventory, and Evolutionary
            Personality &amp; Clinical Distress Inventory with one purchase.
          </p>
        </div>
        <div>
          <p className="font-display text-4xl text-gold">$10</p>
          <p className="mt-1 text-xs text-muted-foreground">One-time purchase</p>
        </div>
      </div>
      <p className="mt-4 text-sm text-muted-foreground">
        Already purchased premium access? Eligible previous payments reduce your upgrade price.
      </p>
      <Link
        to="/pricing"
        className="mt-6 inline-flex min-h-11 items-center rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground"
      >
        Explore Complete Access →
      </Link>
    </article>
  );
}
