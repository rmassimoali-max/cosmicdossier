export function isAssessmentEnabled(env) {
  return (
    env.PSY5_ASSESSMENT_ENABLED === "true" &&
    env.PSY5_SOURCE_VERIFIED === "true" &&
    env.PSY5_INTEGRATION_VERIFIED === "true"
  );
}
