export const PREMIUM_PRODUCTS = ["dossier", "psy5", "evolutionary"] as const;

export type PremiumProduct = (typeof PREMIUM_PRODUCTS)[number];

export const INDIVIDUAL_PRICE_CENTS = 400;
export const COMPLETE_DOSSIER_PRICE_CENTS = 1000;

export interface VerifiedIndividualPurchase {
  product: PremiumProduct;
  paidCents: number;
}

export interface CompleteDossierAccess {
  access: Record<PremiumProduct, boolean>;
  hasCompleteAccess: boolean;
  upgradeCreditCents: number;
  upgradePriceCents: number;
  remainingIndividualPriceCents: number;
}

/**
 * Pure access and pricing calculation.
 *
 * Purchase information must come from verified server-side
 * records, never from client-supplied payment claims.
 */
export function calculateCompleteDossierAccess(
  purchases: readonly VerifiedIndividualPurchase[],
  hasVerifiedPass = false,
): CompleteDossierAccess {
  const payments: Record<PremiumProduct, number | null> = {
    dossier: null,
    psy5: null,
    evolutionary: null,
  };

  for (const purchase of purchases) {
    const { product, paidCents } = purchase;

    if (!Number.isSafeInteger(paidCents) || paidCents < 0 || paidCents > INDIVIDUAL_PRICE_CENTS) {
      throw new Error("Invalid verified purchase amount.");
    }

    payments[product] = Math.max(payments[product] ?? 0, paidCents);
  }

  const access = {
    dossier: hasVerifiedPass || payments.dossier !== null,
    psy5: hasVerifiedPass || payments.psy5 !== null,
    evolutionary: hasVerifiedPass || payments.evolutionary !== null,
  };

  const hasCompleteAccess = PREMIUM_PRODUCTS.every((product) => access[product]);

  const upgradeCreditCents = Math.min(
    COMPLETE_DOSSIER_PRICE_CENTS,
    PREMIUM_PRODUCTS.reduce((total, product) => total + (payments[product] ?? 0), 0),
  );

  const remainingIndividualPriceCents =
    PREMIUM_PRODUCTS.filter((product) => !access[product]).length * INDIVIDUAL_PRICE_CENTS;

  const upgradePriceCents = hasCompleteAccess
    ? 0
    : Math.min(COMPLETE_DOSSIER_PRICE_CENTS - upgradeCreditCents, remainingIndividualPriceCents);

  return {
    access,
    hasCompleteAccess,
    upgradeCreditCents,
    upgradePriceCents,
    remainingIndividualPriceCents,
  };
}
