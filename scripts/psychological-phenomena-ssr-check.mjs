// Run against the built node-server preview.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const base =
  process.env.NAVIGATION_TEST_BASE ?? process.env.CLINICAL_TEST_BASE ?? "http://127.0.0.1:8080";
const canonical = "https://www.cosmicdossier.com";
const hub = "/guides/psychological-phenomena";
const article = "/articles/psychology-of-anthropomorphism-attachment-ai";
const attachmentPages = [
  "/attachment",
  "/attachment/secure",
  "/attachment/anxious",
  "/attachment/dismissive-avoidant",
  "/attachment/fearful-avoidant",
];

async function readPage(path) {
  const response = await fetch(base + path, { redirect: "manual" });
  assert.equal(response.status, 200, path);
  return (await response.text()).replace(/<!--[\s\S]*?-->/g, "");
}

function assertLink(html, path) {
  assert.ok(html.includes('href="' + path + '"'), path + " link");
}

function schemas(html) {
  return [
    ...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g),
  ].map(([, content]) => JSON.parse(content));
}

const sitemap = readFileSync(new URL("../public/sitemap.xml", import.meta.url), "utf8");
for (const path of [hub, article]) {
  assert.equal(sitemap.split("<loc>" + canonical + path + "</loc>").length, 2, path);
}
const directory = await readPage("/articles");
assertLink(directory, hub);
const hubHtml = await readPage(hub);
const articleHtml = await readPage(article);
for (const [path, html] of [
  [hub, hubHtml],
  [article, articleHtml],
]) {
  assert.equal([...html.matchAll(/rel="canonical"/g)].length, 1, path);
  assert.ok(html.includes('rel="canonical" href="' + canonical + path + '"'), path);
  assert.ok(html.includes('property="og:title"'), path);
  assert.ok(html.includes('property="og:description"'), path);
}
assertLink(hubHtml, article);
assertLink(articleHtml, hub);
assert.ok(hubHtml.includes("Dossier #87"));
assert.ok(articleHtml.includes("DOSSIER #87"));
assert.ok(articleHtml.includes("<table"));
assert.ok(articleHtml.includes("How Anthropomorphism &amp; AI May Show Up"));

const articleSchemas = schemas(articleHtml);
const articleNode = articleSchemas.find((node) => node["@type"] === "Article");
assert.equal(articleNode?.datePublished, "2027-01-01");
assert.equal(articleNode?.dateModified, "2027-01-01");
assert.equal(articleNode?.articleSection, "Psychological Phenomena");
const faq = articleSchemas.find((node) => node["@type"] === "FAQPage");
assert.equal(faq?.mainEntity.length, 3);
for (const question of faq.mainEntity) {
  assert.ok(articleHtml.includes(question.name), question.name);
}
assert.ok(schemas(hubHtml).some((node) => node["@type"] === "CollectionPage"));
for (const path of attachmentPages) {
  assertLink(articleHtml, path);
  assertLink(await readPage(path), article);
}
for (const slug of [
  "the-two-dimensions-of-attachment",
  "why-some-people-need-reassurance-constantly",
  "why-some-people-have-extremely-strong-inner-worlds",
]) {
  assertLink(articleHtml, "/articles/" + slug);
}

console.log(
  "PASS: Psychological Phenomena hub, Dossier #87, sitemap, schema, table, and reciprocal links.",
);
