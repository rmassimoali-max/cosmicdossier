// Run against the built node-server preview.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const base =
  process.env.NAVIGATION_TEST_BASE ?? process.env.CLINICAL_TEST_BASE ?? "http://127.0.0.1:8080";
const canonical = "https://www.cosmicdossier.com";
const sitemap = readFileSync(new URL("../public/sitemap.xml", import.meta.url), "utf8");
const hubs = [
  ["/articles/therapy-treatment-approaches", "/therapy", "20 guides"],
  ["/articles/anxiety-disorders", "/anxiety-disorders", "12 guides"],
  ["/articles/trauma-and-stressor-disorders", "/trauma", "11 guides"],
  [
    "/articles/clinical-personality-disorders",
    "/personality-disorders",
    "15 guides &amp; case files",
  ],
  [null, "/neurodevelopmental", "9 guides"],
];

const articleResponse = await fetch(base + "/articles");
assert.equal(articleResponse.status, 200);
const articles = await articleResponse.text();
for (const [alias, target, count] of hubs) {
  if (alias) {
    const redirect = await fetch(base + alias, { redirect: "manual" });
    assert.equal(redirect.status, 301, alias);
    assert.equal(new URL(redirect.headers.get("location"), base).pathname, target);
    assert.ok(!sitemap.includes("<loc>" + canonical + alias + "</loc>"));
  }
  assert.ok(sitemap.includes("<loc>" + canonical + target + "</loc>"));
  const tile = [...articles.matchAll(/<a\b[^>]*>[\s\S]*?<\/a>/g)].find(
    ([link]) => link.includes('href="' + target + '"') && link.includes("Explore topic"),
  )?.[0];
  assert.ok(tile?.includes(count), target + " count");

  const response = await fetch(base + target, { redirect: "manual" });
  assert.equal(response.status, 200, target);
  const html = await response.text();
  assert.equal([...html.matchAll(/rel="canonical"/g)].length, 1, target);
  assert.ok(html.includes('rel="canonical" href="' + canonical + target + '"'), target);
}

const therapy = await (await fetch(base + "/therapy")).text();
const main = therapy.match(/<main[\s\S]*?<\/main>/)?.[0] ?? "";
const modalityLinks = [...main.matchAll(/<a\b[^>]*href="(\/articles\/[^"]+)"[^>]*>[\s\S]*?<\/a>/g)]
  .filter(([card]) => card.includes("Dossier #"))
  .map(([, href]) => href);
assert.equal(modalityLinks.length, 19);
assert.equal(new Set(modalityLinks).size, 19);
assert.ok(main.replace(/<!--[\s\S]*?-->/g, "").includes("20 guides"));
for (const slug of [
  "/articles/schema-therapy",
  "/articles/cognitive-processing-therapy",
  "/articles/mentalization-based-treatment-mbt",
  "/articles/transference-focused-psychotherapy-tfp",
]) {
  assert.ok(modalityLinks.includes(slug));
}
for (const path of modalityLinks) {
  const response = await fetch(base + path, { redirect: "manual" });
  assert.equal(response.status, 200, path);
  await response.text();
}

const clinical = await (await fetch(base + "/personality-disorders")).text();
for (const path of [
  "/articles/personality-traits-vs-personality-disorders",
  "/articles/psychopathy-vs-sociopathy-vs-antisocial-personality-disorder",
  "/articles/understanding-the-dark-triad",
  "/tests/dimensional-personality-style",
]) {
  assert.ok(clinical.includes('href="' + path + '"'), path);
}
console.log("PASS: canonical hubs, 301 aliases, sitemap, all hub counts and 19 therapy guides.");

const schemaPath = "/articles/schema-therapy";
const didPath = "/trauma/dissociative-identity-disorder";
const dpdrPath = "/trauma/depersonalization-derealization-disorder";
const paths = [schemaPath, didPath, dpdrPath];
const pages = new Map();
async function readPage(path) {
  if (!pages.has(path)) {
    const response = await fetch(base + path, { redirect: "manual" });
    assert.equal(response.status, 200, path);
    pages.set(path, await response.text());
  }
  return pages.get(path);
}
function assertLink(html, path) {
  assert.ok(html.includes('href="' + path + '"'), path + " link");
}

