import { test } from "node:test";
import assert from "node:assert/strict";
import { isAssessmentEnabled } from "../src/lib/assessments/comprehensive-psy5/releaseConfig.mjs";

const keys = ["PSY5_ASSESSMENT_ENABLED", "PSY5_SOURCE_VERIFIED", "PSY5_INTEGRATION_VERIFIED"];
for (let mask = 0; mask < 8; mask++) {
  test("release flags mask " + mask, () => {
    const env = Object.fromEntries(keys.map((key, i) => [key, mask & (1 << i) ? "true" : "false"]));
    assert.equal(isAssessmentEnabled(env), mask === 7);
  });
}
test("missing or malformed flags fail closed", () => {
  assert.equal(isAssessmentEnabled({}), false);
  for (const key of keys) {
    const env = Object.fromEntries(keys.map((k) => [k, "true"]));
    delete env[key];
    assert.equal(isAssessmentEnabled(env), false);
    env[key] = "TRUE";
    assert.equal(isAssessmentEnabled(env), false);
  }
});
