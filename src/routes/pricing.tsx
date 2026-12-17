import { DossierPreview } from "@/components/cosmic/DossierPreview";
import { useCallback, useEffect, useRef, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { loadStripe } from "@stripe/stripe-js";
import { EmbeddedCheckout, EmbeddedCheckoutProvider } from "@stripe/react-stripe-js";
import { Check, FileText, Layers3, Sparkles } from "lucide-react";
import { CButton } from "@/components/cosmic/ui";
import { StarField } from "@/components/cosmic/StarField";
import { getCurrentAccount } from "@/lib/auth.functions";
import {
  getCompleteDossierAvailability,
  getCompleteDossierAccess,
  restoreLegacyDossierPurchase,
  startCompleteDossierCheckout,
  confirmCompleteDossierCheckout,
} from "@/lib/dossier-access/access.functions";
import { PREMIUM_PRODUCTS, type CompleteDossierAccess } from "@/lib/complete-dossier-access";
import { getLegacyDossierReceipt, notifyDossierAccessChanged } from "@/lib/unlock";

export const Route = createFileRoute("/pricing")({
  loader: () => getCompleteDossierAvailability(),
  head: ({ loaderData }) => ({
    meta: [
      {
        title: "Pricing & Complete Dossier Pass | Cosmic Dossier",
      },
      {
        name: "description",
        content:
          "Explore free personality assessments, individual premium reports, and the one-time Complete Dossier Pass.",
      },
      ...(!loaderData?.indexable ? [{ name: "robots", content: "noindex,nofollow" }] : []),
    ],
  }),
  component: PricingPage,
});

const stripeCache = new Map<string, ReturnType<typeof loadStripe>>();

function getStripe(key: string) {
  let stripe = stripeCache.get(key);

  if (!stripe) {
    stripe = loadStripe(key);
    stripeCache.set(key, stripe);
  }

  return stripe;
}

function dollars(cents: number) {
  return (cents / 100).toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  });
}