for (const path of paths) {
  const html = await readPage(path);
  assert.ok(html.includes('rel="canonical" href="' + canonical + path + '"'), path);
  assert.ok(sitemap.includes("<loc>" + canonical + path + "</loc>"), path);
  const schemas = [
    ...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g),
  ].map(([, content]) => JSON.parse(content));
  assert.ok(
    schemas.some((node) => node["@type"] === "Article"),
    path + " Article",
  );
  assert.ok(
    schemas.some((node) => node["@type"] === "FAQPage"),
    path + " FAQPage",
  );
  assert.ok(html.includes("Crisis Text Line"), path + " crisis resources");
}
const schemaPage = await readPage(schemaPath);
const withoutComments = (html) => html.replace(/<!--[\s\S]*?-->/g, "");
const schemaNumber = withoutComments(schemaPage).match(/DOSSIER #(\d+)/)?.[1];
const schemaCard = [
  ...main.matchAll(/<a\b[^>]*href="\/articles\/schema-therapy"[^>]*>[\s\S]*?<\/a>/g),
].find(([card]) => card.includes("Dossier #"))?.[0];
assert.ok(
  schemaNumber && schemaCard && withoutComments(schemaCard).includes("Dossier #" + schemaNumber),
  "Schema Therapy retains card number",
);
for (const path of [
  "/tests/maladaptive-schemas",
  "/attachment",
  "/articles/internal-family-systems-ifs-therapy",
  "/articles/gestalt-therapy",
  "/personality-disorders/avoidant",
  "/personality-disorders/borderline",
  "/personality-disorders/dependent",
  "/personality-disorders/narcissistic",
  "/personality-disorders/obsessive-compulsive",
]) {
  assertLink(schemaPage, path);
  assertLink(await readPage(path), schemaPath);
}
for (const path of [
  "/articles",
  "/trauma",
  "/trauma/complex-ptsd",
  "/trauma/dissociation-and-dissociative-responses",
  "/articles/internal-family-systems-ifs-therapy",
  "/personality-disorders/borderline",
  "/personality-disorders/schizoid",
  "/personality-disorders/schizotypal",
]) {
  const html = await readPage(path);
  // Verify body links independently of the shared navigation.
  const body = html.match(/<main[\s\S]*?<\/main>/)?.[0] ?? "";
  assertLink(body, didPath);
  assertLink(body, dpdrPath);
}
assertLink(await readPage(didPath), dpdrPath);
assertLink(await readPage(dpdrPath), didPath);
console.log(
  "PASS: Schema Therapy dossier #" +
    schemaNumber +
    ", assessment and reciprocal links, DID and DPDR routes, schema, canonical URLs and crisis resources.",
);

const mbtPath = "/articles/mentalization-based-treatment-mbt";
const tfpPath = "/articles/transference-focused-psychotherapy-tfp";
const bridgePath = "/articles/karpman-drama-triangle-vs-object-relations";
const attachmentHub = "/articles/attachment-relationships";
const developmentHub = "/articles/personality-development-psychodynamic-theory";

for (const [path, number] of [
  [mbtPath, 77],
  [tfpPath, 78],
  [bridgePath, 79],
]) {
  const html = await readPage(path);
  assert.ok(withoutComments(html).includes("DOSSIER #" + number), path + " dossier number");
  assert.ok(html.includes('rel="canonical" href="' + canonical + path + '"'), path);
  assert.ok(sitemap.includes("<loc>" + canonical + path + "</loc>"), path);
  const schemas = [
    ...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g),
  ].map(([, content]) => JSON.parse(content));
  assert.ok(
    schemas.some((node) => node["@type"] === "Article"),
    path + " Article",
  );
  assert.ok(
    schemas.some((node) => node["@type"] === "FAQPage"),
    path + " FAQPage",
  );
}

for (const path of [attachmentHub, developmentHub]) {
  assertLink(await readPage(path), bridgePath);
}
assert.ok(withoutComments(await readPage(attachmentHub)).includes("17 guides &amp; case files"));
const attachmentTile = [...articles.matchAll(/<a\b[^>]*>[\s\S]*?<\/a>/g)].find(
  ([link]) => link.includes('href="' + attachmentHub + '"') && link.includes("Explore topic"),
)?.[0];
assert.ok(attachmentTile?.includes("17 guides &amp; case files"), attachmentHub + " count");

