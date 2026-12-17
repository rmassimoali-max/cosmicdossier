import { getCompleteDossierAvailability } from "@/lib/dossier-access/access.functions";
import { reconcileEvolutionaryAccount, removeLocalEvolutionarySummary } from "@/lib/session";
import { Link, useRouterState } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { getCurrentAccount, signOutAccount } from "@/lib/auth.functions";
import { notifyDossierAccessChanged } from "@/lib/unlock";
import { usePremiumAccess } from "@/lib/dossier-access/presentation-context";
import { unlockedProductCount, verifiedAccess } from "@/lib/dossier-access/presentation";
import { useEffect, useId, useRef, useState } from "react";
import { CButton } from "@/components/cosmic/ui";

type NavLink = {
  label: string;
  to: string;
  params?: { slug: string };
  prominent?: boolean;
};
const SECTIONS: NavLink[] = [
  { label: "Home", to: "/" },
  { label: "My Dashboard", to: "/dashboard" },
  { label: "Assessments", to: "/tests" },
  { label: "Pricing & Complete Pass", to: "/pricing" },
  { label: "Archetypes", to: "/archetype" },
  { label: "Astrology & Synastry", to: "/systems/$slug", params: { slug: "astrology" } },
  { label: "Articles", to: "/articles" },
  { label: "Anxiety Disorders", to: "/anxiety-disorders" },
  { label: "Trauma", to: "/trauma" },
  { label: "Neurodevelopmental", to: "/neurodevelopmental" },
  { label: "Mood Disorders", to: "/mood-disorders" },
  { label: "Psychotic Disorders", to: "/psychotic-disorders" },
  { label: "Therapy", to: "/therapy" },
  { label: "Build My Dossier", to: "/build", prominent: true },
];

