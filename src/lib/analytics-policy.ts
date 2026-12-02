export const ANALYTICS_ID = "G-36J088Y83E";
export const ANALYTICS_ORIGIN = "https://www.cosmicdossier.com";
export const ANALYTICS_CONSENT_KEY = "cosmic-analytics-consent-v1";

export type AnalyticsConsent = "granted" | "denied";

const PUBLIC_PATHS = new Set([
  "/",
  "/articles",
  "/articles/attachment-relationships",
  "/articles/personality-types-traits",
  "/articles/clinical-personality-disorders",
  "/articles/psychology-research-guides",
  "/articles/therapy-treatment-approaches",
  "/mbti",
  "/attachment",
  "/personality-disorders",
  "/zodiac",
]);

// Deliberately exclude dynamic slugs until their public content is verified.
// Never derive analytics payloads from arbitrary URLs, titles or user input.
export function analyticsPage(
  origin: string,
  pathname: string,
  consent: AnalyticsConsent | null,
  production: boolean,
): string | null {
  if (!production || origin !== ANALYTICS_ORIGIN || consent !== "granted") return null;
  const path = pathname === "/" ? pathname : pathname.replace(/\/$/, "");
  return PUBLIC_PATHS.has(path) ? ANALYTICS_ORIGIN + path : null;
}