for (const [path, relatedPaths] of [
  [
    mbtPath,
    [
      "/attachment",
      "/personality-disorders/borderline",
      "/articles/psychodynamic-therapy",
      "/articles/dialectical-behavior-therapy-dbt",
      "/tests/attachment-style",
      "/tests/emotional-identity-flux",
    ],
  ],
  [
    tfpPath,
    [
      mbtPath,
      "/personality-disorders/borderline",
      "/personality-disorders/narcissistic",
      "/articles/kernberg-levels-of-personality-organization",
      "/articles/elinor-greenberg-personality-adaptations",
      "/articles/masterson-developmental-self-object-relations",
    ],
  ],
  [
    bridgePath,
    [
      "/articles/karpman-drama-triangle",
      "/articles/codependency-vs-anxious-attachment",
      "/articles/kernberg-levels-of-personality-organization",
      "/articles/masterson-developmental-self-object-relations",
      "/articles/defense-mechanisms-examples",
      "/tests/relational-apperception",
      "/tests/defense-mechanisms",
      "/tests/maladaptive-schemas",
    ],
  ],
]) {
  for (const relatedPath of relatedPaths) {
    assertLink(await readPage(path), relatedPath);
    assertLink(await readPage(relatedPath), path);
  }
}
assert.ok((await readPage(tfpPath)).includes("<table"), "TFP comparison table");
console.log(
  "PASS: dossiers 77–79, hub placement, counts, schema, reciprocal links and comparison table.",
);

const socialHubPath = "/guides/social-mechanics-and-influence";
const persuasionPath = "/articles/the-architecture-of-covert-persuasion";
const statusPath = "/articles/dominance-vs-prestige-status-psychology";
const impressionPath = "/articles/impression-management-and-social-camouflage";
const empathyPath = "/articles/cold-empathy-vs-hot-empathy";
const resistancePath = "/articles/psychological-reactance-and-autonomy-threat";
const consensusPath = "/articles/manufactured-consensus-and-social-pressure";
const reciprocityPath = "/articles/strategic-reciprocity-and-engineered-obligation";
const agencyPath = "/tests/locus-of-control-agency";
const socialHub = await readPage(socialHubPath);
const persuasion = await readPage(persuasionPath);
const statusPage = await readPage(statusPath);
const impression = await readPage(impressionPath);
const empathy = await readPage(empathyPath);
const resistance = await readPage(resistancePath);
const consensus = await readPage(consensusPath);
const reciprocity = await readPage(reciprocityPath);
for (const [path, html] of [
  [socialHubPath, socialHub],
  [persuasionPath, persuasion],
  [statusPath, statusPage],
  [impressionPath, impression],
  [empathyPath, empathy],
  [resistancePath, resistance],
  [consensusPath, consensus],
  [reciprocityPath, reciprocity],
]) {
  assert.equal([...html.matchAll(/rel="canonical"/g)].length, 1, path);
  assert.ok(html.includes('rel="canonical" href="' + canonical + path + '"'), path);
  assert.ok(sitemap.includes("<loc>" + canonical + path + "</loc>"), path);
}
assertLink(articles, socialHubPath);
assertLink(socialHub, persuasionPath);
assertLink(persuasion, socialHubPath);
assertLink(socialHub, statusPath);
assertLink(statusPage, socialHubPath);
assertLink(statusPage, persuasionPath);
assertLink(persuasion, statusPath);
assert.ok(withoutComments(socialHub).includes("8 guides &amp; case files"));
const socialTile = [...articles.matchAll(/<a\b[^>]*>[\s\S]*?<\/a>/g)].find(
  ([link]) => link.includes('href="' + socialHubPath + '"') && link.includes("Explore topic"),
)?.[0];
assert.ok(socialTile?.includes("8 guides &amp; case files"), "Social Mechanics directory count");
assert.ok(!socialHub.includes("The Hidden Architecture of Status"));
assert.ok(!socialHub.includes("Impression Management: The Psychology of Social Performance"));
assertLink(socialHub, impressionPath);
assertLink(socialHub, empathyPath);
assertLink(socialHub, resistancePath);
assertLink(socialHub, consensusPath);
assertLink(socialHub, reciprocityPath);
assert.ok(withoutComments(reciprocity).includes("DOSSIER #86"));
assert.equal([...reciprocity.matchAll(/<table\b/g)].length, 1, "Reciprocity mechanism comparison");
assert.ok(
  reciprocity.includes("Underlying Leverage Mechanism") &&
    reciprocity.includes("Mutual reciprocity"),
);
assertLink(reciprocity, agencyPath);
assertLink(reciprocity, "/tests/dimensional-personality-style");
assert.ok(reciprocity.includes("https://doi.org/10.1037/h0076284"));
assert.ok(reciprocity.includes("https://doi.org/10.1016/0022-1031(71)90025-4"));
assert.ok(!withoutComments(socialHub).includes("In development"));
assert.ok(withoutComments(consensus).includes("DOSSIER #85"));
assert.equal(
  [...consensus.matchAll(/<table\b/g)].length,
  3,
  "Consensus mechanism, loop and response tables",
);
assert.ok(
  consensus.includes("What the Observer May Misinterpret") &&
    consensus.includes("Relevant Verification"),
);
assertLink(consensus, agencyPath);
assertLink(consensus, "/tests/dimensional-personality-style");
const culturalDimensionsPath = "/articles/cultural-dimensions-theory";
assertLink(consensus, culturalDimensionsPath);
assertLink(await readPage(culturalDimensionsPath), consensusPath);
const completedSpokes = [
  [persuasionPath, persuasion],
  [statusPath, statusPage],
  [impressionPath, impression],
  [empathyPath, empathy],
  [resistancePath, resistance],
  [consensusPath, consensus],
  [reciprocityPath, reciprocity],
];
for (const [path, html] of completedSpokes) {
  assertLink(socialHub, path);
  assertLink(html, socialHubPath);
  for (const [otherPath] of completedSpokes) {
    if (otherPath !== path) assertLink(html, otherPath);
  }
}

