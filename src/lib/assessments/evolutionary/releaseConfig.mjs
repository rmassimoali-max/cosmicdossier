export function isAssessmentEnabled(env) {
  return (
    env.EVOLUTIONARY_ASSESSMENT_ENABLED === "true" &&
    env.EVOLUTIONARY_INTEGRATION_VERIFIED === "true" &&
    env.VERCEL_ENV === "production"
  );
}
export function isAssessmentPreviewEnabled(env) {
  return (
    env.VERCEL_ENV === "preview" &&
    (env.VERCEL_GIT_COMMIT_REF === "feat/evolutionary-personality-inventory" ||
      env.VERCEL_GIT_COMMIT_REF === "feat/complete-dossier-pass") &&
    env.EVOLUTIONARY_PREVIEW_TEST_ENABLED === "true" &&
    env.SUPABASE_URL === "https://umcpchdifhxhxvhnatxo.supabase.co" &&
    env.STRIPE_SECRET_KEY?.startsWith("sk_test_") === true &&
    env.STRIPE_PUBLISHABLE_KEY?.startsWith("pk_test_") === true
  );
}
