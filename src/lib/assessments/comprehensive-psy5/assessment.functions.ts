import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { getCookie, setResponseHeader } from "@tanstack/react-start/server";

const attempt = z.object({ id: z.string().uuid() });
const revision = attempt.extend({ revision: z.number().int().positive().max(2147483646) });
const page = z.number().int().min(0).max(11);
const session = z.object({
  sessionId: z
    .string()
    .regex(/^cs_(test|live)_[A-Za-z0-9]+$/)
    .max(255),
});
const progress = revision.extend({
  pageIndex: page,
  responses: z
    .record(
      z.string().regex(/^(cat_pd_[0-9]{3}|validity_v1_0[1-4])$/),
      z.number().int().min(1).max(5),
    )
    .refine((value) => Object.keys(value).length <= 220),
});

async function context() {
  const payment = await import("./payment.server");
  payment.requireAssessmentEnabled();
  payment.requireAssessmentOrigin();
  const userId = await payment.requireAssessmentAccount();
  const storage = await import("./storage.server");
  return { userId, payment, storage };
}

export const assessmentAvailability = createServerFn({ method: "GET" }).handler(async () => {
  const { isAssessmentEnabled, isAssessmentPreviewEnabled } = await import("./releaseConfig.mjs");
  return {
    available: isAssessmentEnabled(process.env) || isAssessmentPreviewEnabled(process.env),
    indexable: isAssessmentEnabled(process.env) && process.env["VERCEL_ENV"] === "production",
  };
});

export const assessmentStatus = createServerFn({ method: "POST" }).handler(async () => {
  const { userId, storage } = await context();
  const paid = await storage.findPaidSession(userId);
  return {
    paid: Boolean(paid),
    userId,
    attempt: paid ? await storage.loadLatestAttempt(userId) : null,
  };
});

/** A report-only read of the current account's most recent completed, paid PSY-5 result. */
export const getPsy5DossierSummary = createServerFn({ method: "POST" }).handler(async () => {
  setResponseHeader("Cache-Control", "private, no-store");
  const { isAssessmentEnabled, isAssessmentPreviewEnabled } = await import("./releaseConfig.mjs");
  if (!isAssessmentEnabled(process.env) && !isAssessmentPreviewEnabled(process.env)) return null;
  if (!getCookie("cd_auth_access") || getCookie("cd_auth_recovery")) return null;
  const { userId, storage } = await context();
  const result = await storage.loadDossierResult(userId);
  if (!result) return null;
  const { summarizePsy5Result } = await import("./dossier-summary");
  return summarizePsy5Result(result);
});

export const startAssessmentCheckout = createServerFn({ method: "POST" }).handler(async () => {
  const { userId, payment, storage } = await context();
  if (await storage.findPaidSession(userId)) return { alreadyPaid: true as const };
  const publishableKey = process.env["STRIPE_PUBLISHABLE_KEY"];
  if (!publishableKey || !/^pk_(test|live)_/.test(publishableKey))
    throw new Error("Checkout unavailable.");
  const previousSession = await storage.latestPendingSession(userId);
  const existing = await storage.findOpenCheckout(userId);
  if (existing) return { alreadyPaid: false as const, publishableKey, ...existing };
  if (await storage.findPaidSession(userId)) return { alreadyPaid: true as const };
  const checkout = await payment.createAssessmentCheckout(userId, previousSession);
  await storage.rememberPendingCheckout(userId, checkout.sessionId);
  return { alreadyPaid: false as const, publishableKey, ...checkout };
});

export const confirmAssessmentCheckout = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => session.parse(input))
  .handler(async ({ data }) => {
    const { userId, storage } = await context();
    await storage.recordPurchase(userId, data.sessionId);
    return { paid: true };
  });

export const beginAssessment = createServerFn({ method: "POST" }).handler(async () => {
  const { userId, storage } = await context();
  return storage.beginAttempt(userId);
});

export const getAssessmentQuestions = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => attempt.extend({ pageIndex: page }).parse(input))
  .handler(async ({ data }) => {
    const { userId, storage } = await context();
    return storage.loadQuestionPage(userId, data.id, data.pageIndex);
  });

export const saveAssessment = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => progress.parse(input))
  .handler(async ({ data }) => {
    const { userId, storage } = await context();
    return storage.saveAttempt(userId, data.id, data.revision, data.pageIndex, data.responses);
  });

export const finishAssessment = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => revision.parse(input))
  .handler(async ({ data }) => {
    const { userId, storage } = await context();
    return storage.submitAttempt(userId, data.id, data.revision);
  });
