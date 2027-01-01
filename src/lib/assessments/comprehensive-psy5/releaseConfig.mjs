export function isAssessmentEnabled(env) {
  return (
    env.PSY5_ASSESSMENT_ENABLED === "true" &&
    env.PSY5_SOURCE_VERIFIED === "true" &&
    env.PSY5_INTEGRATION_VERIFIED === "true"
  );
}

export function isAssessmentPreviewEnabled(env) {
  return (
    env.VERCEL_ENV === "preview" &&
    (env.VERCEL_GIT_COMMIT_REF === "feat/comprehensive-psy5-inventory" ||
      env.VERCEL_GIT_COMMIT_REF === "fix/psy5-promotion-codes" ||
      env.VERCEL_GIT_COMMIT_REF === "feat/complete-dossier-pass" ||
      env.VERCEL_GIT_COMMIT_REF === "feat/wire-psy5-into-dossier-synthesis") &&
    env.PSY5_PREVIEW_TEST_ENABLED === "true" &&
    env.SUPABASE_URL === "https://umcpchdifhxhxvhnatxo.supabase.co" &&
    env.STRIPE_SECRET_KEY?.startsWith("sk_test_") === true &&
    env.STRIPE_PUBLISHABLE_KEY?.startsWith("pk_test_") === true
  );
}
