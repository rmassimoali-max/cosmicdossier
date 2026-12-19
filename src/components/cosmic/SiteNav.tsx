import { getCompleteDossierAvailability } from "@/lib/dossier-access/access.functions";
import { reconcileEvolutionaryAccount, removeLocalEvolutionarySummary } from "@/lib/session";
import { Link, useRouterState } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { getCurrentAccount, signOutAccount } from "@/lib/auth.functions";
import { notifyDossierAccessChanged } from "@/lib/unlock";
import { usePremiumAccess } from "@/lib/dossier-access/presentation-context";
import { unlockedProductCount, verifiedAccess } from "@/lib/dossier-access/presentation";
import { useEffect, useId, useRef, useState } from "react";
import { ChevronDown, Menu, UserRound, X } from "lucide-react";
import { cn } from "@/lib/utils";

type NavLink = {
  label: string;
  to: string;
  params?: { slug: string };
  activePaths?: string[];
};

const HOME: NavLink = { label: "Home", to: "/" };
const DASHBOARD: NavLink = { label: "My Dashboard", to: "/dashboard" };
const PRICING: NavLink = { label: "Pricing & Complete Pass", to: "/pricing" };
const BUILD: NavLink = { label: "Build My Dossier", to: "/build" };
const EXPLORE: NavLink[] = [
  { label: "Assessments", to: "/tests", activePaths: ["/tests", "/assessments", "/assessment"] },
  { label: "Archetypes", to: "/archetype", activePaths: ["/archetype", "/mbti"] },
  {
    label: "Astrology & Synastry",
    to: "/systems/$slug",
    params: { slug: "astrology" },
    activePaths: [
      "/systems/astrology",
      "/systems/synastry",
      "/guides/astrology-and-synastry",
      "/zodiac",
    ],
  },
  { label: "Articles", to: "/articles" },
];
const CLINICAL: NavLink[] = [
  { label: "Personality Disorders", to: "/personality-disorders" },
  { label: "Anxiety Disorders", to: "/anxiety-disorders" },
  { label: "Trauma & Dissociation", to: "/trauma" },
  {
    label: "Dissociative Identity Disorder (DID)",
    to: "/trauma/$slug",
    params: { slug: "dissociative-identity-disorder" },
    activePaths: ["/trauma/dissociative-identity-disorder"],
  },
  {
    label: "Depersonalization / Derealization (DPDR)",
    to: "/trauma/$slug",
    params: { slug: "depersonalization-derealization-disorder" },
    activePaths: ["/trauma/depersonalization-derealization-disorder"],
  },
  { label: "Neurodevelopmental", to: "/neurodevelopmental" },
  { label: "Mood Disorders", to: "/mood-disorders" },
  { label: "Psychotic Disorders", to: "/psychotic-disorders" },
  { label: "Therapy", to: "/therapy" },
];

const focus = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";
const row =
  "flex min-h-9 items-center rounded-md px-3 py-1.5 text-sm transition-colors hover:bg-white/5 hover:text-primary";
const topLink =
  "flex min-h-11 shrink-0 items-center whitespace-nowrap rounded-md px-1.5 text-[0.8125rem] transition-colors 2xl:px-2 2xl:text-sm hover:text-primary";
const activeLink = "bg-primary/10 text-primary";
const cta =
  "inline-flex min-h-11 shrink-0 items-center justify-center whitespace-nowrap rounded-full px-4 py-2 font-semibold text-primary-foreground transition-opacity hover:opacity-90";

function matchesPath(pathname: string, path: string) {
  return pathname === path || (path !== "/" && pathname.startsWith(path + "/"));
}

function isActive(pathname: string, item: NavLink) {
  return (item.activePaths ?? [item.to]).some((path) => matchesPath(pathname, path));
}

