import { createServerFn } from "@tanstack/react-start";
import { deleteCookie, getCookie, getRequestHeader, setCookie } from "@tanstack/react-start/server";
import { z } from "zod";
import { getAuthCallbackUrl, readSupabasePublicConfig } from "./supabase-config";
import { hasRecoveryAuthorization } from "./recovery-guards";

const ACCESS = "cd_auth_access";
const REFRESH = "cd_auth_refresh";
const RECOVERY = "cd_auth_recovery";
const emailSchema = z.object({ email: z.string().trim().email().max(254) });
const credentialsSchema = z.object({
  email: z.string().trim().email().max(254),
  password: z.string().min(8).max(128),
});
const passwordSchema = z.object({ password: z.string().min(8).max(128) });
const recoverySchema = z.object({ tokenHash: z.string().min(16).max(2048) });
const callbackSchema = z.object({
  tokenHash: z.string().min(16).max(2048),
  type: z.enum(["magiclink", "email", "signup"]),
});

function config() {
  const result = readSupabasePublicConfig(process.env);
  if (!result) throw new Error("Account sign-in is not configured yet.");
  return result;
}

async function authRequest(
  path: string,
  body: Record<string, unknown> | undefined,
  accessToken?: string,
) {
  const { url, publishableKey } = config();
  const response = await fetch(`${url}/auth/v1/${path}`, {
    method: body ? "POST" : "GET",
    headers: {
      apikey: publishableKey,
      "Content-Type": "application/json",
      ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}),
    },
    ...(body ? { body: JSON.stringify(body) } : {}),
    cache: "no-store",
  });
  const json = (await response.json().catch(() => ({}))) as Record<string, unknown>;
  if (!response.ok) throw new Error("Authentication request could not be completed.");
  return json;
}

function saveTokens(payload: Record<string, unknown>) {
  // A new session must never inherit permission from an earlier recovery session.
  deleteCookie(RECOVERY, { path: "/" });
  const access = payload["access_token"];
  const refresh = payload["refresh_token"];
  const expires = payload["expires_in"];
  if (typeof access !== "string" || typeof refresh !== "string") {
    throw new Error("Authentication response did not contain a valid session.");
  }
  const secure = process.env["NODE_ENV"] === "production";
  const maxAge = typeof expires === "number" ? Math.min(Math.max(expires, 60), 3600) : 3600;
  setCookie(ACCESS, access, {
    httpOnly: true,
    secure,
    sameSite: "lax",
    path: "/",
    maxAge,
  });
  setCookie(REFRESH, refresh, {
    httpOnly: true,
    secure,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 30,
  });
}

function clearTokens() {
  deleteCookie(ACCESS, { path: "/" });
  deleteCookie(REFRESH, { path: "/" });
  deleteCookie(RECOVERY, { path: "/" });
}

export const registerAccount = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => credentialsSchema.parse(input))
  .handler(async ({ data }) => {
    const siteUrl = process.env["AUTH_SITE_URL"] ?? "https://www.cosmicdossier.com";
    const confirmUrl = new URL("/auth/confirmed", siteUrl).toString();
    const payload = await authRequest(`signup?redirect_to=${encodeURIComponent(confirmUrl)}`, data);
    if (typeof payload["access_token"] === "string") {
      saveTokens(payload);
      return { signedIn: true };
    }
    return { signedIn: false };
  });

export const signInWithPassword = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => credentialsSchema.parse(input))
  .handler(async ({ data }) => {
    const payload = await authRequest("token?grant_type=password", data);
    saveTokens(payload);
    return { success: true };
  });

export const requestMagicLink = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => emailSchema.parse(input))
  .handler(async ({ data }) => {
    const siteUrl = process.env["AUTH_SITE_URL"] ?? "https://www.cosmicdossier.com";
    await authRequest(`otp?redirect_to=${encodeURIComponent(getAuthCallbackUrl(siteUrl))}`, {
      email: data.email,
      create_user: true,
    });
    return { sent: true };
  });

export const completeMagicLink = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => callbackSchema.parse(input))
  .handler(async ({ data }) => {
    const payload = await authRequest("verify", {
      token_hash: data.tokenHash,
      type: data.type,
    });
    saveTokens(payload);
    return { success: true };
  });

