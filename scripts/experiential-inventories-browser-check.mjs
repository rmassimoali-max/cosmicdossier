// Run against the local node-server production build with Playwright installed.
import assert from "node:assert/strict";
import { chromium } from "playwright";

const base = process.env.NAVIGATION_TEST_BASE || "http://127.0.0.1:8080";
const canonical = "https://www.cosmicdossier.com";
const cases = [
  {
    slug: "dissociative-absorption-experiences",
    name: "Dissociative & Absorption Experiences Inventory",
    count: 20,
    category: "Projective, State & Perceptual Assessments",
    low: "Grounded Attentional Baseline",
    reading: [
      "/articles/why-some-people-have-extremely-strong-inner-worlds",
      "/articles/secure-attachment-vs-emotional-detachment",
      "/trauma/depersonalization-derealization-disorder",
    ],
    backlinks: [
      "/articles/why-some-people-have-extremely-strong-inner-worlds",
      "/trauma/depersonalization-derealization-disorder",
    ],
  },
  {
    slug: "codependency-fawn-response",
    name: "Codependency & Fawn Response Inventory",
    count: 24,
    category: "Relationships & Attachment",
    low: "Relatively Anchored Relational Boundaries",
    reading: [
      "/articles/the-psychology-of-people-pleasing",
      "/articles/codependency-vs-anxious-attachment",
      "/articles/karpman-drama-triangle",
    ],
    backlinks: [
      "/articles/the-psychology-of-people-pleasing",
      "/articles/codependency-vs-anxious-attachment",
    ],
  },
];

const html = async (path) => {
  const response = await fetch(base + path);
  assert.equal(response.status, 200, path);
  return response.text();
};
const sitemap = await html("/sitemap.xml");
const library = await html("/tests");
assert.equal((library.match(/assessment-card flex/g) || []).length, 33);
for (const item of cases) {
  const path = "/tests/" + item.slug;
  const source = await html(path);
  assert.ok(
    source.includes('rel="canonical" href="' + canonical + path + '"'),
    path + " canonical",
  );
  assert.ok(source.includes('"@type":"Quiz"'), path + " Quiz");
  assert.ok(source.includes('"@type":"FAQPage"'), path + " FAQ");
  assert.ok(source.includes('name="description"'), path + " description");
  assert.ok(
    sitemap.includes("<loc>" + canonical + path + "</loc><lastmod>2026-12-31</lastmod>"),
    path + " sitemap",
  );
  for (const href of item.reading) assert.ok(source.includes('href="' + href + '"'), href);
  for (const href of item.backlinks)
    assert.ok((await html(href)).includes('href="' + path + '"'), href);
  console.log("PASS:", item.name, "SSR metadata, schema, sitemap and reciprocal links");
}
const browser = process.env.SSR_ONLY
  ? null
  : await chromium.launch({
      headless: true,
      ...(process.env.CHROMIUM_EXECUTABLE
        ? { executablePath: process.env.CHROMIUM_EXECUTABLE }
        : {}),
      args: ["--no-sandbox"],
    });
if (browser)
  try {
    const page = await browser.newPage();
    await page.goto(base + "/tests");
    assert.equal(await page.locator("#free-assessments a.assessment-card").count(), 33);
    for (const item of cases) {
      await page.goto(base + "/tests");
      const card = page
        .locator(`[data-assessment-category="${item.category}"]`)
        .getByRole("link", { name: new RegExp(item.name) });
      assert.equal(await card.count(), 1);
      await card.click();
      await page.getByRole("button", { name: "Begin the test" }).click();
      const answers = page.getByRole("button", { name: "Strongly Disagree", exact: true });
      assert.equal(await answers.count(), item.count);
      for (const answer of await answers.all()) await answer.click();
      await page.getByRole("button", { name: /see.*result/i }).click();
      await page.getByRole("heading", { name: item.low, exact: true }).waitFor();
      assert.equal(await page.getByRole("button", { name: "Share my result" }).count(), 0);
      assert.equal(await page.getByRole("button", { name: "Save to my assessments" }).count(), 1);
      assert.equal(
        await page.getByRole("button", { name: "Add this result to my Cosmic Dossier" }).count(),
        1,
      );
      assert.equal(new URL(page.url()).searchParams.has("r"), false);
      await page.reload();
      await page.getByRole("heading", { name: item.low, exact: true }).waitFor();
      await page.getByRole("button", { name: "Add this result to my Cosmic Dossier" }).click();
      await page.getByRole("button", { name: "Added to Dossier ✓" }).waitFor();
      await page.getByRole("button", { name: "Take it again" }).click();
      await page.getByRole("button", { name: "Strongly Disagree", exact: true }).first().waitFor();
      console.log(
        "PASS:",
        item.name,
        "SSR, questionnaire, result, local restoration, dossier add, and retake",
      );
    }
  } finally {
    await browser.close();
  }
