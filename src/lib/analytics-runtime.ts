import { ANALYTICS_ID, analyticsPage, type AnalyticsConsent } from "./analytics-policy";

type AnalyticsWindow = Window & {
  dataLayer?: unknown[];
  gtag?: (...args: unknown[]) => void;
};

let initialized = false;
let previousPage: string | null = null;

export function syncAnalytics(pathname: string, consent: AnalyticsConsent | null) {
  if (typeof window === "undefined") return;
  const page =
    window.location.search || window.location.hash
      ? null
      : analyticsPage(window.location.origin, pathname, consent, import.meta.env.PROD);
  const w = window as AnalyticsWindow;
  const disableKey = `ga-disable-${ANALYTICS_ID}`;
  Object.assign(w, { [disableKey]: !page });

  if (!page) {
    previousPage = null;
    // Basic Consent Mode: do not load tags or emit denied-state cookieless pings.
    // ga-disable blocks further GA collection after a visitor withdraws consent
    // or navigates to a route outside the explicit public-page allowlist.
    return;
  }

  if (!initialized) {
    w.dataLayer = w.dataLayer ?? [];
    w.gtag = function () {
      // Google expects the arguments object in its command queue.
      // eslint-disable-next-line prefer-rest-params -- Preserve Google's documented command queue format.
      w.dataLayer?.push(arguments);
    };
    w.gtag("consent", "default", {
      analytics_storage: "denied",
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied",
    });
    w.gtag("consent", "update", { analytics_storage: "granted" });
    w.gtag("js", new Date());
    w.gtag("config", ANALYTICS_ID, {
      send_page_view: false,
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
      page_location: page,
      page_referrer: "",
      page_title: "Cosmic Dossier",
    });
    const script = document.createElement("script");
    script.async = true;
    script.referrerPolicy = "no-referrer";
    script.src = "https://www.googletagmanager.com/gtag/js?id=" + ANALYTICS_ID;
    document.head.appendChild(script);
    initialized = true;
  } else {
    w.gtag?.("consent", "update", { analytics_storage: "granted" });
  }

  if (previousPage !== page) {
    w.gtag?.("event", "page_view", {
      page_location: page,
      page_referrer: "",
      page_title: "Cosmic Dossier",
    });
    previousPage = page;
  }
}
