import { isAssessmentEnabled as isEvolutionaryEnabled } from "../src/lib/assessments/evolutionary/releaseConfig.mjs";
import { isAssessmentEnabled } from "../src/lib/assessments/comprehensive-psy5/releaseConfig.mjs";
import fs from "node:fs";
import { execFileSync } from "node:child_process";

const SITE_URL = "https://www.cosmicdossier.com";
const SITEMAP_PATH = "public/sitemap.xml";
const LASTMOD_PATH = new URL("./sitemap-lastmod.json", import.meta.url);
const recordedLastmod = JSON.parse(fs.readFileSync(LASTMOD_PATH, "utf8"));
const excludedPaths = new Set(["/account-data", "/billing"]);
const articleSources = new Map();
const articleLastmod = new Map();

const ARTICLE_FILES = [
  "src/lib/articles.ts",
  "src/lib/personalityArticles.ts",
  "src/lib/testArticles.ts",
  "src/lib/standaloneTestArticles.ts",
  "src/lib/seoBatchOneArticles.ts",
  "src/lib/seoBatchTwoArticles.ts",
  "src/lib/therapyArticles.ts",
  "src/lib/depthGuides.ts",
  "src/lib/socialMechanicsArticles.ts",
  "src/lib/psychologicalPhenomenaArticles.ts",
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
  const articleSource = fs.readFileSync(file, "utf8");
  for (const match of articleSource.matchAll(
    /(?:\bslug|"slug")\s*:\s*"([^"]+)"\s*,\s*dateModified\s*:\s*"([^"]+)"/g,
  )) {
    articleLastmod.set(match[1], match[2]);
  }
  for (const slug of getArticleSlugs(file)) {
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
      throw new Error(`Invalid article slug: ${slug}`);
    }

    articleSlugs.add(slug);
    articleSources.set(slug, file);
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

const staticUrls = existingUrls.filter(
  (url) => !url.startsWith(`${SITE_URL}/articles/`) && !excludedPaths.has(new URL(url).pathname),
);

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
allUrls.add(`${SITE_URL}/tests/locus-of-control-agency`);
allUrls.add(`${SITE_URL}/tests/narcissistic-dynamics`);
allUrls.add(`${SITE_URL}/tests/emotional-identity-flux`);
allUrls.add(`${SITE_URL}/tests/schema-modes`);
allUrls.add(`${SITE_URL}/tests/machiavellian-strategy`);
allUrls.add(`${SITE_URL}/tests/dissociative-absorption-experiences`);
allUrls.add(`${SITE_URL}/tests/codependency-fawn-response`);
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
  "references",
])
  allUrls.add(`${SITE_URL}/${slug}`);
allUrls.add(`${SITE_URL}/guides/personality-development`);
allUrls.add(`${SITE_URL}/guides/astrology-and-synastry`);
allUrls.add(`${SITE_URL}/guides/social-mechanics-and-influence`);
allUrls.add(`${SITE_URL}/guides/psychological-phenomena`);
for (const slug of [
  "attachment-relationships",
  "personality-types-traits",
  "astrology-symbolic-systems",
  "personality-development-psychodynamic-theory",
]) {
  allUrls.add(`${SITE_URL}/articles/${slug}`);
}

for (const slug of articleSlugs) {
  allUrls.add(`${SITE_URL}/articles/${slug}`);
}

if (allUrls.size < 100) {
  throw new Error("Generated sitemap unexpectedly small. Sitemap not modified.");
}

// A committed, URL-level editorial date ledger prevents shallow CI clones and unrelated shared
// source changes from silently setting every page to the deployment date. Explicit article
// dateModified values override the ledger. Newly introduced URLs without a ledger entry use
// their source's latest Git commit date; add a ledger entry when intentionally refreshing a page.
function sourceForPath(pathname) {
  const [section, slug] = pathname.slice(1).split("/");
  const candidates = [
    ...(section === "articles" && slug && articleSources.has(slug)
      ? [articleSources.get(slug)]
      : []),
    ...(section === "tests" && slug ? [`src/lib/tests/${slug}.ts`] : []),
    ...(section === "assessments" && slug ? [`src/routes/assessments.${slug}.tsx`] : []),
    `src/routes/${pathname === "/" ? "index" : pathname.slice(1)}.tsx`,
    `src/routes/${pathname.slice(1)}/index.tsx`,
    `src/lib/${section}.ts`,
    `src/routes/${section}/${section === "mbti" ? "$type" : "$slug"}.tsx`,
  ];
  return candidates.find((candidate) => candidate && fs.existsSync(candidate));
}

function lastmodFor(url) {
  const pathname = new URL(url).pathname;
  const articleSlug = pathname.startsWith("/articles/") ? pathname.slice(10) : "";
  let date = articleLastmod.get(articleSlug) ?? recordedLastmod[pathname];
  if (!date) {
    const source = sourceForPath(pathname);
    if (source) {
      try {
        date = execFileSync("git", ["log", "-1", "--format=%cs", "--", source], {
          encoding: "utf8",
          stdio: ["ignore", "pipe", "ignore"],
        }).trim();
      } catch {
        // CI may not include Git metadata. Never invent the current build date.
      }
    }
  }
  if (
    typeof date !== "string" ||
    !/^\d{4}-\d{2}-\d{2}$/.test(date) ||
    !Number.isFinite(Date.parse(date)) ||
    new Date(date).toISOString().slice(0, 10) !== date
  ) {
    throw new Error(
      `Missing or invalid lastmod for ${pathname}; update scripts/sitemap-lastmod.json.`,
    );
  }
  return date;
}

for (const url of allUrls) {
  if (excludedPaths.has(new URL(url).pathname)) allUrls.delete(url);
}

const xml = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...[...allUrls]
    .sort()
    .map((url) => `  <url><loc>${url}</loc><lastmod>${lastmodFor(url)}</lastmod></url>`),
  "</urlset>",
  "",
].join("\n");

fs.writeFileSync(SITEMAP_PATH, xml, "utf8");

console.log(`Found ${articleSlugs.size} unique articles.`);
console.log(`Preserved ${staticUrls.length} non-article URLs.`);
console.log(`Generated ${allUrls.size} sitemap URLs.`);
