import { isAssessmentEnabled as isEvolutionaryEnabled } from "../src/lib/assessments/evolutionary/releaseConfig.mjs";
import { isAssessmentEnabled } from "../src/lib/assessments/comprehensive-psy5/releaseConfig.mjs";
import fs from "node:fs";
import path from "node:path";

const SITE_URL = "https://www.cosmicdossier.com";
const SITEMAP_PATH = "public/sitemap.xml";

const ARTICLE_FILES = [
  "src/lib/articles.ts",
  "src/lib/personalityArticles.ts",
  "src/lib/testArticles.ts",
  "src/lib/standaloneTestArticles.ts",
  "src/lib/seoBatchOneArticles.ts",
  "src/lib/seoBatchTwoArticles.ts",
  "src/lib/therapyArticles.ts",
];

function getArticleSlugs(filePath) {
  const source = fs.readFileSync(filePath, "utf8");
  const pattern = /(?:\bslug|"slug")\s*:\s*"([^"]+)"/g;
  const slugs = [];

  for (const match of source.matchAll(pattern)) {
    slugs.push(match[1]);
  }

  return slugs;
}

const articleSlugs = new Set();

for (const file of ARTICLE_FILES) {
  for (const slug of getArticleSlugs(file)) {
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
      throw new Error(`Invalid article slug: ${slug}`);
    }

    articleSlugs.add(slug);
  }
}

if (articleSlugs.size === 0) {
  throw new Error("No article slugs found. Sitemap not modified.");
}

const originalXml = fs.readFileSync(SITEMAP_PATH, "utf8");

const existingUrls = [...originalXml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);

if (existingUrls.length < 100) {
  throw new Error("Existing sitemap appears incomplete. Sitemap not modified.");
}

const staticUrls = existingUrls.filter((url) => !url.startsWith(`${SITE_URL}/articles/`));

const allUrls = new Set(staticUrls);

// Rebuild published archetype URLs from the canonical registry.
const archetypeSlugs = getArticleSlugs("src/lib/archetypes.ts");

if (
  archetypeSlugs.length !== 8 ||
  new Set(archetypeSlugs).size !== 8 ||
  archetypeSlugs.some((slug) => !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug))
) {
  throw new Error("Invalid archetype registry.");
}

for (const url of allUrls) {
  if (url === `${SITE_URL}/archetype` || url.startsWith(`${SITE_URL}/archetype/`)) {
    allUrls.delete(url);
  }
}

allUrls.add(`${SITE_URL}/archetype`);
for (const slug of archetypeSlugs) {
  allUrls.add(`${SITE_URL}/archetype/${slug}`);
}

// Published free perceptual assessment.
allUrls.add(`${SITE_URL}/tests/perceptual-inkblot`);

