import { isCompleteDossierAccessEnabled, isDossierAccessOriginAllowed } from "./releaseConfig.mjs";
import { createServerFn } from "@tanstack/react-start";
import { getCookie, getRequestHeader } from "@tanstack/react-start/server";
import { z } from "zod";
import { startDossierCheckout, confirmDossierCheckout } from "./checkout.server";
import { readSupabasePublicConfig } from "../supabase-config";
import {
  claimLegacyDossierPurchase,
  readAccountDossierAccess,
  readAccountDossierUnlock,
} from "./access.server";

function requireAccessEnabled() {
  if (!isCompleteDossierAccessEnabled(process.env))
    throw new Error("Complete Dossier access is not available yet.");
}

function requireOrigin() {
  const origin = getRequestHeader("origin");

  if (!isDossierAccessOriginAllowed(process.env, origin))
    throw new Error("Invalid request origin.");
}

async function requireAccount() {
  const config = readSupabasePublicConfig(process.env);
  const token = getCookie("cd_auth_access");

  if (getCookie("cd_auth_recovery")) throw new Error("Please sign in again.");

  if (!config || !token) throw new Error("Please sign in.");

  const response = await fetch(new URL("/auth/v1/user", config.url), {
    headers: {
      apikey: config.publishableKey,
      Authorization: "Bearer " + token,
    },
    cache: "no-store",
    redirect: "error",
  });

  if (!response.ok) throw new Error("Please sign in again.");

  const account = z
    .object({
      id: z.string().uuid(),
      email: z.string().email().nullish(),
      email_confirmed_at: z.string().nullish(),
      is_anonymous: z.boolean().optional(),
    })
    .parse(await response.json());

  if (account.is_anonymous) throw new Error("Please sign in.");

  return {
    userId: account.id,
    confirmedEmail:
      account.email_confirmed_at && account.email ? account.email.trim().toLowerCase() : null,
  };
}

export const getCompleteDossierAccess = createServerFn({
  method: "POST",
}).handler(async () => {
  requireAccessEnabled();
  requireOrigin();

  const account = await requireAccount();

  return readAccountDossierAccess(account.userId);
});

/** Account-scoped display information; checkout and report gates verify independently. */
export const getPremiumAccessDisplay = createServerFn({
  method: "POST",
}).handler(async () => {
  if (!isCompleteDossierAccessEnabled(process.env)) return { status: "disabled" as const };

  requireOrigin();

  if (!getCookie("cd_auth_access") || getCookie("cd_auth_recovery"))
    return { status: "guest" as const };

  const account = await requireAccount();
  return { status: "ready" as const, access: await readAccountDossierAccess(account.userId) };
});

export const restoreLegacyDossierPurchase = createServerFn({
  method: "POST",
})
  .inputValidator((input: unknown) =>
    z
      .object({
        sessionId: z.string().regex(/^cs_(test|live)_[A-Za-z0-9]+$/),
      })
      .parse(input),
  )
  .handler(async ({ data }) => {
    requireAccessEnabled();
    requireOrigin();

    const account = await requireAccount();

    return claimLegacyDossierPurchase(account.userId, account.confirmedEmail, data.sessionId);
  });

export const startCompleteDossierCheckout = createServerFn({
  method: "POST",
})
  .inputValidator((input: unknown) =>
    z
      .object({
        product: z.enum(["dossier", "complete-pass"]),
      })
      .parse(input),
  )
  .handler(async ({ data }) => {
    requireAccessEnabled();
    requireOrigin();

    const account = await requireAccount();

    if (data.product === "complete-pass" && !(await premiumProductsAvailable()))
      throw new Error("The Complete Dossier Pass is temporarily unavailable.");

    return startDossierCheckout(account.userId, data.product);
  });

export const confirmCompleteDossierCheckout = createServerFn({
  method: "POST",
})
  .inputValidator((input: unknown) =>
    z
      .object({
        sessionId: z.string().regex(/^cs_(test|live)_[A-Za-z0-9]+$/),
      })
      .parse(input),
  )
  .handler(async ({ data }) => {
    requireAccessEnabled();
    requireOrigin();

    const account = await requireAccount();

    return confirmDossierCheckout(account.userId, data.sessionId);
  });

export const getAccountDossierUnlock = createServerFn({
  method: "POST",
}).handler(async () => {
  if (!isCompleteDossierAccessEnabled(process.env)) return { unlocked: false };

  requireOrigin();

  if (!getCookie("cd_auth_access") || getCookie("cd_auth_recovery")) return { unlocked: false };

  const account = await requireAccount();

  return {
    unlocked: await readAccountDossierUnlock(account.userId),
  };
});

async function premiumProductsAvailable() {
  const [psy5, evolutionary] = await Promise.all([
    import("../assessments/comprehensive-psy5/releaseConfig.mjs"),
    import("../assessments/evolutionary/releaseConfig.mjs"),
  ]);

  return (
    (psy5.isAssessmentEnabled(process.env) || psy5.isAssessmentPreviewEnabled(process.env)) &&
    (evolutionary.isAssessmentEnabled(process.env) ||
      evolutionary.isAssessmentPreviewEnabled(process.env))
  );
}

export const getCompleteDossierAvailability = createServerFn({
  method: "GET",
}).handler(async () => {
  const available =
    isCompleteDossierAccessEnabled(process.env) && (await premiumProductsAvailable());

  return {
    available,
    indexable: available && process.env["VERCEL_ENV"] === "production",
  };
});