export const getCurrentAccount = createServerFn({ method: "GET" }).handler(async () => {
  let token = getCookie(ACCESS);
  if (!token) {
    const refresh = getCookie(REFRESH);
    if (!refresh) return { email: null, accountId: null };
    try {
      const payload = await authRequest("token?grant_type=refresh_token", {
        refresh_token: refresh,
      });
      saveTokens(payload);
      token = String(payload["access_token"] ?? "");
    } catch {
      clearTokens();
      return { email: null, accountId: null };
    }
  }
  try {
    const user = await authRequest("user", undefined, token);
    return {
      email: typeof user["email"] === "string" ? user["email"] : null,
      accountId: typeof user["id"] === "string" ? user["id"] : null,
    };
  } catch {
    clearTokens();
    return { email: null, accountId: null };
  }
});

export const signOutAccount = createServerFn({ method: "POST" }).handler(async () => {
  const token = getCookie(ACCESS);
  if (token) {
    try {
      await authRequest("logout", {}, token);
    } catch {
      // Local sign-out must work even if the provider is temporarily unavailable.
    }
  }
  clearTokens();
  return { success: true };
});

/** Always return a neutral response so callers cannot enumerate account emails. */
export const requestPasswordReset = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => emailSchema.parse(input))
  .handler(async ({ data }) => {
    const siteUrl = process.env["AUTH_SITE_URL"] ?? "https://www.cosmicdossier.com";
    const redirectTo = new URL("/reset-password", siteUrl).toString();
    try {
      await authRequest(`recover?redirect_to=${encodeURIComponent(redirectTo)}`, {
        email: data.email,
      });
    } catch {
      // Do not expose account existence or provider-specific recovery errors.
    }
    return { sent: true };
  });

/** Only a one-time Supabase recovery OTP can grant password-reset permission. */
export const verifyRecoveryToken = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => recoverySchema.parse(input))
  .handler(async ({ data }) => {
    const payload = await authRequest("verify", { token_hash: data.tokenHash, type: "recovery" });
    saveTokens(payload);
    setCookie(RECOVERY, "1", {
      httpOnly: true,
      secure: process.env["NODE_ENV"] === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 600,
    });
    return { success: true };
  });

export const changeRecoveredPassword = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => passwordSchema.parse(input))
  .handler(async ({ data }) => {
    const token = getCookie(ACCESS);
    if (!hasRecoveryAuthorization(token, getCookie(RECOVERY))) {
      throw new Error("Recovery session expired.");
    }
    const { url, publishableKey } = config();
    const response = await fetch(`${url}/auth/v1/user`, {
      method: "PUT",
      headers: {
        apikey: publishableKey,
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ password: data.password }),
      cache: "no-store",
    });
    if (!response.ok) throw new Error("Could not update password.");
    clearTokens();
    return { success: true };
  });

/** Auth foreign keys remove account-owned records. */
export const deleteAccount = createServerFn({ method: "POST" }).handler(async () => {
  const fail = (message: string) => {
    console.warn("Account deletion:", message);
    return { success: false as const, message };
  };
  const { url } = config();
  const production = process.env["VERCEL_ENV"] === "production";
  const preview = process.env["VERCEL_ENV"] === "preview";
  const expectedDatabase = production
    ? "https://hbxvkmxxvokiwwyythvh.supabase.co"
    : "https://umcpchdifhxhxvhnatxo.supabase.co";
  if ((!production && !preview) || new URL(url).origin !== expectedDatabase) {
    return fail("Account deletion is unavailable in this environment.");
  }
  const host = process.env["VERCEL_URL"];
  const origin = getRequestHeader("origin");
  if (
    production ? origin !== "https://www.cosmicdossier.com" : !host || origin !== `https://${host}`
  ) {
    return fail("Request origin verification failed.");
  }
  const token = getCookie(ACCESS);
  const secret = process.env["SUPABASE_SERVICE_ROLE_KEY"];
  if (!token) return fail("Please sign in again.");
  if (!secret) return fail("Account deletion is not configured.");
  const user = await authRequest("user", undefined, token).catch(() => null);
  const id = user?.["id"];
  if (typeof id !== "string" || !z.string().uuid().safeParse(id).success) {
    return fail("Account verification failed. Please sign in again.");
  }
  const response = await fetch(`${url}/auth/v1/admin/users/${id}`, {
    method: "DELETE",
    headers: { apikey: secret, Authorization: `Bearer ${secret}` },
    redirect: "error",
  }).catch(() => null);
  if (!response?.ok) {
    return fail(`Supabase deletion failed (HTTP ${response?.status ?? "network error"}).`);
  }
  clearTokens();
  return { success: true as const };
});
