// Run against the built node-server preview.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const base =
  process.env.NAVIGATION_TEST_BASE ?? process.env.CLINICAL_TEST_BASE ?? "http://127.0.0.1:8080";
const canonical = "https://www.cosmicdossier.com";
const sitemap = readFileSync(new URL("../public/sitemap.xml", import.meta.url), "utf8");
const hubs = [
  ["/articles/therapy-treatment-approaches", "/therapy", "18 guides"],
  ["/articles/anxiety-disorders", "/anxiety-disorders", "12 guides"],
  ["/articles/trauma-and-stressor-disorders", "/trauma", "9 guides"],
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
assert.equal(modalityLinks.length, 17);
assert.equal(new Set(modalityLinks).size, 17);
assert.ok(main.replace(/<!--[\s\S]*?-->/g, "").includes("18 guides"));
for (const slug of ["/articles/schema-therapy", "/articles/cognitive-processing-therapy"]) {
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
console.log("PASS: canonical hubs, 301 aliases, sitemap, all hub counts and 17 therapy guides.");
