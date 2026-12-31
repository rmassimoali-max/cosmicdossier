/// <reference types="bun" />
import { describe, expect, test } from "bun:test";
import {
  evolutionaryAssessmentPath,
  evolutionarySignInPath,
  signInDestination,
} from "./sign-in-destination";

describe("sign-in continuation", () => {
  test("returns evolutionary assessment visitors to the inventory", () => {
    const next = new URL(evolutionarySignInPath, "https://www.cosmicdossier.com").searchParams.get(
      "next",
    );
    expect(signInDestination(next)).toBe(evolutionaryAssessmentPath);
  });
  test("preserves pricing and dashboard defaults", () => {
    expect(signInDestination("pricing")).toBe("/pricing");
    expect(signInDestination(null)).toBe("/dashboard");
  });
  test("rejects arbitrary URLs and paths", () => {
    for (const value of ["https://example.test", "//example.test", "/account", "unknown"])
      expect(signInDestination(value)).toBe("/dashboard");
  });
});