export function SiteNav() {
  const snapshot = usePremiumAccess();
  const completeAccess = verifiedAccess(snapshot)?.hasCompleteAccess === true;
  const ownedCount = unlockedProductCount(snapshot);
  const [open, setOpen] = useState(false);
  const [passAvailable, setPassAvailable] = useState(false);
  const getPassAvailability = useServerFn(getCompleteDossierAvailability);

  useEffect(() => {
    if (!open) return;
    let active = true;

    void getPassAvailability()
      .then((result) => {
        if (active) setPassAvailable(result.available);
      })
      .catch(() => {
        if (active) setPassAvailable(false);
      });

    return () => {
      active = false;
    };
  }, [open, getPassAvailability]);
  const [checkoutActive, setCheckoutActive] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [accountEmail, setAccountEmail] = useState<string | null>(null);
  const [accountStatus, setAccountStatus] = useState<"loading" | "ready" | "error">("loading");
  const getAccount = useServerFn(getCurrentAccount);
  const signOut = useServerFn(signOutAccount);
  const rootRef = useRef<HTMLDivElement>(null);
  const panelId = useId();
  const location = useRouterState({ select: (state) => state.location.href });

  useEffect(() => {
    setOpen(false);
    setAccountOpen(false);
    let active = true;
    void getAccount()
      .then((account) => {
        if (!active) return;
        reconcileEvolutionaryAccount(account.accountId);
        setAccountEmail(account.email);
        setAccountStatus("ready");
        notifyDossierAccessChanged();
      })
      .catch(() => {
        if (active) setAccountStatus("error");
      });
    return () => {
      active = false;
    };
  }, [location, getAccount]);

  useEffect(() => {
    if (!open) return;
    const outside = (event: PointerEvent) => {
      if (event.target instanceof Node && !rootRef.current?.contains(event.target)) {
        setOpen(false);
      }
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      rootRef.current?.querySelector<HTMLButtonElement>('button[aria-label="Menu"]')?.focus();
    };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [open]);

  useEffect(() => {
    // Stripe owns its overlay and z-index. Hide our floating controls entirely
    // while its checkout iframe is mounted, without modifying payment code.
    const checkCheckout = () => {
      const active = Boolean(
        document.querySelector(
          'iframe[src*="checkout.stripe.com"], iframe[src*="embedded-checkout"]',
        ),
      );
      setCheckoutActive(active);
      if (active) {
        setOpen(false);
        setAccountOpen(false);
      }
    };
    checkCheckout();
    const observer = new MutationObserver(checkCheckout);
    observer.observe(document.body, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ["src"],
    });
    return () => observer.disconnect();
  }, []);

  const renderLink = (item: NavLink) => (
    <Link
      key={item.label}
      to={item.to}
      {...(item.params ? { params: item.params } : {})}
      onClick={() => setOpen(false)}
      className={
        item.prominent
          ? "mb-3 flex min-h-11 items-center justify-center rounded-full px-4 py-2 font-display text-lg text-primary-foreground focus-visible:outline-2 focus-visible:outline-ring"
          : "flex min-h-11 items-center rounded-md px-3 py-2 text-sm text-foreground hover:text-primary focus-visible:outline-2 focus-visible:outline-ring"
      }
      style={item.prominent ? { background: "var(--gradient-gold)" } : undefined}
    >
      {item.to === "/pricing" && accountEmail && ownedCount > 0 ? "My Premium Access" : item.label}
    </Link>
  );

  return (
    <div ref={rootRef} hidden={checkoutActive} data-html2canvas-ignore="true">
      <CButton
        variant="outline"
        aria-label="Menu"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((current) => !current)}
        className="fixed top-3 left-3 z-40 h-11 w-11 rounded-full border border-border bg-background/70 p-0 text-foreground backdrop-blur hover:border-primary/60 motion-reduce:transition-none"
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          aria-hidden="true"
        >
          <path d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      </CButton>
      <div className="fixed top-3 right-3 z-40 max-w-[calc(100vw-5rem)] text-right">
        {accountStatus === "error" ? (
          <Link
            to="/account"
            className="inline-flex min-h-11 items-center rounded-full border border-border bg-background/80 px-4 text-xs text-primary backdrop-blur"
          >
            Check account
          </Link>
        ) : !accountEmail ? (
          <Link
            to="/sign-in"
            className="inline-flex min-h-11 items-center rounded-full border border-border bg-background/80 px-4 text-sm text-primary backdrop-blur"
          >
            Sign In
          </Link>
        ) : (
          <>
            <button
              type="button"
              aria-expanded={accountOpen}
              aria-controls="cosmic-account-menu"
              onClick={() => setAccountOpen((current) => !current)}
              className="inline-flex min-h-11 max-w-full items-center gap-2 rounded-full border border-border bg-background/90 px-4 py-2 text-left text-xs text-foreground backdrop-blur hover:border-primary/60"
            >
              <span className="min-w-0">
                <span className="block truncate">My Account</span>
                {completeAccess ? (
                  <span className="block text-[0.65rem] text-primary">Complete access</span>
                ) : ownedCount > 0 ? (
                  <span className="block text-[0.65rem] text-primary">
                    {ownedCount} of 3 unlocked
                  </span>
                ) : null}
              </span>
              <span aria-hidden="true">⌄</span>
            </button>
            {accountOpen ? (
              <nav
                id="cosmic-account-menu"
                aria-label="Account"
                className="panel mt-2 ml-auto flex w-56 flex-col p-3 text-left"
              >
                <Link to="/dashboard" className="rounded px-3 py-2 text-sm hover:text-primary">
                  My Dashboard
                </Link>
                {(passAvailable || ownedCount > 0) && (
                  <Link
                    to="/pricing"
                    onClick={() => setAccountOpen(false)}
                    className="rounded px-3 py-2 text-sm hover:text-primary"
                  >
                    Manage premium access
                  </Link>
                )}
                <a
                  href="/account"
                  onClick={() => setAccountOpen(false)}
                  className="rounded px-3 py-2 text-sm hover:text-primary"
                >
                  Account Settings
                </a>
                <button
                  type="button"
                  className="rounded px-3 py-2 text-left text-sm text-muted-foreground hover:text-primary"
                  onClick={() => {
                    removeLocalEvolutionarySummary();
                    void signOut()
                      .then(() => {
                        setAccountEmail(null);
                        notifyDossierAccessChanged(true);
                        setAccountOpen(false);
                      })
                      .catch(() => setAccountStatus("error"));
                  }}
                >
                  Sign out
                </button>
              </nav>
            ) : null}
          </>
        )}
      </div>
      <nav
        id={panelId}
        aria-label="Site"
        hidden={!open}
        className="panel fixed top-16 left-3 z-40 max-h-[calc(100dvh-5rem)] w-[min(20rem,calc(100vw-1.5rem))] overflow-x-hidden overflow-y-auto overscroll-contain p-4"
      >
        <Link
          to="/"
          onClick={() => setOpen(false)}
          className="mb-4 block rounded-md p-2 focus-visible:outline-2 focus-visible:outline-ring"
        >
          <img
            src="/brand/navigation-logo.svg"
            alt="Cosmic Dossier home"
            width={640}
            height={100}
            className="h-auto w-full"
          />
        </Link>
        {SECTIONS.filter(
          (item) =>
            (item.to !== "/dashboard" || accountEmail) && (item.to !== "/pricing" || passAvailable),
        ).map(renderLink)}
      </nav>
    </div>
  );
}
