import { describe, expect, test } from "bun:test";
import { ANALYTICS_ORIGIN, analyticsPage } from "./analytics-policy";

describe("analytics eligibility", () => {
  test("approved public routes require consent and production origin", () => {
    expect(analyticsPage(ANALYTICS_ORIGIN, "/mbti/infj", "granted", true))
      .toBe(ANALYTICS_ORIGIN + "/mbti/infj");
    for (const consent of [null, "denied"] as const) {
      expect(analyticsPage(ANALYTICS_ORIGIN, "/", consent, true)).toBeNull();
    }
    expect(analyticsPage(ANALYTICS_ORIGIN, "/", "granted", false)).toBeNull();
    expect(analyticsPage("https://preview.vercel.app", "/", "granted", true)).toBeNull();
  });

  test("private, clinical and arbitrary paths are excluded", () => {
    for (const path of [
      "/input", "/report", "/account", "/dashboard", "/sign-in",
      "/auth/callback", "/assessment/mbti", "/tests/adhd-traits",
      "/personality-disorders/narcissistic", "/articles/unknown",
      "/mbti/unknown", "/?email=example@example.com", "/mbti/infj#result",
    ]) {
      expect(analyticsPage(ANALYTICS_ORIGIN, path, "granted", true)).toBeNull();
    }
  });
});
