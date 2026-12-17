import {
  isCompleteDossierAccessEnabled as completeDossier,
  isDossierAccessOriginAllowed,
} from "../src/lib/dossier-access/releaseConfig.mjs";
import { test } from "node:test";
import assert from "node:assert/strict";

import { isAssessmentPreviewEnabled as psy5 } from "../src/lib/assessments/comprehensive-psy5/releaseConfig.mjs";

import { isAssessmentPreviewEnabled as evolutionary } from "../src/lib/assessments/evolutionary/releaseConfig.mjs";

const env = {
  VERCEL_ENV: "preview",
  VERCEL_GIT_COMMIT_REF: "feat/complete-dossier-pass",
  PSY5_PREVIEW_TEST_ENABLED: "true",
  EVOLUTIONARY_PREVIEW_TEST_ENABLED: "true",
  SUPABASE_URL: "https://umcpchdifhxhxvhnatxo.supabase.co",
  STRIPE_SECRET_KEY: "sk_test_fixture",
  STRIPE_PUBLISHABLE_KEY: "pk_test_fixture",
};

test("Complete Dossier preview permits both premium assessments", () => {
  assert.equal(psy5(env), true);
  assert.equal(evolutionary(env), true);
});

for (const [key, value] of [
  ["VERCEL_ENV", "production"],
  ["VERCEL_GIT_COMMIT_REF", "main"],
  ["SUPABASE_URL", "https://invalid.example"],
  ["STRIPE_SECRET_KEY", "sk_live_fixture"],
  ["STRIPE_PUBLISHABLE_KEY", "pk_live_fixture"],
]) {
  test(`Both previews reject invalid ${key}`, () => {
    const invalid = { ...env, [key]: value };
    assert.equal(psy5(invalid), false);
    assert.equal(evolutionary(invalid), false);
  });
}

test("Each premium assessment retains its own preview flag", () => {
  assert.equal(psy5({ ...env, PSY5_PREVIEW_TEST_ENABLED: "false" }), false);
  assert.equal(evolutionary({ ...env, EVOLUTIONARY_PREVIEW_TEST_ENABLED: "false" }), false);
});

test("Complete Dossier access requires its independent release flag", () => {
  assert.equal(completeDossier(env), false);

  const enabled = { ...env, COMPLETE_DOSSIER_ENABLED: "true" };
  assert.equal(completeDossier(enabled), true);
  assert.equal(completeDossier({ ...enabled, STRIPE_SECRET_KEY: "sk_live_fixture" }), false);
  assert.equal(completeDossier({ ...enabled, VERCEL_GIT_COMMIT_REF: "main" }), false);
  assert.equal(completeDossier({ ...enabled, SUPABASE_URL: "https://invalid.example" }), false);
});

test("Production access requires the correct database and live Stripe keys", () => {
  const production = {
    COMPLETE_DOSSIER_ENABLED: "true",
    VERCEL_ENV: "production",
    SUPABASE_URL: "https://hbxvkmxxvokiwwyythvh.supabase.co",
    STRIPE_SECRET_KEY: "sk_live_fixture",
    STRIPE_PUBLISHABLE_KEY: "pk_live_fixture",
  };

  assert.equal(completeDossier(production), true);
  assert.equal(completeDossier({ ...production, SUPABASE_URL: env.SUPABASE_URL }), false);
  assert.equal(completeDossier({ ...production, STRIPE_SECRET_KEY: "sk_test_fixture" }), false);
});

test("only the exact deployment and branch preview origins are accepted", () => {
  const preview = {
    ...env,
    VERCEL_URL: "cosmicdossier-preview.vercel.app",
    VERCEL_BRANCH_URL: "cosmicdossier-git-feat-complete-dossier-pass-cosmicdossier.vercel.app",
  };

  assert.equal(isDossierAccessOriginAllowed(preview, "https://" + preview.VERCEL_URL), true);
  assert.equal(isDossierAccessOriginAllowed(preview, "https://" + preview.VERCEL_BRANCH_URL), true);
  assert.equal(isDossierAccessOriginAllowed(preview, "https://an-unrelated.vercel.app"), false);
  assert.equal(
    isDossierAccessOriginAllowed(preview, "https://" + preview.VERCEL_BRANCH_URL + ".evil.test"),
    false,
  );
  assert.equal(isDossierAccessOriginAllowed(preview, undefined), false);
  assert.equal(
    isDossierAccessOriginAllowed(
      { ...preview, VERCEL_GIT_COMMIT_REF: "another-branch" },
      "https://" + preview.VERCEL_BRANCH_URL,
    ),
    false,
  );
});

test("production does not accept a preview origin", () => {
  const production = {
    VERCEL_ENV: "production",
    VERCEL_BRANCH_URL: "cosmicdossier-preview.vercel.app",
  };

  assert.equal(isDossierAccessOriginAllowed(production, "https://www.cosmicdossier.com"), true);
  assert.equal(
    isDossierAccessOriginAllowed(production, "https://" + production.VERCEL_BRANCH_URL),
    false,
  );
});
