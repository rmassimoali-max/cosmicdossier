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
const clinical = "/personality-disorders";
const mbtiBigFive = "/articles/mbti-vs-big-five-whats-the-difference";
const mbtiBigFiveSiblings = [
  "/articles/cognitive-function-stacks",
  "/articles/is-mbti-scientifically-valid",
  "/articles/why-two-people-with-the-same-mbti-type-can-be-completely-different",
  "/articles/typology-for-beginners",
];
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
  [mbtiBigFive]: [
    "/mbti",
    "/tests/big-five",
    ...mbtiBigFiveSiblings,
    "/articles/what-the-big-five-actually-measures",
    "/articles/why-your-mbti-type-isnt-your-personality",
    "/articles/can-personality-really-change",
  ],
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
  if (pathname === mbtiBigFive) {
    assert.equal(
      plainText(main.match(/<h1\b[^>]*>[\s\S]*?<\/h1>/)?.[0] ?? ""),
      "MBTI vs. Big Five: What's the Difference?",
    );
    assert.equal(
      plainText(html.match(/<title>[\s\S]*?<\/title>/)?.[0] ?? ""),
      "MBTI vs. Big Five (OCEAN): Key Differences & Research | Cosmic Dossier",
    );
    assert.ok(plainText(main).includes("Updated December 31, 2026"));
    assert.ok(main.includes("/images/articles/mbti-vs-big-five.svg"));
    assert.ok(
      plainText(main).includes(
        "MBTI categorizes preferences into type combinations, while the Big Five describes continuous traits. The models are not interchangeable; the Big Five has substantially stronger empirical support as a trait framework.",
      ),
    );
    assert.ok(main.includes("<table"));
    assert.ok(main.includes('scope="col"'));
    assert.ok(main.includes('scope="row"'));
    // Check that the text links and callout render as HTML, not just the related cards.
    const body = main.split("RELATED FILES")[0];
    for (const heading of [
      "MBTI vs. Big Five: Side-by-Side Comparison",
      "How MBTI Letters Map Onto the Big Five",
      "The Missing Fifth Factor: Neuroticism",
      "What Psychometric Research Says",
      "When to Use Each Personality Framework",
      "Frequently Asked Questions",
      "References and Further Reading",
    ]) {
      assert.ok(
        [...body.matchAll(/<h2\b[^>]*>([\s\S]*?)<\/h2>/g)].some(
          ([, text]) => plainText(text) === heading,
        ),
        heading,
      );
    }
    for (const link of ["/mbti", "/tests/big-five", ...mbtiBigFiveSiblings]) {
      assert.ok(
        body.match(/<a\b[^>]*>/g)?.some((tag) => tag.includes(`href="${link}"`)),
        link,
      );
    }
    assert.ok(!body.includes("[[mbti-big-five-assessment-cta]]"));
    const schema = schemas(html);
    assert.equal(schema.find((item) => item["@type"] === "Article")?.dateModified, "2026-12-31");
    const faq = schema.find((item) => item["@type"] === "FAQPage");
    assert.equal(faq?.mainEntity.length, 5);
    for (const q of faq.mainEntity) {
      assert.ok(plainText(main).includes(q.name), q.name);
      assert.ok(plainText(main).includes(q.acceptedAnswer.text), q.name + " answer");
    }
    const moreFiles = main.split("MORE FILES")[1] ?? "";
    for (const link of [
      "/articles/what-the-big-five-actually-measures",
      "/articles/why-your-mbti-type-isnt-your-personality",
      "/articles/can-personality-really-change",
    ]) {
      assert.ok(moreFiles.includes(`href="${link}"`), link);
    }
    assert.ok(!moreFiles.includes("/articles/why-avoidant-people-pull-away-when-they-care"));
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
