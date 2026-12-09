import { z } from "zod";

const inquiry = z.object({
  email: z.string().trim().email().max(254),
  category: z.enum(["general", "technical", "billing", "privacy", "editorial"]),
  message: z.string().trim().min(10).max(3000),
  website: z.string().max(200),
  token: z.string().min(1).max(2048),
});

export async function submitContact(input: unknown) {
  const parsed = inquiry.safeParse(input);
  if (!parsed.success) return { ok: false };
  const data = parsed.data;
  const secret = process.env["TURNSTILE_SECRET_KEY"];
  const key = process.env["CONTACT_RESEND_API_KEY"];
  if (!secret || !key || data.website) return { ok: false };
  try {
    const verification = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      body: new URLSearchParams({ secret, response: data.token }),
      signal: AbortSignal.timeout(10000),
    });
    const result = (await verification.json()) as {
      success?: boolean;
      hostname?: string;
      action?: string;
    };
    const allowedHostnames = ["cosmicdossier.com", "www.cosmicdossier.com"];
    if (process.env["VERCEL_ENV"] === "preview") {
      allowedHostnames.push("cosmicdossier-git-feat-trust-support-pages-cosmicdossier.vercel.app");
    }
    if (
      !verification.ok ||
      !result.success ||
      result.action !== "contact" ||
      !allowedHostnames.includes(result.hostname ?? "")
    ) {
      return { ok: false };
    }
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: "Cosmic Dossier Contact <support@cosmicdossier.com>",
        to: ["support@cosmicdossier.com"],
        reply_to: data.email,
        subject: `Website inquiry: ${data.category}`,
        text: `Reply email: ${data.email}\nCategory: ${data.category}\n\n${data.message}`,
      }),
      signal: AbortSignal.timeout(10000),
    });
    if (!response.ok) return { ok: false };
    // Notification failure must not cause duplicate support inquiries on retry.
    try {
      const notification = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          from: "Cosmic Dossier Support <support@cosmicdossier.com>",
          to: ["cosmicdossier1@gmail.com"],
          subject: "New Cosmic Dossier website inquiry",
          text: "A new website inquiry has arrived. Please open your Resend support inbox to review it.",
        }),
        signal: AbortSignal.timeout(5000),
      });
      if (!notification.ok) console.warn("Contact notification failed");
    } catch {
      console.warn("Contact notification failed");
    }
    return { ok: true };
  } catch {
    return { ok: false };
  }
}
