import { afterEach, beforeEach, describe, expect, test } from "bun:test";
import { submitContact } from "./contact.server";

const valid = {
  email: "visitor@example.com",
  category: "general",
  message: "A test inquiry for support.",
  website: "",
  token: "test-token",
};
const originalFetch = globalThis.fetch;
const oldSecret = process.env.TURNSTILE_SECRET_KEY;
const oldKey = process.env.CONTACT_RESEND_API_KEY;
const oldVercelEnv = process.env.VERCEL_ENV;
const previewHostname = "cosmicdossier-git-feat-trust-support-pages-cosmicdossier.vercel.app";
let calls;
let verification;
let deliveryStatus;
let notificationStatus;
beforeEach(() => {
  process.env.TURNSTILE_SECRET_KEY = "mock-secret";
  process.env.CONTACT_RESEND_API_KEY = "mock-key";
  delete process.env.VERCEL_ENV;
  calls = [];
  verification = { success: true, hostname: "www.cosmicdossier.com", action: "contact" };
  deliveryStatus = 200;
  notificationStatus = 200;
  globalThis.fetch = async (url, options) => {
    calls.push({ url, options });
    if (calls.length === 1) return Response.json(verification);
    return Response.json({}, { status: calls.length === 2 ? deliveryStatus : notificationStatus });
  };
});
afterEach(() => {
  globalThis.fetch = originalFetch;
  if (oldVercelEnv === undefined) delete process.env.VERCEL_ENV;
  else process.env.VERCEL_ENV = oldVercelEnv;
  if (oldSecret === undefined) delete process.env.TURNSTILE_SECRET_KEY;
  else process.env.TURNSTILE_SECRET_KEY = oldSecret;
  if (oldKey === undefined) delete process.env.CONTACT_RESEND_API_KEY;
  else process.env.CONTACT_RESEND_API_KEY = oldKey;
});
describe("contact security", () => {
  for (const [name, input] of [
    ["missing token", { token: "" }],
    ["invalid email", { email: "invalid" }],
    ["oversized message", { message: "x".repeat(3001) }],
    ["invalid category", { category: "other" }],
    ["honeypot", { website: "spam" }],
  ]) {
    test(name + " is rejected before network access", async () => {
      expect(await submitContact({ ...valid, ...input })).toEqual({ ok: false });
      expect(calls).toHaveLength(0);
    });
  }
  for (const [name, result] of [
    ["invalid token", { success: false }],
    ["replayed token", { success: false, "error-codes": ["timeout-or-duplicate"] }],
    ["wrong hostname", { hostname: "example.com" }],
    ["wrong action", { action: "login" }],
  ]) {
    test(name + " cannot send mail", async () => {
      verification = { ...verification, ...result };
      expect(await submitContact(valid)).toEqual({ ok: false });
      expect(calls).toHaveLength(1);
    });
  }
  test("exact branch hostname is accepted in preview", async () => {
    process.env.VERCEL_ENV = "preview";
    verification.hostname = previewHostname;
    expect(await submitContact(valid)).toEqual({ ok: true });
    expect(calls).toHaveLength(3);
  });
  test("preview hostname is rejected in production", async () => {
    process.env.VERCEL_ENV = "production";
    verification.hostname = previewHostname;
    expect(await submitContact(valid)).toEqual({ ok: false });
    expect(calls).toHaveLength(1);
  });
  test("unrelated Vercel hostname is rejected in preview", async () => {
    process.env.VERCEL_ENV = "preview";
    verification.hostname = "unrelated.vercel.app";
    expect(await submitContact(valid)).toEqual({ ok: false });
    expect(calls).toHaveLength(1);
  });
  test("missing secret fails closed", async () => {
    delete process.env.TURNSTILE_SECRET_KEY;
    expect(await submitContact(valid)).toEqual({ ok: false });
    expect(calls).toHaveLength(0);
  });
  test("valid inquiry sends fixed-destination mail and private notification", async () => {
    expect(await submitContact(valid)).toEqual({ ok: true });
    expect(calls).toHaveLength(3);
    const mail = JSON.parse(calls[1].options.body);
    expect(mail.to).toEqual(["support@cosmicdossier.com"]);
    expect(mail.reply_to).toBe(valid.email);
    const notification = JSON.parse(calls[2].options.body);
    expect(notification.to).toEqual(["cosmicdossier1@gmail.com"]);
    expect(JSON.stringify(notification)).not.toContain(valid.email);
    expect(JSON.stringify(notification)).not.toContain(valid.message);
  });
  test("failed support delivery suppresses notification", async () => {
    deliveryStatus = 500;
    expect(await submitContact(valid)).toEqual({ ok: false });
    expect(calls).toHaveLength(2);
  });
  test("notification failure does not cause inquiry retry", async () => {
    notificationStatus = 500;
    expect(await submitContact(valid)).toEqual({ ok: true });
    expect(calls).toHaveLength(3);
  });
});
