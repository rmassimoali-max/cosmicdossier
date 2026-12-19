export const ANALYTICS_ID = "G-36J088Y83E";
export const ANALYTICS_ORIGIN = "https://www.cosmicdossier.com";
export const ANALYTICS_CONSENT_KEY = "cosmic-analytics-consent-v1";

export type AnalyticsConsent = "granted" | "denied";

const PUBLIC_PATHS = new Set([
  "/",
  "/articles",
  "/articles/attachment-relationships",
  "/articles/personality-types-traits",
  "/articles/psychology-research-guides",
  "/articles/therapy-treatment-approaches",
  "/therapy",
  "/mbti",
  "/attachment",
  "/zodiac",
  "/archetype",
  "/archetype/the-empath",
  "/archetype/the-firestarter",
  "/archetype/the-harmonizer",
  "/archetype/the-maverick",
  "/archetype/the-observer",
  "/archetype/the-strategist",
  "/archetype/the-visionary",
  "/archetype/the-warden",
  "/mbti/enfj",
  "/mbti/enfp",
  "/mbti/entj",
  "/mbti/entp",
  "/mbti/esfj",
  "/mbti/esfp",
  "/mbti/estj",
  "/mbti/estp",
  "/mbti/infj",
  "/mbti/infp",
  "/mbti/intj",
  "/mbti/intp",
  "/mbti/isfj",
  "/mbti/isfp",
  "/mbti/istj",
  "/mbti/istp",
  "/zodiac/aquarius",
  "/zodiac/aries",
  "/zodiac/cancer",
  "/zodiac/capricorn",
  "/zodiac/gemini",
  "/zodiac/leo",
  "/zodiac/libra",
  "/zodiac/pisces",
  "/zodiac/sagittarius",
  "/zodiac/scorpio",
  "/zodiac/taurus",
  "/zodiac/virgo",
]);

// Explicit public informational paths only; clinical and assessment routes remain excluded.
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
