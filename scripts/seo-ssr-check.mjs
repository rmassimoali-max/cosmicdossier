// Run after a production-preset build: node scripts/seo-ssr-check.mjs
// Exercise the actual built request handler, without a deployment or external accounts.
import assert from "node:assert/strict";

Object.assign(process.env, {
  VERCEL_ENV: "production",
  EVOLUTIONARY_ASSESSMENT_ENABLED: "true",
  EVOLUTIONARY_INTEGRATION_VERIFIED: "true",
});
const { default: app } = await import("../.vercel/output/functions/__server.func/index.mjs");

const base = "https://www.cosmicdossier.com";
const reass = "/articles/why-some-people-need-reassurance-constantly";
const pleasing = "/articles/the-psychology-of-people-pleasing";
const codependency = "/articles/codependency-vs-anxious-attachment";
const evo = "/assessments/evolutionary-personality-inventory";
const dim = "/tests/dimensional-personality-style";
const hsp = "/tests/highly-sensitive-person";
const resilience = "/tests/resilience";
const love = "/tests/love-styles";
const loveArticle = "/articles/the-five-love-languages";
const hspArticle = "/articles/what-high-sensitivity-actually-is";
const resilienceArticle = "/articles/what-resilience-really-means";
const clinical = "/articles/clinical-personality-disorders";
const mbtiLinks = ["/mbti/esfp", "/mbti/esfj"];
const attachmentLinks = ["/tests/attachment-style", "/attachment/anxious", codependency];

const cases = {
  "/account-data": [],
  "/billing": [],
  [evo]: [dim, clinical],
  [dim]: [evo, clinical],
  [hsp]: [hspArticle],
  [resilience]: [resilienceArticle],
  [love]: [loveArticle],
  [loveArticle]: [love, "/mbti", "/attachment/anxious"],
  [clinical]: [dim],
  [hspArticle]: [hsp],
  [resilienceArticle]: [resilience],
  "/mbti": mbtiLinks,
  "/articles/cognitive-function-stacks": mbtiLinks,
  "/articles/cognitive-functions-explained": mbtiLinks,
  [reass]: attachmentLinks,
  [pleasing]: attachmentLinks,
  [codependency]: [reass, pleasing],
  "/attachment/anxious": [reass, pleasing],
  "/articles": [reass, pleasing],
};

function schemas(html) {
  return [
    ...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g),
  ].flatMap(([, raw]) => {
    const json = JSON.parse(raw);
    return json["@graph"] ?? [json];
  });
}
function bodyContent(html) {
  return html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "");
}
function plainText(html) {
  return html
    .replace(/<[^>]+>/g, "")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/\s+/g, " ")
    .trim();
}

for (const [pathname, links] of Object.entries(cases)) {
  const response = await app.fetch(new Request(base + pathname));
  assert.equal(response.status, 200, pathname);
  const html = await response.text();
  const content = bodyContent(html);
  const main = content.match(/<main[\s\S]*?<\/main>/)?.[0] ?? content;
  assert.equal([...main.matchAll(/<h1\b/g)].length, 1, pathname + " H1 count");
  assert.ok(html.includes(`rel="canonical" href="${base + pathname}"`), pathname + " canonical");
  const noindex = /<meta[^>]*name="robots"[^>]*content="[^"]*noindex[^"]*nofollow/.test(html);
  assert.equal(noindex, ["/billing", "/account-data"].includes(pathname), pathname + " robots");
  for (const link of links) {
    assert.ok(
      main.match(/<a\b[^>]*>/g)?.some((tag) => tag.includes(`href="${link}"`)),
      pathname + " → " + link,
    );
  }
  if ([dim, hsp, resilience].includes(pathname)) {
    assert.ok(plainText(main).includes("Sample Items & What Scores Mean"), pathname);
    assert.ok(plainText(main).includes("Lower scores:"), pathname);
    assert.ok(plainText(main).includes("Higher scores:"), pathname);
  }
  if (pathname === evo) {
    for (const heading of [
      "What It Measures",
      "The Personality Styles & Distress Domains",
      "Methodology & Scoring",
      "Frequently Asked Questions",
    ]) {
      assert.ok(plainText(main).includes(heading), heading);
    }
    const faq = schemas(html).find((item) => item["@type"] === "FAQPage");
    assert.equal(faq?.mainEntity.length, 5);
    for (const q of faq.mainEntity) {
      assert.ok(plainText(main).includes(q.name), q.name);
      assert.ok(plainText(main).includes(q.acceptedAnswer.text), q.name + " answer");
    }
  }
  if ([reass, pleasing].includes(pathname)) {
    assert.ok(main.includes('dateTime="2026-12-17"') || main.includes('datetime="2026-12-17"'));
    const schema = schemas(html);
    assert.equal(schema.find((item) => item["@type"] === "Article")?.dateModified, "2026-12-17");
    assert.ok(schema.find((item) => item["@type"] === "FAQPage")?.mainEntity.length >= 4);
    assert.ok(plainText(main).includes("References and further reading"));
  }
  console.log("PASS", pathname);
}

// Confirm disabling the release still hides content and the cross-link.
process.env.EVOLUTIONARY_ASSESSMENT_ENABLED = "false";
const unavailable = await app.fetch(new Request(base + evo));
const unavailableHtml = await unavailable.text();
assert.ok(unavailableHtml.includes("Assessment unavailable"));
assert.ok(unavailableHtml.includes("noindex,nofollow"));
assert.ok(!bodyContent(unavailableHtml).includes("What It Measures"));
const dimDisabled = await app.fetch(new Request(base + dim));
assert.ok(
  !bodyContent(await dimDisabled.text()).match(
    /<a\b[^>]*href="\/assessments\/evolutionary-personality-inventory"/g,
  ),
);
console.log("PASS evolutionary release gate");
console.log(`Verified ${Object.keys(cases).length} built SSR pages.`);