export function SiteNav() {
  const snapshot = usePremiumAccess();
  const completeAccess = verifiedAccess(snapshot)?.hasCompleteAccess === true;
  const ownedCount = unlockedProductCount(snapshot);
  const [open, setOpen] = useState(false);
  const [clinicalOpen, setClinicalOpen] = useState(false);
  const [desktopMenu, setDesktopMenu] = useState<"closed" | "hover" | "click">("closed");
  const [passAvailable, setPassAvailable] = useState(false);
  const [checkoutActive, setCheckoutActive] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [accountEmail, setAccountEmail] = useState<string | null>(null);
  const [accountStatus, setAccountStatus] = useState<"loading" | "ready" | "error">("loading");
  const getPassAvailability = useServerFn(getCompleteDossierAvailability);
  const getAccount = useServerFn(getCurrentAccount);
  const signOut = useServerFn(signOutAccount);
  const drawerRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const desktopGroupRef = useRef<HTMLDivElement>(null);
  const desktopButtonRef = useRef<HTMLButtonElement>(null);
  const accountRef = useRef<HTMLDivElement>(null);
  const accountButtonRef = useRef<HTMLButtonElement>(null);
  const panelId = useId();
  const mobileClinicalId = useId();
  const desktopClinicalId = useId();
  const accountId = useId();
  const location = useRouterState({ select: (state) => state.location.href });
  const pathname = useRouterState({
    select: (state) => state.location.pathname.replace(/\/$/, "") || "/",
  });
  const clinicalActive = CLINICAL.some((item) => isActive(pathname, item));
  const desktopOpen = desktopMenu !== "closed";

  function closeMenus() {
    setOpen(false);
    setDesktopMenu("closed");
    setAccountOpen(false);
  }

  useEffect(() => {
    // The desktop navbar is always visible, so availability must be checked
    // without waiting for a visitor to open the mobile drawer.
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
  }, [location, getPassAvailability]);

  useEffect(() => {
    setOpen(false);
    setDesktopMenu("closed");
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
    if (!open && !desktopOpen && !accountOpen) return;
    const outside = (event: PointerEvent) => {
      if (!(event.target instanceof Node)) return;
      if (
        !drawerRef.current?.contains(event.target) &&
        !menuButtonRef.current?.contains(event.target)
      ) {
        setOpen(false);
      }
      if (!desktopGroupRef.current?.contains(event.target)) setDesktopMenu("closed");
      if (!accountRef.current?.contains(event.target)) setAccountOpen(false);
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key !== "Escape" || event.defaultPrevented) return;
      if (accountOpen) {
        setAccountOpen(false);
        accountButtonRef.current?.focus();
      } else if (desktopOpen) {
        setDesktopMenu("closed");
        desktopButtonRef.current?.focus();
      } else if (open) {
        setOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [open, desktopOpen, accountOpen]);

  useEffect(() => {
    // Match Tailwind's xl breakpoint; never leave an invisible menu open after resizing.
    const desktop = window.matchMedia("(min-width: 80rem)");
    const onResize = () => {
      setOpen(false);
      setDesktopMenu("closed");
      setAccountOpen(false);
    };
    desktop.addEventListener("change", onResize);
    return () => desktop.removeEventListener("change", onResize);
  }, []);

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
        setDesktopMenu("closed");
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

  const renderLink = (item: NavLink, className = row, label?: string) => {
    const active = isActive(pathname, item);
    const exactPath = item.params ? item.to.replace("$slug", item.params.slug) : item.to;
    return (
      <Link
        key={exactPath}
        to={item.to}
        {...(item.params ? { params: item.params } : {})}
        onClick={closeMenus}
        aria-current={active ? (pathname === exactPath ? "page" : "location") : undefined}
        className={cn(className, focus, active && item.to !== "/build" && activeLink)}
        style={item.to === "/build" ? { background: "var(--gradient-gold)" } : undefined}
      >
        {label ??
          (item.to === "/pricing" && accountEmail && ownedCount > 0
            ? "My Premium Access"
            : item.label)}
      </Link>
    );
  };

  return (
    <header
      hidden={checkoutActive}
      data-html2canvas-ignore="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-40 print:hidden"
    >
      <div className="flex h-16 items-center justify-between gap-1 px-3 xl:pointer-events-auto xl:border-b xl:border-white/10 xl:bg-background/95 xl:px-5 xl:backdrop-blur">
        <button
          ref={menuButtonRef}
          type="button"
          aria-label="Menu"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => {
            setClinicalOpen(clinicalActive);
            setOpen(!open);
            setAccountOpen(false);
            setDesktopMenu("closed");
          }}
          className={cn(
            "pointer-events-auto flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-border bg-background/90 hover:border-primary/60 xl:hidden",
            focus,
          )}
        >
          {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
        </button>

        <Link
          to="/"
          onClick={closeMenus}
          className={cn("hidden shrink-0 rounded-md xl:block", focus)}
        >
          <img
            src="/brand/navigation-logo.svg"
            alt="Cosmic Dossier home"
            width={640}
            height={100}
            className="h-auto w-44 2xl:w-52"
          />
        </Link>

        <nav aria-label="Main navigation" className="hidden items-center xl:flex">
          {EXPLORE.map((item) => renderLink(item, topLink))}
          <div
            ref={desktopGroupRef}
            className="relative"
            onPointerEnter={(event) => {
              if (event.pointerType === "mouse") {
                setDesktopMenu((current) => (current === "closed" ? "hover" : current));
                setAccountOpen(false);
              }
            }}
            onPointerLeave={() => {
              if (!desktopGroupRef.current?.contains(document.activeElement)) {
                setDesktopMenu((current) => (current === "hover" ? "closed" : current));
              }
            }}
            onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget)) setDesktopMenu("closed");
            }}
          >
            <button
              ref={desktopButtonRef}
              type="button"
              aria-expanded={desktopOpen}
              aria-controls={desktopClinicalId}
              onClick={() => {
                setDesktopMenu((current) => (current === "click" ? "closed" : "click"));
                setAccountOpen(false);
              }}
              className={cn(topLink, "gap-1", focus, clinicalActive && activeLink)}
            >
              Conditions &amp; Therapy
              <ChevronDown
                size={15}
                aria-hidden="true"
                className={cn(
                  "transition-transform motion-reduce:transition-none",
                  desktopOpen && "rotate-180",
                )}
              />
            </button>
            <div
              id={desktopClinicalId}
              inert={!desktopOpen}
              aria-hidden={!desktopOpen}
              className={cn(
                "absolute top-full left-0 w-60 pt-2 transition-opacity motion-reduce:transition-none",
                desktopOpen ? "visible opacity-100" : "invisible pointer-events-none opacity-0",
              )}
            >
              <div className="panel flex flex-col bg-popover p-2">
                {CLINICAL.map((item) => renderLink(item))}
              </div>
            </div>
          </div>
        </nav>

        <div className="pointer-events-auto flex min-w-0 items-center gap-1">
          <nav aria-label="Account shortcuts" className="hidden items-center xl:flex">
            {accountEmail && renderLink(DASHBOARD, topLink)}
            {passAvailable && renderLink(PRICING, topLink)}
          </nav>
          <div
            ref={accountRef}
            className="relative"
            onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget)) setAccountOpen(false);
            }}
          >
            {accountStatus === "error" ? (
              renderLink(
                { label: "Check account", to: "/account" },
                cn(topLink, "rounded-full border border-border bg-background/90 px-3 text-primary"),
              )
            ) : !accountEmail ? (
              renderLink(
                { label: "Sign In", to: "/sign-in" },
                cn(topLink, "rounded-full border border-border bg-background/90 px-3 text-primary"),
              )
            ) : (
              <>
                <button
                  ref={accountButtonRef}
                  type="button"
                  aria-label="My Account"
                  aria-expanded={accountOpen}
                  aria-controls={accountId}
                  onClick={() => {
                    setAccountOpen(!accountOpen);
                    setOpen(false);
                    setDesktopMenu("closed");
                  }}
                  className={cn(
                    "inline-flex min-h-11 items-center gap-2 rounded-full border border-border bg-background/90 px-3 py-1 text-left text-xs hover:border-primary/60 xl:px-2.5",
                    focus,
                  )}
                >
                  <UserRound size={17} aria-hidden="true" className="hidden xl:block" />
                  <span className="xl:sr-only">
                    <span className="block">My Account</span>
                    {completeAccess ? (
                      <span className="block text-[0.65rem] text-primary">Complete access</span>
                    ) : ownedCount > 0 ? (
                      <span className="block text-[0.65rem] text-primary">
                        {ownedCount} of 3 unlocked
                      </span>
                    ) : null}
                  </span>
                  <ChevronDown
                    size={14}
                    aria-hidden="true"
                    className={cn(
                      "transition-transform motion-reduce:transition-none",
                      accountOpen && "rotate-180",
                    )}
                  />
                </button>
                <nav
                  id={accountId}
                  aria-label="Account"
                  hidden={!accountOpen}
                  className={cn(
                    "panel absolute top-full right-0 mt-2 w-56 bg-popover p-2 text-left",
                    accountOpen ? "flex flex-col" : "hidden",
                  )}
                >
                  {(completeAccess || ownedCount > 0) && (
                    <p className="px-3 py-2 text-xs text-primary">
                      {completeAccess ? "Complete access" : `${ownedCount} of 3 unlocked`}
                    </p>
                  )}
                  {renderLink(DASHBOARD)}
                  {(passAvailable || ownedCount > 0) &&
                    renderLink(PRICING, row, "Manage premium access")}
                  <a
                    href="/account"
                    onClick={closeMenus}
                    className={cn(row, focus, pathname === "/account" && activeLink)}
                    aria-current={pathname === "/account" ? "page" : undefined}
                  >
                    Account Settings
                  </a>
                  <button
                    type="button"
                    className={cn(row, "text-left text-muted-foreground", focus)}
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
              </>
            )}
          </div>
          {renderLink(BUILD, cn(cta, "hidden text-sm xl:inline-flex"))}
        </div>
      </div>

      <nav
        ref={drawerRef}
        id={panelId}
        aria-label="Site"
        hidden={!open}
        className={cn(
          "panel pointer-events-auto fixed top-16 left-3 max-h-[calc(100dvh-5rem)] w-[min(20rem,calc(100vw-1.5rem))] flex-col overflow-hidden bg-background shadow-xl xl:hidden",
          open ? "flex" : "hidden",
        )}
      >
        <Link
          to="/"
          onClick={closeMenus}
          className={cn("m-3 mb-1 block shrink-0 rounded-md p-2", focus)}
        >
          <img
            src="/brand/navigation-logo.svg"
            alt="Cosmic Dossier home"
            width={640}
            height={100}
            className="h-auto w-full"
          />
        </Link>
        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-3 py-1">
          {renderLink(HOME)}
          {accountEmail && renderLink(DASHBOARD)}
          {passAvailable && renderLink(PRICING)}

          <div className="mt-2 border-t border-white/10 pt-2">
            <p className="px-3 pb-1 text-[0.65rem] font-medium tracking-widest text-muted-foreground">
              EXPLORE
            </p>
            {EXPLORE.map((item) => renderLink(item))}
          </div>

          <button
            type="button"
            aria-expanded={clinicalOpen}
            aria-controls={mobileClinicalId}
            onClick={() => setClinicalOpen((current) => !current)}
            className={cn(
              row,
              "mt-1 w-full justify-between gap-2 text-left",
              focus,
              clinicalActive && activeLink,
            )}
          >
            Conditions &amp; Therapy
            <ChevronDown
              size={16}
              aria-hidden="true"
              className={cn(
                "shrink-0 transition-transform motion-reduce:transition-none",
                clinicalOpen && "rotate-180",
              )}
            />
          </button>
          <div
            id={mobileClinicalId}
            inert={!clinicalOpen}
            aria-hidden={!clinicalOpen}
            className={cn(
              "grid transition-[grid-template-rows,opacity] duration-200 motion-reduce:transition-none",
              clinicalOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
            )}
          >
            <div className="min-h-0 overflow-hidden">
              <div className="ml-3 border-l border-primary/25 pl-2">
                {CLINICAL.map((item) => renderLink(item))}
              </div>
            </div>
          </div>
        </div>
        <div className="shrink-0 border-t border-white/10 bg-background p-3">
          {renderLink(BUILD, cn(cta, "w-full font-display text-lg"))}
        </div>
      </nav>
    </header>
  );
}
