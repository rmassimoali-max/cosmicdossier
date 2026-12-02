import { useEffect, useState } from "react";
import {
  ANALYTICS_CONSENT_KEY,
  ANALYTICS_ORIGIN,
  type AnalyticsConsent,
} from "@/lib/analytics-policy";

export function AnalyticsConsentControls({
  onConsentChange,
}: {
  onConsentChange: (consent: AnalyticsConsent | null) => void;
}) {
  const [ready, setReady] = useState(false);
  const [consent, setConsent] = useState<AnalyticsConsent | null>(null);
  const [editing, setEditing] = useState(false);
  const [defaultGranted, setDefaultGranted] = useState(false);

  useEffect(() => {
    if (!import.meta.env.PROD || window.location.origin !== ANALYTICS_ORIGIN) return;
    let saved: AnalyticsConsent | null = null;
    try {
      const value = localStorage.getItem(ANALYTICS_CONSENT_KEY);
      if (value === "granted" || value === "denied") saved = value;
    } catch {
      // Storage unavailable: remain opted out until an explicit choice.
    }
    let active = true;
    async function initialize() {
      let allowed = false;
      const gpc = (navigator as Navigator & { globalPrivacyControl?: boolean })
        .globalPrivacyControl;
      try {
        const response = await fetch("/api/analytics-region", { cache: "no-store" });
        if (response.ok) {
          const region = await response.json();
          allowed = region.defaultGranted === true && gpc !== true;
        }
      } catch {
        // Unknown region: require consent.
      }
      if (!active) return;
      setDefaultGranted(allowed);
      setConsent(gpc === true ? "denied" : saved);
      onConsentChange(gpc === true ? "denied" : (saved ?? (allowed ? "granted" : null)));
      setReady(true);
    }
    void initialize();
    return () => {
      active = false;
    };
  }, [onConsentChange]);

  function choose(value: AnalyticsConsent) {
    if ((navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl) {
      value = "denied";
    }
    try {
      localStorage.setItem(ANALYTICS_CONSENT_KEY, value);
    } catch {
      // The choice remains effective for this page session.
    }
    setConsent(value);
    onConsentChange(value);
    setEditing(false);
  }

  if (!ready) return null;

  return (
    <aside
      aria-label="Analytics privacy preferences"
      className="mx-auto max-w-3xl px-4 py-4 text-sm text-muted-foreground"
    >
      {(consent === null && !defaultGranted) || editing ? (
        <div className="rounded-lg border border-border bg-background p-4">
          <p className="font-semibold text-foreground">Optional analytics</p>
          <p className="mt-2">
            We use Google Analytics to measure visits to selected public pages. In the United
            States, analytics is enabled by default unless you decline. Elsewhere, we ask for
            permission first. Analytics is optional and is not required to use Cosmic Dossier.
          </p>
          <p className="mt-2">
            Google may receive device, browser, approximate location and public page information and
            use analytics cookies. We do not intentionally send assessment answers, dossier results
            or account identifiers. Advertising consent is disabled. You can change your preference
            here at any time.
          </p>
          <p className="mt-2">
            <a
              className="underline"
              href="https://policies.google.com/privacy"
              target="_blank"
              rel="noreferrer"
            >
              Google privacy policy
            </a>
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <button
              type="button"
              className="rounded-md border border-border px-4 py-2 text-foreground"
              onClick={() => choose("granted")}
            >
              Accept analytics
            </button>
            <button
              type="button"
              className="rounded-md border border-border px-4 py-2 text-foreground"
              onClick={() => choose("denied")}
            >
              Decline analytics
            </button>
          </div>
        </div>
      ) : (
        <button type="button" className="underline" onClick={() => setEditing(true)}>
          Analytics preferences
        </button>
      )}
    </aside>
  );
}