assertLink(resistance, socialHubPath);
assert.ok(withoutComments(resistance).includes("DOSSIER #84"));
assert.equal(
  [...resistance.matchAll(/<table\b/g)].length,
  3,
  "Resistance process, matrix and comparison tables",
);
assert.ok(
  resistance.includes("Independent Judgment") &&
    resistance.includes("Externally Controlled Compliance"),
);
assertLink(resistance, agencyPath);
assertLink(await readPage(agencyPath), resistancePath);
assertLink(resistance, "/tests/dimensional-personality-style");
for (const path of [
  persuasionPath,
  statusPath,
  impressionPath,
  empathyPath,
  "/articles/psychological-reactance",
]) {
  assertLink(resistance, path);
  assertLink(await readPage(path), resistancePath);
}

assertLink(empathy, socialHubPath);
assert.ok(!socialHub.includes("Cognitive Empathy Without Emotional Resonance"));
assert.ok(withoutComments(empathy).includes("DOSSIER #83"));
assert.equal([...empathy.matchAll(/<table\b/g)].length, 3, "Empathy comparison tables and matrix");
assert.ok(
  empathy.includes("Cold Empathy (Cognitive)") && empathy.includes("Hot Empathy (Affective)"),
);
assertLink(empathy, "/tests/dimensional-personality-style");
for (const path of [
  persuasionPath,
  statusPath,
  impressionPath,
  "/articles/psychological-reactance",
  "/articles/understanding-the-dark-triad",
]) {
  assertLink(empathy, path);
  assertLink(await readPage(path), empathyPath);
}
assertLink(impression, socialHubPath);
assertLink(impression, persuasionPath);
assertLink(impression, statusPath);
assertLink(persuasion, impressionPath);
assertLink(statusPage, impressionPath);
assert.ok(withoutComments(impression).includes("DOSSIER #82"));
assert.equal(
  [...impression.matchAll(/<table\b/g)].length,
  2,
  "Impression management comparison tables",
);
assert.ok(
  impression.includes("Underlying Social Lever") && impression.includes("Tell When Incongruent"),
);
for (const path of [
  "/articles/cognitive-function-stacks",
  "/articles/psychological-reactance",
  "/articles/understanding-the-dark-triad",
  "/tests/dimensional-personality-style",
]) {
  assertLink(impression, path);
}
for (const path of [
  "/articles/cognitive-function-stacks",
  "/articles/psychological-reactance",
  "/articles/understanding-the-dark-triad",
]) {
  assertLink(await readPage(path), impressionPath);
}
assert.ok(withoutComments(statusPage).includes("DOSSIER #81"));
assert.equal([...statusPage.matchAll(/<table\b/g)].length, 3, "Status comparison tables");
assert.ok(statusPage.includes("Dominance Strategy") && statusPage.includes("Prestige Strategy"));
for (const path of [
  "/articles/psychological-reactance",
  "/articles/understanding-the-dark-triad",
  "/tests/dimensional-personality-style",
]) {
  assertLink(statusPage, path);
}
for (const path of [
  "/articles/psychological-reactance",
  "/articles/understanding-the-dark-triad",
]) {
  assertLink(await readPage(path), statusPath);
}
assert.ok(withoutComments(persuasion).includes("DOSSIER #80"));
assert.ok(persuasion.includes("<table"), "Persuasion comparison table");
for (const path of [
  "/articles/psychological-reactance",
  "/articles/understanding-the-dark-triad",
  "/tests/dimensional-personality-style",
]) {
  assertLink(persuasion, path);
}
for (const path of [
  "/articles/psychological-reactance",
  "/articles/understanding-the-dark-triad",
]) {
  assertLink(await readPage(path), persuasionPath);
}
const schemaNodes = (html) =>
  [...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].map(
    ([, content]) => JSON.parse(content),
  );
