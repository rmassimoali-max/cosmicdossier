import { test } from "node:test";
import assert from "node:assert/strict";
import {
  isAssessmentEnabled,
  isAssessmentPreviewEnabled,
} from "../src/lib/assessments/comprehensive-psy5/releaseConfig.mjs";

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

const previewEnv = {
  VERCEL_ENV: "preview",
  VERCEL_GIT_COMMIT_REF: "feat/comprehensive-psy5-inventory",
  PSY5_PREVIEW_TEST_ENABLED: "true",
  SUPABASE_URL: "https://umcpchdifhxhxvhnatxo.supabase.co",
  STRIPE_SECRET_KEY: "sk_test_fixture",
  STRIPE_PUBLISHABLE_KEY: "pk_test_fixture",
};

test("isolated preview does not satisfy public release requirements", () => {
  assert.equal(isAssessmentPreviewEnabled(previewEnv), true);
  assert.equal(isAssessmentEnabled(previewEnv), false);
});

for (const key of Object.keys(previewEnv)) {
  test("preview rejects missing or invalid " + key, () => {
    const env = { ...previewEnv };
    delete env[key];
    assert.equal(isAssessmentPreviewEnabled(env), false);
    env[key] = "invalid";
    assert.equal(isAssessmentPreviewEnabled(env), false);
  });
}

test("preview rejects production and live payment keys", () => {
  assert.equal(isAssessmentPreviewEnabled({ ...previewEnv, VERCEL_ENV: "production" }), false);
  assert.equal(
    isAssessmentPreviewEnabled({ ...previewEnv, STRIPE_SECRET_KEY: "sk_live_fixture" }),
    false,
  );
  assert.equal(
    isAssessmentPreviewEnabled({ ...previewEnv, STRIPE_PUBLISHABLE_KEY: "pk_live_fixture" }),
    false,
  );
});

test("promotion-code preview retains sandbox restrictions", () => {
  const env = { ...previewEnv, VERCEL_GIT_COMMIT_REF: "fix/psy5-promotion-codes" };
  assert.equal(isAssessmentPreviewEnabled(env), true);
  assert.equal(isAssessmentEnabled(env), false);
  assert.equal(isAssessmentPreviewEnabled({ ...env, STRIPE_SECRET_KEY: "sk_live_fixture" }), false);
  assert.equal(
    isAssessmentPreviewEnabled({ ...env, SUPABASE_URL: "https://invalid.example" }),
    false,
  );
});

test("dossier-synthesis preview retains isolated test-account restrictions", () => {
  const env = { ...previewEnv, VERCEL_GIT_COMMIT_REF: "feat/wire-psy5-into-dossier-synthesis" };
  assert.equal(isAssessmentPreviewEnabled(env), true);
  assert.equal(isAssessmentEnabled(env), false);
  assert.equal(isAssessmentPreviewEnabled({ ...env, STRIPE_SECRET_KEY: "sk_live_fixture" }), false);
  assert.equal(
    isAssessmentPreviewEnabled({ ...env, SUPABASE_URL: "https://invalid.example" }),
    false,
  );
});
