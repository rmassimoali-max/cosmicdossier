import { getCompleteDossierAvailability } from "@/lib/dossier-access/access.functions";
import { useCallback, useEffect, useRef, useState } from "react";
import { loadStripe, type Stripe } from "@stripe/stripe-js";
import { EmbeddedCheckout, EmbeddedCheckoutProvider } from "@stripe/react-stripe-js";
import { useServerFn } from "@tanstack/react-start";
import { createUnlockCheckout, getStripeConfig, verifyUnlockPayment } from "@/lib/stripe.functions";
import { getCurrentAccount } from "@/lib/auth.functions";
import { setUnlocked } from "@/lib/unlock";
import { CButton } from "@/components/cosmic/ui";

const stripeCache = new Map<string, Promise<Stripe | null>>();
function getStripe(key: string) {
  if (!stripeCache.has(key)) stripeCache.set(key, loadStripe(key));
  return stripeCache.get(key)!;
}

/** Renders the Unlock button and, on click, an embedded Stripe Checkout overlay. */
export function StripeUnlockButton() {
  const config = useServerFn(getStripeConfig);
  const createSession = useServerFn(createUnlockCheckout);
  const verify = useServerFn(verifyUnlockPayment);
  const getAccount = useServerFn(getCurrentAccount);
  const getPassAvailability = useServerFn(getCompleteDossierAvailability);
  const [passAvailable, setPassAvailable] = useState(false);

  const [cfg, setCfg] = useState<{
    publishableKey: string;
    configured: boolean;
    testMode: boolean;
  } | null>(null);
  const [open, setOpen] = useState(false);
  const [showAccountChoice, setShowAccountChoice] = useState(false);
  const [clientSecret, setClientSecret] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const sessionId = useRef<string | null>(null);

  useEffect(() => {
    config()
      .then(setCfg)
      .catch(() => setCfg({ publishableKey: "", configured: false, testMode: false }));
  }, [config]);

  const start = useCallback(async () => {
    setBusy(true);
    setError(null);
    try {
      const res = await createSession();
      sessionId.current = res.sessionId;
      setClientSecret(res.clientSecret);
      setOpen(true);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not start checkout.");
    } finally {
      setBusy(false);
    }
  }, [createSession]);

  const chooseCheckout = async () => {
    setBusy(true);
    setError(null);
    try {
      const [account, release] = await Promise.all([getAccount(), getPassAvailability()]);
      setPassAvailable(release.available);

      if (account.email && release.available) {
        window.location.assign("/pricing");
        return;
      }

      if (account.email) {
        setShowAccountChoice(false);
        await start();
      } else {
        setShowAccountChoice(true);
      }
    } catch {
      setError("Could not check account status. Please try again.");
    } finally {
      setBusy(false);
    }
  };

  const onComplete = useCallback(async () => {
    const id = sessionId.current;
    if (!id) return;
    try {
      const res = await verify({ data: { sessionId: id } });
      if (res.paid) {
        setUnlocked(id);
        setOpen(false);
      } else {
        setError(`Payment not completed (status: ${res.status}).`);
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not confirm the payment.");
    }
  }, [verify]);

  return (
    <>
      <CButton
        onClick={() => void chooseCheckout()}
        disabled={busy || (cfg !== null && !cfg.configured)}
      >
        {busy ? "Opening checkout…" : "Unlock full dossier — $4"}
      </CButton>
      {showAccountChoice && !open && (
        <div className="mt-4 rounded-xl border border-border bg-background p-5">
          <h3 className="text-lg font-semibold text-foreground">Keep your Cosmic Dossier?</h3>
          <p className="mt-2 text-sm text-muted-foreground">
            {passAvailable
              ? "Sign in for account-linked premium access and eligible purchase recovery, or continue with a $4 guest purchase. Signed-in dossier details sync to your account; guest details stay in this browser."
              : "Create a free account or sign in before checkout, or continue as a guest. Saved dossiers and purchase recovery are not available yet."}
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <a
              href={passAvailable ? "/sign-in?next=pricing" : "/sign-in"}
              className="rounded-full border border-border px-4 py-2 text-sm text-primary"
            >
              Create account / Sign in
            </a>
            {passAvailable && (
              <a
                href="/pricing"
                className="rounded-full border border-primary/40 px-4 py-2 text-sm text-primary"
              >
                Compare premium options
              </a>
            )}
            <button
              type="button"
              className="rounded-full bg-primary px-4 py-2 text-sm text-primary-foreground"
              onClick={() => {
                setShowAccountChoice(false);
                void start();
              }}
            >
              Continue to $4 checkout
            </button>
            <button
              type="button"
              className="rounded-full px-4 py-2 text-sm text-muted-foreground"
              onClick={() => setShowAccountChoice(false)}
            >
              Not now
            </button>
          </div>
        </div>
      )}
      {cfg && !cfg.configured && (
        <p className="mt-2 text-[0.7rem] text-muted-foreground">
          Payments aren&apos;t configured yet (missing Stripe keys).
        </p>
      )}
      {cfg?.configured && cfg.testMode && (
        <p className="mt-2 text-[0.7rem] text-muted-foreground">
          Test mode — use card 4242 4242 4242 4242, any future date and CVC.
        </p>
      )}
      {error && <p className="mt-2 text-[0.7rem] text-destructive">{error}</p>}

      {open && clientSecret && cfg?.publishableKey && (
        <EmbeddedCheckoutProvider
          stripe={getStripe(cfg.publishableKey)}
          options={{ clientSecret, onComplete }}
        >
          {/* Stripe renders its own centered modal over the page. */}
          <EmbeddedCheckout />
        </EmbeddedCheckoutProvider>
      )}
    </>
  );
}
