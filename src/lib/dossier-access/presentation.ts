import {
  COMPLETE_DOSSIER_PRICE_CENTS,
  PREMIUM_PRODUCTS,
  type CompleteDossierAccess,
  type PremiumProduct,
} from "../complete-dossier-access";

/** UI-only snapshot. Never use it to authorize a report, checkout or download. */
export type PremiumAccessSnapshot =
  | { status: "loading" | "guest" | "disabled" | "error" }
  | { status: "ready"; access: CompleteDossierAccess };

export function verifiedAccess(snapshot: PremiumAccessSnapshot) {
  return snapshot.status === "ready" ? snapshot.access : null;
}

export function unlockedProductCount(snapshot: PremiumAccessSnapshot) {
  const access = verifiedAccess(snapshot);
  return access ? PREMIUM_PRODUCTS.filter((product) => access.access[product]).length : 0;
}

export function productAccessPresentation(
  snapshot: PremiumAccessSnapshot,
  product: PremiumProduct,
) {
  if (snapshot.status === "loading") return "checking";
  if (snapshot.status === "error") return "unverified";
  return verifiedAccess(snapshot)?.access[product] ? "owned" : "available";
}

export function displayedPassPrice(snapshot: PremiumAccessSnapshot): number | null {
  if (snapshot.status === "ready") return snapshot.access.upgradePriceCents;
  if (snapshot.status === "guest") return COMPLETE_DOSSIER_PRICE_CENTS;
  return null;
}

export function displayDollars(cents: number) {
  return (cents / 100).toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  });
}
