import { describe, test } from "node:test";
import assert from "node:assert/strict";
import { ANALYTICS_ORIGIN, analyticsPage } from "./analytics-policy";

describe("analytics eligibility", () => {
  test("approved public routes require consent and production origin", () => {
    assert.equal(
      analyticsPage(ANALYTICS_ORIGIN, "/mbti/infj", "granted", true),
      ANALYTICS_ORIGIN + "/mbti/infj",
    );
    for (const consent of [null, "denied"] as const) {
      assert.equal(analyticsPage(ANALYTICS_ORIGIN, "/", consent, true), null);
    }
    assert.equal(analyticsPage(ANALYTICS_ORIGIN, "/", "granted", false), null);
    assert.equal(analyticsPage("https://preview.vercel.app", "/", "granted", true), null);
  });

  test("private, clinical and arbitrary paths are excluded", () => {
    for (const path of [
      "/input",
      "/report",
      "/account",
      "/dashboard",
      "/sign-in",
      "/auth/callback",
      "/assessment/mbti",
      "/tests/adhd-traits",
      "/personality-disorders/narcissistic",
      "/articles/unknown",
      "/mbti/unknown",
      "/?email=example@example.com",
      "/mbti/infj?email=example@example.com",
      "/mbti/infj#result",
    ]) {
      assert.equal(analyticsPage(ANALYTICS_ORIGIN, path, "granted", true), null);
    }
  });
});