// Rebuild clinical anxiety URLs from the published registry, not stale XML.
const anxietySource = fs.readFileSync("src/lib/anxiety-disorders.ts", "utf8");
const anxietyRegistry = anxietySource.match(
  /export const publishedAnxietySlugs:[^=]+=\s*\[([\s\S]*?)\];/,
);
if (!anxietyRegistry) throw new Error("Published anxiety registry not found.");
const anxietySlugs = [...anxietyRegistry[1].matchAll(/"([^"]+)"/g)].map((match) => match[1]);
const knownAnxietySlugs = new Set(getArticleSlugs("src/lib/anxiety-disorders.ts"));
if (
  !anxietySlugs.length ||
  anxietySlugs.some(
    (slug) => !knownAnxietySlugs.has(slug) || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug),
  )
) {
  throw new Error("Invalid published anxiety registry.");
}
for (const url of allUrls) {
  if (url.startsWith(`${SITE_URL}/anxiety-disorders/`)) allUrls.delete(url);
}
allUrls.add(`${SITE_URL}/anxiety-disorders`);
for (const slug of anxietySlugs) {
  if (slug !== "post-traumatic-stress-disorder")
    allUrls.add(`${SITE_URL}/anxiety-disorders/${slug}`);
}
for (const url of allUrls) {
  if (url.startsWith(`${SITE_URL}/trauma/`) || url.startsWith(`${SITE_URL}/therapy/`))
    allUrls.delete(url);
}
const traumaSlugs = getArticleSlugs("src/lib/trauma.ts");
if (!traumaSlugs.length || traumaSlugs.some((slug) => !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug))) {
  throw new Error("Invalid trauma registry.");
}
allUrls.add(`${SITE_URL}/trauma`);
allUrls.add(`${SITE_URL}/therapy`);
for (const slug of traumaSlugs) allUrls.add(`${SITE_URL}/trauma/${slug}`);
const neurodevelopmentalSlugs = getArticleSlugs("src/lib/neurodevelopmental.ts");
if (
  new Set(neurodevelopmentalSlugs).size !== 8 ||
  neurodevelopmentalSlugs.some((slug) => !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug))
) {
  throw new Error("Invalid neurodevelopmental registry.");
}
for (const url of allUrls) {
  if (url.startsWith(`${SITE_URL}/neurodevelopmental/`)) allUrls.delete(url);
}
allUrls.add(`${SITE_URL}/neurodevelopmental`);
for (const slug of neurodevelopmentalSlugs) allUrls.add(`${SITE_URL}/neurodevelopmental/${slug}`);
// Only published mood guides belong in the public sitemap.
for (const url of allUrls) {
  if (url.startsWith(`${SITE_URL}/mood-disorders/`)) allUrls.delete(url);
}
allUrls.add(`${SITE_URL}/mood-disorders`);
const moodSource = fs.readFileSync("src/lib/mood-disorders.ts", "utf8");
const moodRegistry = moodSource.match(/export const moodGuides:[^=]+=\s*\{([\s\S]*?)\n?\};/);
if (!moodRegistry) throw new Error("Published mood registry not found.");
const knownMoodSlugs = new Set(getArticleSlugs("src/lib/mood-disorders.ts"));
for (const match of moodRegistry[1].matchAll(/^  "([a-z0-9-]+)":/gm)) {
  if (!knownMoodSlugs.has(match[1])) throw new Error("Unknown mood guide slug.");
  allUrls.add(`${SITE_URL}/mood-disorders/${match[1]}`);
}
// Only published psychotic guides belong in the public sitemap.
for (const url of allUrls) {
  if (url.startsWith(`${SITE_URL}/psychotic-disorders/`)) allUrls.delete(url);
}
allUrls.add(`${SITE_URL}/psychotic-disorders`);
const psychoticSource = fs.readFileSync("src/lib/psychotic-disorders.ts", "utf8");
const psychoticRegistry = psychoticSource.match(
  /export const psychoticGuides:[^=]+=\s*\{([\s\S]*?)\n?\};/,
);
if (!psychoticRegistry) throw new Error("Published psychotic registry not found.");
const knownPsychoticSlugs = new Set(getArticleSlugs("src/lib/psychotic-disorders.ts"));
for (const match of psychoticRegistry[1].matchAll(/^  "?([a-z0-9-]+)"?:/gm)) {
  if (!knownPsychoticSlugs.has(match[1])) throw new Error("Unknown psychotic guide slug.");
  allUrls.add(`${SITE_URL}/psychotic-disorders/${match[1]}`);
}
const inventoryUrl = `${SITE_URL}/assessments/comprehensive-psy5-personality-inventory`;
allUrls.delete(inventoryUrl);
if (isAssessmentEnabled(process.env)) allUrls.add(inventoryUrl);
const evolutionaryUrl = `${SITE_URL}/assessments/evolutionary-personality-inventory`;
allUrls.delete(evolutionaryUrl);
if (isEvolutionaryEnabled(process.env)) allUrls.add(evolutionaryUrl);

const pricingUrl = `${SITE_URL}/pricing`;
allUrls.delete(pricingUrl);

if (
  process.env.COMPLETE_DOSSIER_ENABLED === "true" &&
  process.env.VERCEL_ENV === "production" &&
  isAssessmentEnabled(process.env) &&
  isEvolutionaryEnabled(process.env)
) {
  allUrls.add(pricingUrl);
}

allUrls.add(`${SITE_URL}/tests/dimensional-personality-style`);
allUrls.add(`${SITE_URL}/tests/relational-apperception`);
allUrls.add(`${SITE_URL}/tests/symbolic-metaphor`);
allUrls.add(`${SITE_URL}/tests/psychopathy-traits`);
allUrls.add(`${SITE_URL}/tests/narcissistic-dynamics`);
allUrls.add(`${SITE_URL}/tests/emotional-identity-flux`);
allUrls.add(`${SITE_URL}/articles`);
for (const slug of [
  "about",
  "methodology",
  "editorial-standards",
  "contact",
  "disclaimer",
  "faq",
  "privacy",
  "terms",
  "billing",
  "account-data",
  "references",
])
  allUrls.add(`${SITE_URL}/${slug}`);
allUrls.add(`${SITE_URL}/guides/personality-development`);
allUrls.add(`${SITE_URL}/guides/astrology-and-synastry`);
for (const slug of [
  "attachment-relationships",
  "personality-types-traits",
  "clinical-personality-disorders",
  "astrology-symbolic-systems",
  "therapy-treatment-approaches",
  "personality-development-psychodynamic-theory",
  "anxiety-disorders",
  "trauma-and-stressor-disorders",
]) {
  allUrls.add(`${SITE_URL}/articles/${slug}`);
}

for (const slug of articleSlugs) {
  allUrls.add(`${SITE_URL}/articles/${slug}`);
}

if (allUrls.size < 100) {
  throw new Error("Generated sitemap unexpectedly small. Sitemap not modified.");
}

const xml = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...[...allUrls].sort().map((url) => `  <url><loc>${url}</loc></url>`),
  "</urlset>",
  "",
].join("\n");

fs.writeFileSync(SITEMAP_PATH, xml, "utf8");

console.log(`Found ${articleSlugs.size} unique articles.`);
console.log(`Preserved ${staticUrls.length} non-article URLs.`);
console.log(`Generated ${allUrls.size} sitemap URLs.`);
