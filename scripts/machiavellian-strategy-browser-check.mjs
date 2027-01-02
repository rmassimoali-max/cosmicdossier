// Run against a local node-server production build. Requires Playwright.
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";

const base = "http://127.0.0.1:8093";
const path = "/tests/machiavellian-strategy";
const canonical = "https://www.cosmicdossier.com";
const server = spawn(
  process.execPath,
  [
    "--import",
    fileURLToPath(new URL("./schema-modes-auth-fixture.mjs", import.meta.url)),
    ".output/server/index.mjs",
  ],
  {
    env: {
      ...process.env,
      HOST: "127.0.0.1",
      PORT: "8093",
      SUPABASE_URL: "https://schema-modes-fixture.invalid",
      SUPABASE_PUBLISHABLE_KEY: "fixture-key",
      FIXTURE_ASSESSMENT_SLUG: "machiavellian-strategy",
    },
    stdio: ["ignore", "pipe", "pipe"],
  },
);
let logs = "";
server.stdout.on("data", (chunk) => (logs += chunk));
server.stderr.on("data", (chunk) => (logs += chunk));
let browser;
try {
  let ready = false;
  for (let i = 0; i < 80 && server.exitCode === null; i++) {
    try {
      ready = (await fetch(base + path)).ok;
      if (ready) break;
    } catch {}
    await new Promise((resolve) => setTimeout(resolve, 250));
  }
  assert.ok(ready, logs);
  async function html(route) {
    const response = await fetch(base + route);
    assert.equal(response.status, 200, route);
    return response.text();
  }
  const source = await html(path);
  for (const snippet of [
    'rel="canonical" href="' + canonical + path + '"',
    'property="og:url" content="' + canonical + path + '"',
    '"@type":"Quiz"',
    '"@type":"FAQPage"',
    '"@type":"WebApplication"',
    'name="description"',
    "24-item",
    "What is the Machiavellian Strategy &amp; Social Chess Inventory?",
  ])
    assert.ok(source.includes(snippet), snippet);
  const sitemap = await html("/sitemap.xml");
  assert.ok(sitemap.includes("<loc>" + canonical + path + "</loc><lastmod>2027-01-02</lastmod>"));
  const related = [
    "/tests/dark-triad",
    "/tests/narcissistic-dynamics",
    "/tests/psychopathy-traits",
    "/articles/understanding-the-dark-triad",
  ];
  for (const route of related) {
    assert.ok((await html(route)).includes('href="' + path + '"'), route);
    assert.ok(source.includes('href="' + route + '"'), route + " outbound");
  }
  console.log("PASS: SSR metadata, structured data, sitemap, reciprocal links");

  if (!process.env.SSR_ONLY) {
    browser = await chromium.launch({
      executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE,
      args: ["--no-sandbox"],
      headless: true,
    });
    const guest = await browser.newPage({ viewport: { width: 1280, height: 800 } });
    await guest.route("**/*", (route) =>
      new URL(route.request().url()).origin === base ? route.continue() : route.abort(),
    );
    await guest.goto(base + "/tests");
    const category = guest.locator('[data-assessment-category="Dark Traits"]');
    assert.equal(await category.locator("a.assessment-card").count(), 4);
    assert.equal(await guest.locator("#free-assessments a.assessment-card").count(), 34);
    const layout = await category.locator("a.assessment-card").evaluateAll((cards) =>
      cards.map((card) => {
        const r = card.getBoundingClientRect();
        return { x: r.x, y: r.y, height: r.height };
      }),
    );
    assert.equal(layout[0].y, layout[1].y);
    assert.equal(layout[2].y, layout[3].y);
    assert.equal(layout[0].x, layout[2].x);
    assert.equal(layout[1].x, layout[3].x);
    assert.ok(layout.every((card) => Math.abs(card.height - layout[0].height) < 1));
    await category
      .getByRole("link", { name: /Machiavellian Strategy & Social Chess Inventory/ })
      .click();
    await guest.setViewportSize({ width: 375, height: 812 });
    async function complete(page) {
      await page.getByRole("button", { name: "Begin the test" }).click();
      const options = await page
        .getByRole("button", { name: "Strongly Disagree", exact: true })
        .all();
      assert.equal(options.length, 24);
      // Effective adjusted answers: Cynical 2, Calculation 5, Detachment 4, Alliance 3.
      const labels = ["Strongly Disagree", "Disagree", "Neutral", "Agree", "Strongly Agree"];
      for (let i = 0; i < options.length; i++) {
        const adjusted = [2, 5, 4, 3][i % 4];
        const raw = Math.floor(i / 4) % 2 ? 6 - adjusted : adjusted;
        await page
          .getByRole("button", { name: labels[raw - 1], exact: true })
          .nth(i)
          .click();
      }
      await page.getByRole("button", { name: "See my results" }).click();
      await page.getByText("Saved to Dossier ✓", { exact: true }).waitFor();
      assert.equal(await page.getByRole("button", { name: "Save to my assessments" }).count(), 0);
      assert.equal(
        await page.getByRole("button", { name: "Add this result to my Cosmic Dossier" }).count(),
        0,
      );
      assert.equal(await page.getByRole("button", { name: "Share my result" }).count(), 0);
      assert.deepEqual(
        await page
          .locator("[data-strategy-dimension]")
          .evaluateAll((nodes) => nodes.map((node) => node.dataset.strategyDimension)),
        [
          "strategic_calculation",
          "emotional_detachment",
          "impression_alliance_management",
          "cynical_worldview",
        ],
      );
    }
    await complete(guest);
    assert.equal(
      await guest.evaluate(() => {
        const data = JSON.parse(localStorage.getItem("cosmic-dossier-v1"));
        return data.p1.assessmentResults["machiavellian-strategy"].strategic_calculation;
      }),
      100,
    );
    const receiptKey = "cosmic-machiavellian-strategy-v1:guest:1:completion";
    const id = await guest.evaluate((key) => JSON.parse(localStorage.getItem(key)).id, receiptKey);
    await guest.reload();
    await guest.getByText("Saved to Dossier ✓", { exact: true }).waitFor();
    assert.equal(
      await guest.evaluate((key) => JSON.parse(localStorage.getItem(key)).id, receiptKey),
      id,
    );
    await guest.goto(base + "/saved-assessments");
    await guest
      .getByRole("heading", { name: "Machiavellian Strategy & Social Chess Inventory" })
      .waitFor();
    await guest.getByRole("button", { name: "View Results" }).click();
    await guest.getByRole("heading", { name: "Strategic Calculation" }).waitFor();
    console.log(
      "PASS: guest completion, local Dossier, no confirmation, reload and saved-result breakdown",
    );

    const account = await browser.newPage({ viewport: { width: 1280, height: 800 } });
    await account
      .context()
      .addCookies([{ name: "cd_auth_access", value: "fixture-schema-modes", url: base }]);
    await account.route("**/*", (route) =>
      new URL(route.request().url()).origin === base ? route.continue() : route.abort(),
    );
    await account.goto(base + path);
    await complete(account);
    await account.getByText("Syncing Dossier changes…").waitFor({ state: "hidden" });
    await account.reload();
    await account.getByText("Saved to Dossier ✓", { exact: true }).waitFor();
    await account.goto(base + "/saved-assessments");
    await account.getByRole("button", { name: "View Results" }).click();
    assert.equal(
      await account.locator('article[data-assessment-category="Dark Traits"]').count(),
      1,
    );
    await account.getByRole("heading", { name: "Strategic Calculation" }).waitFor();
    assert.deepEqual(
      await account
        .locator("[data-strategy-dimension]")
        .evaluateAll((nodes) => nodes.map((node) => node.dataset.strategyDimension)),
      [
        "strategic_calculation",
        "emotional_detachment",
        "impression_alliance_management",
        "cynical_worldview",
      ],
    );
    // Fresh browser context has no local answers, so this verifies account-saved row hydration.
    const second = await browser.newPage();
    await second
      .context()
      .addCookies([{ name: "cd_auth_access", value: "fixture-schema-modes", url: base }]);
    await second.route("**/*", (route) =>
      new URL(route.request().url()).origin === base ? route.continue() : route.abort(),
    );
    await second.goto(base + "/saved-assessments");
    await second.getByRole("button", { name: "View Results" }).click();
    assert.equal(await second.locator("[data-strategy-dimension]").count(), 4);
    console.log(
      "PASS: signed-in automatic save, lost-response recovery, reload without duplicates, cross-device saved results",
    );
  }
} finally {
  await browser?.close();
  server.kill();
}
