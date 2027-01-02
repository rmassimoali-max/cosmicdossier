// Run against a local node-server production build. Requires Playwright.
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";

const base = "http://127.0.0.1:8092";
const path = "/tests/schema-modes";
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
      PORT: "8092",
      SUPABASE_URL: "https://schema-modes-fixture.invalid",
      SUPABASE_PUBLISHABLE_KEY: "fixture-key",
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
    "36-item",
    "What are schema modes?",
  ])
    assert.ok(source.includes(snippet), snippet);
  const sitemap = await html("/sitemap.xml");
  assert.ok(sitemap.includes("<loc>" + canonical + path + "</loc><lastmod>2027-01-02</lastmod>"));
  for (const route of [
    "/tests/maladaptive-schemas",
    "/tests/defense-mechanisms",
    "/tests/emotional-identity-flux",
    "/articles/schema-therapy",
    "/articles/what-actually-happens-during-an-attachment-trigger",
  ])
    assert.ok((await html(route)).includes('href="' + path + '"'), route);
  console.log("PASS: SSR metadata, structured data, sitemap, reciprocal links");

  if (!process.env.SSR_ONLY) {
    browser = await chromium.launch({
      executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE,
      args: ["--no-sandbox"],
      headless: true,
    });
    const guest = await browser.newPage({ viewport: { width: 375, height: 812 } });
    await guest.route("**/*", (route) =>
      new URL(route.request().url()).origin === base ? route.continue() : route.abort(),
    );
    await guest.goto(base + "/tests");
    const category = guest.locator('[data-assessment-category="Schemas & Defense Patterns"]');
    assert.equal(await category.locator("a.assessment-card").count(), 4);
    assert.equal(await guest.locator("#free-assessments a.assessment-card").count(), 34);
    await category.getByRole("link", { name: /Schema Modes Inventory/ }).click();
    async function complete(page) {
      await page.getByRole("button", { name: "Begin the test" }).click();
      const options = await page
        .getByRole("button", { name: "Never or Almost Never", exact: true })
        .all();
      assert.equal(options.length, 36);
      // A distinct high Healthy Adult and Detached Protector; remaining modes low.
      for (let i = 0; i < options.length; i++) {
        const option =
          i % 6 === 5 ? "All of the Time" : i % 6 === 3 ? "Very Often" : "Never or Almost Never";
        await page.getByRole("button", { name: option, exact: true }).nth(i).click();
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
          .locator("[data-schema-mode]")
          .evaluateAll((nodes) => nodes.map((node) => node.dataset.schemaMode)),
        [
          "healthy_adult",
          "detached_protector",
          "vulnerable_child",
          "angry_impulsive_child",
          "punitive_demanding_critic",
          "overcompensator",
        ],
      );
    }
    await complete(guest);
    assert.equal(
      await guest.evaluate(() => {
        const data = JSON.parse(localStorage.getItem("cosmic-dossier-v1"));
        return data.p1.assessmentResults["schema-modes"].healthy_adult;
      }),
      100,
    );
    const receiptKey = "cosmic-schema-modes-v1:guest:1:completion";
    const id = await guest.evaluate((key) => JSON.parse(localStorage.getItem(key)).id, receiptKey);
    await guest.reload();
    await guest.getByText("Saved to Dossier ✓", { exact: true }).waitFor();
    assert.equal(
      await guest.evaluate((key) => JSON.parse(localStorage.getItem(key)).id, receiptKey),
      id,
    );
    await guest.goto(base + "/saved-assessments");
    await guest.getByRole("heading", { name: "Schema Modes Inventory" }).waitFor();
    await guest.getByRole("button", { name: "View Results" }).click();
    await guest.getByRole("heading", { name: "Detached Protector Mode" }).waitFor();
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
      await account
        .locator('article[data-assessment-category="Schemas & Defense Patterns"]')
        .count(),
      1,
    );
    await account.getByRole("heading", { name: "Detached Protector Mode" }).waitFor();
    assert.equal(await account.locator("[data-schema-mode]").count(), 6);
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
    assert.equal(await second.locator("[data-schema-mode]").count(), 6);
    console.log(
      "PASS: signed-in automatic save, lost-response recovery, reload without duplicates, cross-device saved results",
    );
  }
} finally {
  await browser?.close();
  server.kill();
}
