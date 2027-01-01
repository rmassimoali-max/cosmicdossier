import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { getCookie, setResponseHeader } from "@tanstack/react-start/server";

const revision = z.object({ revision: z.number().int().positive().max(2147483646) });
const progress = revision.extend({
  pageIndex: z.number().int().min(0).max(11),
  responses: z
    .record(z.string().regex(/^[ABV][0-9]{2}$/), z.number().int().min(1).max(5))
    .refine((value) => Object.keys(value).length <= 120),
});
async function context() {
  const payment = await import("./payment.server");
  payment.requireAssessmentEnabled();
  payment.requireAssessmentOrigin();
  const userId = await payment.requireAssessmentAccount();
  const storage = await import("./storage.server");
  return { payment, storage, userId };
}
export const evolutionaryAvailability = createServerFn({ method: "GET" }).handler(async () => {
  const config = await import("./releaseConfig.mjs");
  return {
    available:
      config.isAssessmentEnabled(process.env) || config.isAssessmentPreviewEnabled(process.env),
    indexable: config.isAssessmentEnabled(process.env),
  };
});
export const beginEvolutionary = createServerFn({ method: "POST" }).handler(async () => {
  const { storage, userId } = await context();
  const attempt = await storage.beginAttempt(userId);
  const { getOrderedInventoryItems, LIKERT_OPTIONS } =
    await import("../../../data/evolutionaryInventory120");
  return {
    attempt: storage.publicAttempt(attempt),
    questions: getOrderedInventoryItems().map(({ id, text }) => ({ id, text })),
    options: LIKERT_OPTIONS,
  };
});
export const saveEvolutionary = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => progress.parse(input))
  .handler(async ({ data }) => {
    const { storage, userId } = await context();
    return storage.saveAttempt(userId, data.revision, data.pageIndex, data.responses);
  });
export const finishEvolutionary = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => revision.parse(input))
  .handler(async ({ data }) => {
    const { storage, userId } = await context();
    await storage.submitAttempt(userId, data.revision);
    return storage.readReport(userId);
  });
export const evolutionaryReport = createServerFn({ method: "POST" }).handler(async () => {
  const { storage, userId } = await context();
  return storage.readReport(userId);
});
export const startEvolutionaryCheckout = createServerFn({ method: "POST" }).handler(async () => {
  const { storage, payment, userId } = await context();
  const report = await storage.readReport(userId);
  if (!report) throw new Error("Complete the assessment first.");
  if (report.verificationUnavailable)
    throw new Error("Payment verification unavailable. Retry later.");
  if (report.paid) return { alreadyPaid: true as const };
  const publishableKey = process.env["STRIPE_PUBLISHABLE_KEY"];
  const secret = process.env["STRIPE_SECRET_KEY"];
  if (
    !publishableKey ||
    !secret ||
    !/^pk_(test|live)_/.test(publishableKey) ||
    publishableKey.startsWith("pk_live_") !== secret.startsWith("sk_live_")
  )
    throw new Error("Checkout unavailable.");
  const previous = await storage.latestPendingSession(userId);
  const existing = await storage.findOpenCheckout(userId);
  if (existing) return { alreadyPaid: false as const, publishableKey, ...existing };
  if (await storage.findPaidSession(userId)) return { alreadyPaid: true as const };
  const checkout = await payment.createAssessmentCheckout(userId, previous);
  await storage.rememberPendingCheckout(userId, checkout.sessionId);
  return { alreadyPaid: false as const, publishableKey, ...checkout };
});
export const confirmEvolutionaryCheckout = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) =>
    z
      .object({
        sessionId: z
          .string()
          .regex(/^cs_(test|live)_[A-Za-z0-9]+$/)
          .max(255),
      })
      .parse(input),
  )
  .handler(async ({ data }) => {
    const { storage, userId } = await context();
    await storage.recordPurchase(userId, data.sessionId);
    return storage.readReport(userId);
  });

export const evolutionaryStatus = createServerFn({ method: "POST" }).handler(async () => {
  const { storage, userId } = await context();
  return storage.readAssessmentStatus(userId);
});

/** Only the signed-in account's completed, payment-verified score summary. */
export const getEvolutionaryDossierSummary = createServerFn({ method: "POST" }).handler(
  async () => {
    setResponseHeader("Cache-Control", "private, no-store");
    const { isAssessmentEnabled, isAssessmentPreviewEnabled } = await import("./releaseConfig.mjs");
    if (!isAssessmentEnabled(process.env) && !isAssessmentPreviewEnabled(process.env)) return null;
    if (!getCookie("cd_auth_access") || getCookie("cd_auth_recovery")) return null;
    const { storage, userId } = await context();
    return storage.loadDossierSummary(userId);
  },
);
