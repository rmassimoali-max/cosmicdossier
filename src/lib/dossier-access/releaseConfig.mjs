import {
  isAssessmentEnabled as psy5Public,
  isAssessmentPreviewEnabled as psy5Preview,
} from "../assessments/comprehensive-psy5/releaseConfig.mjs";

import { isAssessmentPreviewEnabled as evolutionaryPreview } from "../assessments/evolutionary/releaseConfig.mjs";

export function isCompleteDossierAccessEnabled(env) {
  if (env.COMPLETE_DOSSIER_ENABLED !== "true") return false;

  if (env.VERCEL_ENV === "preview") {
    return (
      env.VERCEL_GIT_COMMIT_REF === "feat/complete-dossier-pass" &&
      !psy5Public(env) &&
      psy5Preview(env) &&
      evolutionaryPreview(env)
    );
  }

  if (env.VERCEL_ENV === "production") {
    return (
      env.SUPABASE_URL === "https://hbxvkmxxvokiwwyythvh.supabase.co" &&
      env.STRIPE_SECRET_KEY?.startsWith("sk_live_") === true &&
      env.STRIPE_PUBLISHABLE_KEY?.startsWith("pk_live_") === true
    );
  }

  return false;
}

/** Trust the exact Vercel deployment and branch alias in the isolated preview only. */
export function isDossierAccessOriginAllowed(env, origin) {
  if (!origin) return false;

  if (env.VERCEL_ENV === "preview") {
    if (env.VERCEL_GIT_COMMIT_REF !== "feat/complete-dossier-pass") return false;

    return [env.VERCEL_URL, env.VERCEL_BRANCH_URL].some(
      (host) => host && origin === `https://${host}`,
    );
  }

  if (env.NODE_ENV === "development") return origin === "http://localhost:8080";

  return origin === "https://www.cosmicdossier.com";
}
