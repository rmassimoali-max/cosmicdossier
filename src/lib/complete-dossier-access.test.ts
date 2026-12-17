import { describe, expect, test } from "bun:test";
import { calculateCompleteDossierAccess } from "./complete-dossier-access";

describe("Complete Dossier access", () => {
  test("new customer receives the standard $10 offer", () => {
    const result = calculateCompleteDossierAccess([]);

    expect(result.upgradePriceCents).toBe(1000);
    expect(result.hasCompleteAccess).toBe(false);
    expect(result.access).toEqual({
      dossier: false,
      psy5: false,
      evolutionary: false,
    });
  });

  test("one $4 purchase reduces upgrade price to $6", () => {
    const result = calculateCompleteDossierAccess([{ product: "psy5", paidCents: 400 }]);

    expect(result.access.psy5).toBe(true);
    expect(result.upgradePriceCents).toBe(600);
  });

  test("two $4 purchases reduce upgrade price to $2", () => {
    const result = calculateCompleteDossierAccess([
      { product: "psy5", paidCents: 400 },
      { product: "evolutionary", paidCents: 400 },
    ]);

    expect(result.upgradePriceCents).toBe(200);
  });

  test("owning all three products requires no further payment", () => {
    const result = calculateCompleteDossierAccess([
      { product: "psy5", paidCents: 400 },
      { product: "evolutionary", paidCents: 400 },
      { product: "dossier", paidCents: 400 },
    ]);

    expect(result.hasCompleteAccess).toBe(true);
    expect(result.upgradePriceCents).toBe(0);
  });

  test("verified complete pass unlocks every product", () => {
    const result = calculateCompleteDossierAccess([], true);

    expect(result.hasCompleteAccess).toBe(true);
    expect(result.upgradePriceCents).toBe(0);
    expect(result.access).toEqual({
      dossier: true,
      psy5: true,
      evolutionary: true,
    });
  });

  test("complimentary purchases retain access without monetary credit", () => {
    const result = calculateCompleteDossierAccess([{ product: "psy5", paidCents: 0 }]);

    expect(result.access.psy5).toBe(true);
    expect(result.upgradeCreditCents).toBe(0);
    expect(result.upgradePriceCents).toBe(800);
  });

  test("duplicate purchases do not inflate upgrade credit", () => {
    const result = calculateCompleteDossierAccess([
      { product: "psy5", paidCents: 400 },
      { product: "psy5", paidCents: 400 },
    ]);

    expect(result.upgradeCreditCents).toBe(400);
    expect(result.upgradePriceCents).toBe(600);
  });

  test("discounted purchases use the actual verified amount", () => {
    const result = calculateCompleteDossierAccess([{ product: "psy5", paidCents: 300 }]);

    expect(result.upgradeCreditCents).toBe(300);
    expect(result.upgradePriceCents).toBe(700);
  });

  test("invalid purchase amounts are rejected", () => {
    for (const paidCents of [-1, 401, 1.5, NaN]) {
      expect(() => calculateCompleteDossierAccess([{ product: "psy5", paidCents }])).toThrow();
    }
  });
});