const socialSchemas = schemaNodes(socialHub);
const persuasionSchemas = schemaNodes(persuasion);
const socialCollection = socialSchemas.find((node) => node["@type"] === "CollectionPage");
assert.ok(socialCollection);
assert.deepEqual(
  socialCollection.mainEntity.itemListElement.map((entry) => entry.url),
  [
    canonical + persuasionPath,
    canonical + statusPath,
    canonical + impressionPath,
    canonical + empathyPath,
    canonical + resistancePath,
    canonical + consensusPath,
    canonical + reciprocityPath,
  ],
);
assert.ok(socialSchemas.some((node) => node["@type"] === "BreadcrumbList"));
assert.ok(persuasionSchemas.some((node) => node["@type"] === "Article"));
assert.ok(persuasionSchemas.some((node) => node["@type"] === "BreadcrumbList"));
assert.equal(persuasionSchemas.find((node) => node["@type"] === "FAQPage")?.mainEntity.length, 4);
const statusSchemas = schemaNodes(statusPage);
assert.ok(statusSchemas.some((node) => node["@type"] === "Article"));
assert.ok(statusSchemas.some((node) => node["@type"] === "BreadcrumbList"));
assert.equal(statusSchemas.find((node) => node["@type"] === "FAQPage")?.mainEntity.length, 4);
const impressionSchemas = schemaNodes(impression);
assert.ok(impressionSchemas.some((node) => node["@type"] === "Article"));
assert.ok(impressionSchemas.some((node) => node["@type"] === "BreadcrumbList"));
assert.equal(impressionSchemas.find((node) => node["@type"] === "FAQPage")?.mainEntity.length, 4);
const empathySchemas = schemaNodes(empathy);
assert.ok(empathySchemas.some((node) => node["@type"] === "Article"));
assert.ok(empathySchemas.some((node) => node["@type"] === "BreadcrumbList"));
assert.equal(empathySchemas.find((node) => node["@type"] === "FAQPage")?.mainEntity.length, 4);
const resistanceSchemas = schemaNodes(resistance);
assert.ok(resistanceSchemas.some((node) => node["@type"] === "Article"));
assert.ok(resistanceSchemas.some((node) => node["@type"] === "BreadcrumbList"));
assert.equal(resistanceSchemas.find((node) => node["@type"] === "FAQPage")?.mainEntity.length, 4);
const consensusSchemas = schemaNodes(consensus);
assert.ok(consensusSchemas.some((node) => node["@type"] === "Article"));
assert.ok(consensusSchemas.some((node) => node["@type"] === "BreadcrumbList"));
assert.equal(consensusSchemas.find((node) => node["@type"] === "FAQPage")?.mainEntity.length, 4);
const reciprocitySchemas = schemaNodes(reciprocity);
assert.ok(reciprocitySchemas.some((node) => node["@type"] === "Article"));
assert.ok(reciprocitySchemas.some((node) => node["@type"] === "BreadcrumbList"));
assert.equal(reciprocitySchemas.find((node) => node["@type"] === "FAQPage")?.mainEntity.length, 4);
for (const unpublished of [
  "the-hidden-architecture-of-status",
  "impression-management-and-social-performance",
  "cognitive-empathy-and-reading-people",
]) {
  assert.ok(!sitemap.includes("<loc>" + canonical + "/articles/" + unpublished + "</loc>"));
  assert.ok(!socialHub.includes('href="/articles/' + unpublished + '"'));
}
console.log(
  "PASS: Social Mechanics hub, dossiers #80–86, reciprocal links, canonical URLs, schema, and published-only sitemap.",
);