function Features({ items }: { items: string[] }) {
  return (
    <ul className="mt-6 space-y-3">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3 text-sm">
          <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

interface Payment {
  sessionId: string;
  clientSecret: string;
  publishableKey: string;
  priceCents: number;
}

function PricingPage() {
  const { available } = Route.useLoaderData();

  const getAccount = useServerFn(getCurrentAccount);
  const getAccess = useServerFn(getCompleteDossierAccess);
  const restore = useServerFn(restoreLegacyDossierPurchase);
  const start = useServerFn(startCompleteDossierCheckout);
  const confirm = useServerFn(confirmCompleteDossierCheckout);

  const [status, setStatus] = useState<"disabled" | "loading" | "guest" | "ready" | "error">(
    available ? "loading" : "disabled",
  );

  const [access, setAccess] = useState<CompleteDossierAccess | null>(null);

  const [legacyReceipt, setLegacyReceipt] = useState<string | null>(null);

  const [dismissedRestore, setDismissedRestore] = useState(false);
  const [payment, setPayment] = useState<Payment | null>(null);
  const [pendingId, setPendingId] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");

  const requestRevision = useRef(0);
  const paymentBusy = useRef(false);
  const checkoutRef = useRef<HTMLDivElement>(null);

  const refresh = useCallback(async () => {
    const revision = ++requestRevision.current;

    if (!available) {
      setStatus("disabled");
      return;
    }

    setStatus("loading");
    setAccess(null);
    setLegacyReceipt(getLegacyDossierReceipt());

    try {
      const account = await getAccount();

      if (requestRevision.current !== revision) return;

      if (!account.email || !account.accountId) {
        setStatus("guest");
        return;
      }

      const result = await getAccess();

      if (requestRevision.current !== revision) return;

      setAccess(result);
      setStatus("ready");
    } catch {
      if (requestRevision.current === revision) setStatus("error");
    }
  }, [available, getAccount, getAccess]);

  useEffect(() => {
    void refresh();

    const update = () => void refresh();

    window.addEventListener("cosmic-unlock", update);
    window.addEventListener("focus", update);

    return () => {
      requestRevision.current++;

      window.removeEventListener("cosmic-unlock", update);
      window.removeEventListener("focus", update);
    };
  }, [refresh]);

  useEffect(() => {
    if (payment)
      checkoutRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
  }, [payment]);

  const needsRestore =
    status === "ready" && Boolean(legacyReceipt) && !access?.access.dossier && !dismissedRestore;

  const blocked = busy || payment !== null || pendingId !== null || needsRestore;

  async function restorePurchase() {
    if (!legacyReceipt || paymentBusy.current) return;

    paymentBusy.current = true;
    setBusy(true);
    setNotice("");
    setError("");

    try {
      await restore({
        data: { sessionId: legacyReceipt },
      });

      setNotice("Your previous Dossier purchase has been restored.");
      notifyDossierAccessChanged(true);
    } catch {
      setError(
        "We could not restore this receipt. Sign in using the email address associated with the original purchase, or contact support.",
      );
    } finally {
      paymentBusy.current = false;
      setBusy(false);
    }
  }

  async function begin(product: "dossier" | "complete-pass") {
    if (blocked || status !== "ready" || paymentBusy.current) return;

    paymentBusy.current = true;
    setBusy(true);
    setError("");
    setNotice("");

    try {
      const result = await start({ data: { product } });

      if (result.alreadyOwned) {
        setNotice("This access is already available on your account.");
        notifyDossierAccessChanged(true);
        return;
      }

      setPayment({
        sessionId: result.sessionId,
        clientSecret: result.clientSecret,
        publishableKey: result.publishableKey,
        priceCents: result.priceCents,
      });
    } catch {
      setError("Checkout could not be opened. Refresh your account access and try again.");
    } finally {
      paymentBusy.current = false;
      setBusy(false);
    }
  }

  const checkPayment = useCallback(
    async (sessionId: string) => {
      if (paymentBusy.current) return;

      paymentBusy.current = true;
      setBusy(true);
      setNotice("");
      setError("");

      try {
        const result = await confirm({ data: { sessionId } });

        if (result.paid) {
          setPayment(null);
          setPendingId(null);
          setNotice("Purchase verified. Your account access has been updated.");

          notifyDossierAccessChanged(true);
        } else {
          setPayment(null);
          setPendingId(sessionId);
          setNotice("Payment is not confirmed yet. Check payment before purchasing again.");
        }
      } catch {
        setPayment(null);
        setPendingId(sessionId);
        setError(
          "We could not confirm this payment yet. Please check its status before paying again.",
        );
      } finally {
        paymentBusy.current = false;
        setBusy(false);
      }
    },
    [confirm],
  );

  const onComplete = useCallback(() => {
    if (payment) void checkPayment(payment.sessionId);
  }, [payment, checkPayment]);

  const passPrice = status === "ready" && access ? access.upgradePriceCents : 1000;
  const ownedCount = access
    ? PREMIUM_PRODUCTS.filter((product) => access.access[product]).length
    : 0;

  return (
    <main className="relative isolate min-h-screen overflow-hidden">
      <StarField />

      <section className="relative mx-auto max-w-5xl px-5 pt-24 pb-10 text-center">
        <h1 className="font-display text-4xl leading-tight text-gold sm:text-6xl">
          See the whole picture.
        </h1>

        <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
          Explore your personality for free, unlock an individual report, or access the complete
          Cosmic Dossier collection.
        </p>

        <p className="mt-4 text-sm text-primary">One-time purchases. No subscription.</p>
      </section>

      <section className="relative mx-auto max-w-6xl px-5 pb-16">
        {status === "loading" && (
          <p role="status" className="mb-6 text-center text-sm text-muted-foreground">
            Checking your account access…
          </p>
        )}

        {status === "error" && (
          <div className="panel mb-6 p-5 text-center">
            <p role="alert">
              We could not verify your existing purchases. Please retry before checking out.
            </p>
            <CButton variant="outline" className="mt-4" onClick={() => void refresh()}>
              Check account access
            </CButton>
          </div>
        )}

        {needsRestore && (
          <div className="panel mb-6 border border-primary/50 p-6">
            <h2 className="font-display text-2xl text-gold">Restore your previous purchase</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              A previous Dossier receipt was found on this device. Restore it to your account before
              upgrading so any eligible purchase credit can be included.
            </p>

            <div className="mt-4 flex flex-wrap gap-3">
              <CButton disabled={busy} onClick={() => void restorePurchase()}>
                Restore purchase
              </CButton>
              <CButton variant="ghost" disabled={busy} onClick={() => setDismissedRestore(true)}>
                Continue without restoring
              </CButton>
            </div>
          </div>
        )}

        <div className="grid items-start gap-5 lg:grid-cols-3">
          <article className="panel flex h-full min-w-0 flex-col p-6">
            <Layers3 className="h-7 w-7 text-primary" aria-hidden="true" />

            <h2 className="mt-4 font-display text-3xl">Explore</h2>

            <p className="mt-4 font-display text-5xl text-gold">$0</p>

            <p className="mt-3 text-sm text-muted-foreground">
              Discover your patterns at your own pace.
            </p>

            <Features
              items={[
                "Free assessment library",
                "Individual free-assessment results",
                "Dossier preview",
                "Educational articles and resources",
              ]}
            />

            <Link
              to="/tests"
              className="mt-auto pt-8 text-primary underline-offset-4 hover:underline"
            >
              Explore free assessments →
            </Link>
          </article>

          <article className="panel flex h-full min-w-0 flex-col p-6">
            <FileText className="h-7 w-7 text-primary" aria-hidden="true" />

            <h2 className="mt-4 font-display text-3xl">Individual Unlock</h2>

            {ownedCount > 0 ? (
              <p className="mt-4 font-display text-3xl text-gold">
                {access?.hasCompleteAccess ? "All three unlocked" : `${ownedCount} of 3 unlocked`}
              </p>
            ) : status === "ready" || status === "guest" ? (
              <p className="mt-4 font-display text-5xl text-gold">
                $4
                <span className="ml-2 font-sans text-sm text-muted-foreground">each</span>
              </p>
            ) : (
              <p className="mt-4 text-sm text-muted-foreground">Check your account access.</p>
            )}

            <p className="mt-3 text-sm text-muted-foreground">
              {access?.hasCompleteAccess
                ? "Your premium products are ready whenever you are."
                : "Choose the premium report most relevant to you."}
            </p>

            <Features
              items={[
                "Full Cosmic Dossier",
                "216-item PSY-5 Comprehensive Inventory",
                "120-item Evolutionary Inventory",
              ]}
            />

            <p className="mt-4 text-xs text-muted-foreground">
              {access?.hasCompleteAccess
                ? "No additional purchase is needed."
                : ownedCount > 0
                  ? "Remaining individual products are $4 each."
                  : "Each product is purchased separately."}
            </p>

            <div className="mt-auto space-y-3 pt-6">
              {access?.access.dossier ? (
                <Link to="/build" className="block text-primary">
                  Open your unlocked Dossier →
                </Link>
              ) : status === "ready" ? (
                <CButton
                  variant="outline"
                  className="w-full"
                  disabled={blocked}
                  onClick={() => void begin("dossier")}
                >
                  Unlock Dossier — $4
                </CButton>
              ) : (
                <Link to="/build" className="block text-primary">
                  Build your Dossier →
                </Link>
              )}

              <a
                href="/assessments/comprehensive-psy5-personality-inventory"
                className="block text-sm text-primary"
              >
                {access?.access.psy5 ? "Open PSY-5" : "Explore PSY-5"} →
              </a>

              <a
                href="/assessments/evolutionary-personality-inventory"
                className="block text-sm text-primary"
              >
                {access?.access.evolutionary
                  ? "Open Evolutionary Inventory"
                  : "Explore Evolutionary Inventory"}{" "}
                →
              </a>
            </div>
          </article>

          <article className="panel relative flex h-full min-w-0 flex-col border border-primary/70 p-6 shadow-xl shadow-primary/10">
            <span className="self-start rounded-full border border-primary/40 bg-primary/10 px-3 py-1 text-xs text-primary">
              Complete access
            </span>

            <Sparkles className="mt-5 h-7 w-7 text-primary" aria-hidden="true" />

            <h2 className="mt-4 font-display text-3xl text-gold">Complete Dossier Pass</h2>

            {access?.hasCompleteAccess ? (
              <p className="mt-4 font-display text-3xl text-gold">Already unlocked</p>
            ) : (
              <p className="mt-4 font-display text-5xl text-gold">
                {status === "ready" || status === "guest" ? dollars(passPrice) : "—"}
              </p>
            )}

            <p className="mt-3 text-sm text-muted-foreground">
              {status === "ready" && passPrice < 1000 && passPrice > 0
                ? "Your personalized upgrade price."
                : "The complete current premium collection."}
            </p>

            <Features
              items={[
                "Full integrated Dossier and printable PDF",
                "PSY-5 Comprehensive Inventory",
                "Evolutionary Personality Inventory",
                "Account-linked access across devices",
                "Regenerate your dossier as you add supported results",
              ]}
            />

            <div className="mt-auto pt-8">
              {access?.hasCompleteAccess ? (
                <Link to="/dashboard" className="text-primary">
                  Go to your dashboard →
                </Link>
              ) : status === "ready" ? (
                <CButton
                  className="w-full"
                  disabled={blocked}
                  onClick={() => void begin("complete-pass")}
                >
                  {busy ? "Please wait…" : `Unlock everything — ${dollars(passPrice)}`}
                </CButton>
              ) : status === "guest" ? (
                <a
                  href="/sign-in?next=pricing"
                  className="halo block rounded-full px-5 py-3 text-center text-primary-foreground"
                  style={{ background: "var(--gradient-gold)" }}
                >
                  Sign in for your price
                </a>
              ) : (
                <CButton className="w-full" disabled>
                  {status === "loading" ? "Checking access…" : "Checkout unavailable"}
                </CButton>
              )}

              {!access?.hasCompleteAccess && passPrice === 1000 && (
                <p className="mt-3 text-center text-xs text-muted-foreground">
                  $2 less than purchasing all three individually.
                </p>
              )}
            </div>
          </article>
        </div>

        {(notice || error || pendingId) && (
          <div className="panel mt-6 space-y-3 p-5">
            {notice && <p role="status">{notice}</p>}
            {error && (
              <p role="alert" className="text-destructive">
                {error}
              </p>
            )}

            {pendingId && (
              <CButton
                variant="outline"
                disabled={busy}
                onClick={() => void checkPayment(pendingId)}
              >
                Check payment
              </CButton>
            )}
          </div>
        )}

        {payment && (
          <div ref={checkoutRef} className="panel mt-8 p-5">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <h2 className="font-display text-2xl text-gold">
                Secure checkout — {dollars(payment.priceCents)}
              </h2>

              <CButton variant="ghost" onClick={() => setPayment(null)}>
                Close checkout
              </CButton>
            </div>

            <EmbeddedCheckoutProvider
              stripe={getStripe(payment.publishableKey)}
              options={{
                clientSecret: payment.clientSecret,
                onComplete,
              }}
            >
              <EmbeddedCheckout />
            </EmbeddedCheckoutProvider>
          </div>
        )}

        {!payment && (
          <div className="mt-8">
            <DossierPreview />
          </div>
        )}

        <p className="mx-auto mt-8 max-w-3xl text-center text-sm leading-relaxed text-muted-foreground">
          Cosmic Dossier is an educational self-reflection platform, not a diagnostic service.
          Access applies to the listed premium products; assessments must still be completed to
          generate their results.
        </p>

        <div className="mt-4 text-center">
          <Link to="/billing" className="text-sm text-primary">
            Payments &amp; Billing
          </Link>
        </div>
      </section>
    </main>
  );
}
