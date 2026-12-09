import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState, type FormEvent } from "react";

type Turnstile = {
  render: (
    element: HTMLElement,
    options: {
      sitekey: string;
      action: string;
      callback: (token: string) => void;
      "expired-callback": () => void;
      "error-callback": () => void;
    },
  ) => string;
  remove: (id: string) => void;
  reset: (id: string) => void;
};
function ContactForm() {
  const sitekey = import.meta.env["VITE_TURNSTILE_SITE_KEY"] as string | undefined;
  const container = useRef<HTMLDivElement>(null);
  const widget = useRef<string | null>(null);
  const [token, setToken] = useState("");
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const api = () => (window as Window & { turnstile?: Turnstile }).turnstile;
  useEffect(() => {
    if (!sitekey) return;
    let active = true;
    const mount = () => {
      if (!active || !container.current || widget.current !== null) return;
      const turnstile = api();
      if (!turnstile) return;
      widget.current = turnstile.render(container.current, {
        sitekey,
        action: "contact",
        callback: setToken,
        "expired-callback": () => setToken(""),
        "error-callback": () => {
          setToken("");
          setStatus("Verification unavailable. Please email support directly.");
        },
      });
    };
    const script = document.createElement("script");
    script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
    script.async = true;
    script.onload = mount;
    script.onerror = () => {
      if (active) setStatus("Verification unavailable. Please email support directly.");
    };
    if (api()) mount();
    else document.head.appendChild(script);
    return () => {
      active = false;
      if (widget.current !== null) api()?.remove(widget.current);
      widget.current = null;
      script.remove();
    };
  }, [sitekey]);
  async function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy || !token) return;
    const form = event.currentTarget;
    const fields = new FormData(form);
    setBusy(true);
    setStatus("");
    try {
      const response = await fetch("/support-inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: String(fields.get("email") ?? ""),
          category: String(fields.get("category") ?? ""),
          message,
          website: String(fields.get("website") ?? ""),
          token,
        }),
      });
      const result = { ok: response.ok && (await response.json()).ok === true };
      if (result.ok) {
        form.reset();
        setMessage("");
        setStatus("Your inquiry was submitted. Thank you.");
      } else setStatus("Unable to submit your inquiry. Please retry or email support directly.");
    } catch {
      setStatus("Unable to submit your inquiry. Please retry or email support directly.");
    } finally {
      setBusy(false);
      setToken("");
      if (widget.current !== null) api()?.reset(widget.current);
    }
  }
  const fieldClass =
    "w-full rounded-md border border-primary/25 bg-background px-3 py-2 text-foreground";
  if (!sitekey)
    return (
      <p className="text-sm text-muted-foreground">
        The online form is currently unavailable. Please use the email link below.
      </p>
    );
  return (
    <form onSubmit={send} className="space-y-5 rounded-xl border border-primary/20 p-5">
      <h2 className="text-2xl text-primary">Send an inquiry</h2>
      <label className="block space-y-2">
        <span>Your email</span>
        <input
          className={fieldClass}
          name="email"
          type="email"
          autoComplete="email"
          required
          maxLength={254}
        />
      </label>
      <label className="block space-y-2">
        <span>Inquiry category</span>
        <select className={fieldClass} name="category">
          <option value="general">General inquiry</option>
          <option value="technical">Technical support</option>
          <option value="billing">Billing</option>
          <option value="privacy">Privacy and account data</option>
          <option value="editorial">Editorial correction</option>
        </select>
      </label>
      <label className="block space-y-2">
        <span>Message</span>
        <textarea
          className={fieldClass}
          name="message"
          rows={6}
          required
          minLength={10}
          maxLength={3000}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
        <span className="text-xs text-muted-foreground">{message.length}/3000 characters</span>
      </label>
      <div hidden>
        <label>
          Leave blank
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <p className="text-xs text-muted-foreground">
        Your email and message will be processed by our email provider to respond to your inquiry.
        Do not include sensitive health or payment information.
      </p>
      <div ref={container} />
      <button
        type="submit"
        disabled={busy || !token}
        className="rounded-md bg-primary px-5 py-3 text-primary-foreground disabled:opacity-50"
      >
        {busy ? "Sending…" : "Send inquiry"}
      </button>
      <p role="status" className="text-sm text-muted-foreground">
        {status}
      </p>
    </form>
  );
}

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Cosmic Dossier | Cosmic Dossier" },
      {
        name: "description",
        content: "Contact Cosmic Dossier for support, billing, privacy and editorial inquiries.",
      },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <main className="mx-auto max-w-3xl px-5 py-16">
      <p className="mb-3 text-xs uppercase tracking-widest text-primary">Cosmic Dossier</p>
      <h1 className="mb-8 font-display text-4xl text-foreground">Contact Cosmic Dossier</h1>
      <div className="space-y-8">
        <section>
          <h2 className="mb-3 text-xl text-primary">How to reach us</h2>
          <p className="leading-relaxed text-muted-foreground">
            Email support@cosmicdossier.com for general questions, technical support, billing,
            privacy requests or editorial corrections.
          </p>
        </section>
        <section>
          <h2 className="mb-3 text-xl text-primary">Help us investigate</h2>
          <p className="leading-relaxed text-muted-foreground">
            Include the relevant page URL and a short description of the issue. For billing
            questions, include a receipt reference if available, never your full card number.
          </p>
        </section>
        <section>
          <h2 className="mb-3 text-xl text-primary">Protect your privacy</h2>
          <p className="leading-relaxed text-muted-foreground">
            Do not send passwords, assessment answers, medical records or other sensitive personal
            information. This inbox is not a crisis service or a source of clinical advice.
          </p>
        </section>
        <ContactForm />
        <a className="inline-block text-primary underline" href="mailto:support@cosmicdossier.com">
          Email Cosmic Dossier Support
        </a>
      </div>
    </main>
  );
}
