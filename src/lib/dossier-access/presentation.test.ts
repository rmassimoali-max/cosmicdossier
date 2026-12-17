import { describe, expect, test } from "bun:test";
import { calculateCompleteDossierAccess } from "../complete-dossier-access";
import {
  displayedPassPrice,
  productAccessPresentation,
  unlockedProductCount,
  verifiedAccess,
  type PremiumAccessSnapshot,
} from "./presentation";

describe("premium access presentation", () => {
  test("guests see normal individual and complete-pass pricing", () => {
    const snapshot: PremiumAccessSnapshot = { status: "guest" };
    expect(productAccessPresentation(snapshot, "psy5")).toBe("available");
    expect(displayedPassPrice(snapshot)).toBe(1000);
    expect(unlockedProductCount(snapshot)).toBe(0);
  });

  test("one owned product shows unlocked and the verified upgrade quote", () => {
    const snapshot: PremiumAccessSnapshot = {
      status: "ready",
      access: calculateCompleteDossierAccess([{ product: "psy5", paidCents: 400 }]),
    };
    expect(productAccessPresentation(snapshot, "psy5")).toBe("owned");
    expect(productAccessPresentation(snapshot, "evolutionary")).toBe("available");
    expect(productAccessPresentation(snapshot, "dossier")).toBe("available");
    expect(displayedPassPrice(snapshot)).toBe(600);
    expect(unlockedProductCount(snapshot)).toBe(1);
  });

  test("two individual purchases show the $2 upgrade", () => {
    const snapshot: PremiumAccessSnapshot = {
      status: "ready",
      access: calculateCompleteDossierAccess([
        { product: "psy5", paidCents: 400 },
        { product: "evolutionary", paidCents: 400 },
      ]),
    };
    expect(unlockedProductCount(snapshot)).toBe(2);
    expect(displayedPassPrice(snapshot)).toBe(200);
  });

  test("a verified pass displays all products as owned, with no further charge", () => {
    const snapshot: PremiumAccessSnapshot = {
      status: "ready",
      access: calculateCompleteDossierAccess([], true),
    };
    expect(productAccessPresentation(snapshot, "dossier")).toBe("owned");
    expect(productAccessPresentation(snapshot, "psy5")).toBe("owned");
    expect(productAccessPresentation(snapshot, "evolutionary")).toBe("owned");
    expect(unlockedProductCount(snapshot)).toBe(3);
    expect(verifiedAccess(snapshot)?.hasCompleteAccess).toBe(true);
    expect(displayedPassPrice(snapshot)).toBe(0);
  });

  test("loading or failed verification must not be presented as a sale", () => {
    expect(productAccessPresentation({ status: "loading" }, "psy5")).toBe("checking");
    expect(productAccessPresentation({ status: "error" }, "psy5")).toBe("unverified");
    expect(displayedPassPrice({ status: "loading" })).toBeNull();
    expect(displayedPassPrice({ status: "error" })).toBeNull();
    expect(verifiedAccess({ status: "error" })).toBeNull();
  });

  test("disabled complete-access feature retains legacy individual offers", () => {
    expect(productAccessPresentation({ status: "disabled" }, "psy5")).toBe("available");
    expect(displayedPassPrice({ status: "disabled" })).toBeNull();
  });
});
