import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import type { ErrorComponentProps } from "@tanstack/react-router";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  useRouterState,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { SiteNav } from "@/components/cosmic/SiteNav";
import { DossierSyncProvider } from "@/components/cosmic/DossierSyncProvider";
import { PremiumAccessProvider } from "@/components/cosmic/PremiumAccessProvider";
import { canonicalUrl } from "@/lib/site";
import { AnalyticsConsentControls } from "@/components/cosmic/AnalyticsConsent";
import { syncAnalytics } from "@/lib/analytics-runtime";
import type { AnalyticsConsent } from "@/lib/analytics-policy";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Cosmic Dossier" },
      {
        name: "description",
        content:
          "Astrology, MBTI, Enneagram, attachment style and Big Five woven into one personality dossier.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "p:domain_verify", content: "5fbb5aba1a224dc22d1545245420763e" },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300&family=Karla:wght@300;400;500;700&family=JetBrains+Mono:wght@400&display=swap",
      },
      { rel: "icon", href: "/favicon.ico", type: "image/x-icon" },
      { rel: "icon", href: "/brand/favicon.svg", type: "image/svg+xml" },
      { rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function CanonicalTags() {
  const { pathname, isNotFound } = useRouterState({
    select: (s) => ({
      pathname: s.location.pathname,
      isNotFound: s.matches.some(
        (m) => m.status === "notFound" || (m as { _notFound?: boolean })._notFound === true,
      ),
    }),
  });
  if (isNotFound || !pathname || pathname.startsWith("/assessment/")) return null;
  const url = canonicalUrl(pathname);
  return (
    <>
      <link rel="canonical" href={url} />
      <meta property="og:url" content={url} />
    </>
  );
}

function SocialMetadataFallbacks() {
  const matches = useRouterState({ select: (state) => state.matches });
  const entries = matches.flatMap((match) => match.meta ?? []).reverse();
  const find = (key: "name" | "property" | "title", value?: string) => {
    for (const entry of entries) {
      if (!entry || typeof entry !== "object") continue;
      const meta = entry as Record<string, unknown>;
      if (key === "title") {
        if (typeof meta["title"] === "string") return meta["title"];
        continue;
      }
      if (meta[key] === value && typeof meta["content"] === "string") return meta["content"];
    }
    return undefined;
  };
  const title = find("property", "og:title") ?? find("title");
  const description = find("property", "og:description") ?? find("name", "description");
  const image = find("property", "og:image") ?? canonicalUrl("/brand/social-card.png");
  return (
    <>
      {title && !find("property", "og:title") && <meta property="og:title" content={title} />}
      {description && !find("property", "og:description") && (
        <meta property="og:description" content={description} />
      )}
      {title && !find("name", "twitter:title") && <meta name="twitter:title" content={title} />}
      {description && !find("name", "twitter:description") && (
        <meta name="twitter:description" content={description} />
      )}
      {!find("property", "og:image") && <meta property="og:image" content={image} />}
      {!find("name", "twitter:image") && <meta name="twitter:image" content={image} />}
      {!find("property", "og:site_name") && (
        <meta property="og:site_name" content="Cosmic Dossier" />
      )}
    </>
  );
}

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
        <CanonicalTags />
        <SocialMetadataFallbacks />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function SiteAnalytics() {
  const [consent, setConsent] = useState<AnalyticsConsent | null>(null);
  const router = useRouter();
  const href = useRouterState({ select: (s) => s.location.href });

  useEffect(() => {
    return router.subscribe("onBeforeNavigate", () => syncAnalytics("", null));
  }, [router]);

  useEffect(() => {
    syncAnalytics(href, consent);
  }, [href, consent]);

  useEffect(() => {
    return () => syncAnalytics("", null);
  }, []);

  return <AnalyticsConsentControls onConsentChange={setConsent} />;
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      <PremiumAccessProvider>
        <DossierSyncProvider>
          <SiteNav />
          <Outlet />
        </DossierSyncProvider>
      </PremiumAccessProvider>
      <footer className="border-t border-primary/15 px-5 py-8 text-center text-sm text-muted-foreground">
        <Link
          to="/"
          className="mx-auto mb-2 block w-fit rounded focus-visible:outline-2 focus-visible:outline-ring"
        >
          <img
            src="/brand/navigation-logo.svg"
            alt="Cosmic Dossier home"
            width={640}
            height={100}
            className="h-auto w-56 max-w-full"
          />
        </Link>
        <p className="mb-2 italic">The architecture of who you are.</p>
        <ul
          aria-label="Editorial principles"
          className="mx-auto mb-6 flex max-w-3xl flex-col flex-wrap justify-center gap-x-5 gap-y-1 text-xs text-primary sm:flex-row"
        >
          <li>Explanation without condemnation.</li>
          <li>Insight without prescription.</li>
          <li>Individuality without reduction.</li>
        </ul>
        <nav
          aria-label="Site information and support"
          className="mx-auto mb-8 grid max-w-5xl grid-cols-2 gap-8 border-y border-primary/15 py-8 text-left md:grid-cols-4"
        >
          <section>
            <h2 className="mb-3 font-medium text-primary">Explore</h2>
            <ul className="space-y-3">
              <li>
                <Link to="/build" className="hover:text-primary focus-visible:underline">
                  Build My Dossier
                </Link>
              </li>
              <li>
                <Link to="/tests" className="hover:text-primary focus-visible:underline">
                  Personality Assessments
                </Link>
              </li>
              <li>
                <Link to="/archetype" className="hover:text-primary focus-visible:underline">
                  Personality Archetypes
                </Link>
              </li>
              <li>
                <Link
                  to="/guides/astrology-and-synastry"
                  className="hover:text-primary focus-visible:underline"
                >
                  Astrology &amp; Synastry
                </Link>
              </li>
              <li>
                <Link to="/articles" className="hover:text-primary focus-visible:underline">
                  Educational Library
                </Link>
              </li>
            </ul>
          </section>
          <section>
            <h2 className="mb-3 font-medium text-primary">Cosmic Dossier</h2>
            <ul className="space-y-3">
              <li>
                <Link to="/about" className="hover:text-primary focus-visible:underline">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/methodology" className="hover:text-primary focus-visible:underline">
                  Our Methodology
                </Link>
              </li>
              <li>
                <Link
                  to="/editorial-standards"
                  className="hover:text-primary focus-visible:underline"
                >
                  Editorial Standards
                </Link>
              </li>
              <li>
                <Link to="/references" className="hover:text-primary focus-visible:underline">
                  References &amp; Research
                </Link>
              </li>
            </ul>
          </section>
          <section>
            <h2 className="mb-3 font-medium text-primary">Support</h2>
            <ul className="space-y-3">
              <li>
                <Link to="/contact" className="hover:text-primary focus-visible:underline">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link to="/faq" className="hover:text-primary focus-visible:underline">
                  Frequently Asked Questions
                </Link>
              </li>
              <li>
                <Link to="/billing" className="hover:text-primary focus-visible:underline">
                  Payments &amp; Billing
                </Link>
              </li>
              <li>
                <Link to="/account-data" className="hover:text-primary focus-visible:underline">
                  Account &amp; Data
                </Link>
              </li>
            </ul>
          </section>
          <section>
            <h2 className="mb-3 font-medium text-primary">Legal &amp; Privacy</h2>
            <ul className="space-y-3">
              <li>
                <Link to="/privacy" className="hover:text-primary focus-visible:underline">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms" className="hover:text-primary focus-visible:underline">
                  Terms of Use
                </Link>
              </li>
              <li>
                <Link to="/disclaimer" className="hover:text-primary focus-visible:underline">
                  Educational Disclaimer
                </Link>
              </li>
            </ul>
          </section>
        </nav>
        <nav
          aria-label="Clinical education resources"
          className="mx-auto flex max-w-5xl flex-wrap justify-center gap-x-5 gap-y-3"
        >
          <a href="/personality-disorders" className="hover:text-primary">
            Personality disorders
          </a>
          <a href="/anxiety-disorders" className="hover:text-primary">
            Anxiety disorders
          </a>
          <a href="/trauma" className="hover:text-primary">
            Trauma &amp; stressor-related patterns
          </a>
          <a href="/neurodevelopmental" className="hover:text-primary">
            Neurodevelopmental conditions
          </a>
          <a href="/mood-disorders" className="hover:text-primary">
            Mood Disorders
          </a>
          <a href="/psychotic-disorders" className="hover:text-primary">
            Psychotic Disorders
          </a>
          <a href="/therapy" className="hover:text-primary">
            Therapy &amp; treatment
          </a>
          <a href="/attachment" className="hover:text-primary">
            Attachment theory
          </a>
        </nav>
        <div className="mx-auto mt-8 max-w-5xl border-t border-primary/15 pt-6">
          <nav aria-label="Social media" className="flex flex-wrap justify-center gap-4">
            <a
              href="https://www.facebook.com/CosmicDossier/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Cosmic Dossier on Facebook (opens in a new tab)"
              className="inline-flex min-h-11 items-center gap-2 rounded px-2 text-primary hover:underline focus-visible:outline-2 focus-visible:outline-ring"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                width="18"
                height="18"
                fill="currentColor"
              >
                <path d="M14 8h3V4h-3c-3 0-5 2-5 5v3H6v4h3v8h4v-8h3l1-4h-4V9c0-1 0-1 1-1Z" />
              </svg>
              <span>Facebook</span>
            </a>
            <a
              href="https://www.instagram.com/cosmicdossierofficial/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Cosmic Dossier on Instagram (opens in a new tab)"
              className="inline-flex min-h-11 items-center gap-2 rounded px-2 text-primary hover:underline focus-visible:outline-2 focus-visible:outline-ring"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                width="18"
                height="18"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
              </svg>
              <span>Instagram</span>
            </a>
            <a
              href="https://www.pinterest.com/cosmicdossier/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Cosmic Dossier on Pinterest (opens in a new tab)"
              className="inline-flex min-h-11 items-center gap-2 rounded px-2 text-primary hover:underline focus-visible:outline-2 focus-visible:outline-ring"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                width="18"
                height="18"
                fill="currentColor"
              >
                <path d="M12 2a10 10 0 0 0-4 19l2-8c-1-3 1-5 3-4 2 1-1 5 0 6 3 2 6-3 4-7-3-5-10-2-10 3 0 1 0 2 1 3l-1 2C2 13 5 4 12 4c6 0 9 4 9 8 0 5-4 8-8 6l-2 4A10 10 0 1 0 12 2Z" />
              </svg>
              <span>Pinterest</span>
            </a>
            <a
              href="https://www.tiktok.com/@cosmicdossier1"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Cosmic Dossier on TikTok (opens in a new tab)"
              className="inline-flex min-h-11 items-center gap-2 rounded px-2 text-primary hover:underline focus-visible:outline-2 focus-visible:outline-ring"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                width="18"
                height="18"
                fill="currentColor"
              >
                <path d="M14 2h4c0 3 2 5 5 5v4c-2 0-4-1-5-2v8a7 7 0 1 1-7-7v4a3 3 0 1 0 3 3Z" />
              </svg>
              <span>TikTok</span>
            </a>
            <a
              href="https://www.youtube.com/channel/UCnD9XxQ0wJtNWQw1dF7lcbg"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Cosmic Dossier on YouTube (opens in a new tab)"
              className="inline-flex min-h-11 items-center gap-2 rounded px-2 text-primary hover:underline focus-visible:outline-2 focus-visible:outline-ring"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                width="18"
                height="18"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <rect x="2" y="5" width="20" height="14" rx="4" />
                <path d="m10 9 5 3-5 3Z" fill="currentColor" stroke="none" />
              </svg>
              <span>YouTube</span>
            </a>
          </nav>
          <p className="mt-5">
            <a href="mailto:support@cosmicdossier.com" className="hover:text-primary">
              support@cosmicdossier.com
            </a>
          </p>
          <p className="mt-3 text-xs">© {new Date().getFullYear()} Cosmic Dossier</p>
        </div>
        <p className="mt-4 text-xs">
          Educational resources, not a substitute for professional diagnosis or treatment.
        </p>
      </footer>
      <SiteAnalytics />
    </QueryClientProvider>
  );
}
