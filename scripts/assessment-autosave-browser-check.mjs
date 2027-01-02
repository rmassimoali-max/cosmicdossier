// Local-only production fixture. Requires Playwright and a node-server build.
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";

const base = "http://127.0.0.1:8094";
const path = "/tests/big-five";
const owner = "00000000-0000-4000-8000-000000000001";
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
      PORT: "8094",
      SUPABASE_URL: "https://schema-modes-fixture.invalid",
      SUPABASE_PUBLISHABLE_KEY: "fixture-key",
      FIXTURE_ASSESSMENT_SLUG: "big-five",
      FIXTURE_FAIL_FIRST_SAVE: "1",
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
      if ((await fetch(base + path)).ok) {
        ready = true;
        break;
      }
    } catch {}
    await new Promise((resolve) => setTimeout(resolve, 250));
  }
  assert.ok(ready, logs);
  browser = await chromium.launch({
    executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE,
    args: ["--no-sandbox"],
    headless: true,
  });
  const page = await browser.newPage();
  await page.route("**/*", (route) =>
    new URL(route.request().url()).origin === base ? route.continue() : route.abort(),
  );
  const status = () => page.getByText("Saved to Dossier ✓", { exact: true });
  const journal = () =>
    page.evaluate(() =>
      Object.keys(localStorage)
        .filter((key) => key.startsWith("cosmic-assessment-attempt-v1:"))
        .map((key) => JSON.parse(localStorage.getItem(key))),
    );
  async function complete() {
    const answers = page.getByRole("button", { name: "Very Inaccurate", exact: true });
    await answers.first().waitFor();
    assert.equal(await answers.count(), 20);
    for (const answer of await answers.all()) await answer.click();
    await page.getByRole("button", { name: "See my results" }).click();
  }
  await page.goto(base + path);
  await page.getByRole("button", { name: "Begin the test" }).click();
  await complete();
  await status().waitFor();
  const first = (await journal())[0];
  assert.ok(first.id);
  await page.reload();
  await status().waitFor();
  assert.equal((await journal()).length, 1);
  await page.getByRole("button", { name: "Take it again" }).click();
  await complete();
  await status().waitFor();
  const guestAttempts = await journal();
  assert.equal(guestAttempts.length, 2);
  assert.deepEqual(guestAttempts[0].scores, guestAttempts[1].scores);
  assert.notEqual(guestAttempts[0].id, guestAttempts[1].id);
  await page.goto(base + "/saved-assessments");
  await page.getByRole("heading", { name: "Big Five Personality", exact: true }).first().waitFor();
  assert.equal(
    await page.getByRole("heading", { name: "Big Five Personality", exact: true }).count(),
    2,
  );
  // Sign-in on the same device, one transient insert failure, then retry.
  await page
    .context()
    .addCookies([{ name: "cd_auth_access", value: "fixture-schema-modes", url: base }]);
  await page.goto(base + "/saved-assessments");
  await page.getByText("Sync pending", { exact: false }).first().waitFor();
  await page.getByRole("button", { name: "Retry sync", exact: true }).first().click();
  await page.waitForFunction(() =>
    Object.keys(localStorage)
      .filter((key) => key.startsWith("cosmic-assessment-attempt-v1:"))
      .every((key) => {
        const entry = JSON.parse(localStorage.getItem(key));
        return entry.cloudSaved && entry.dossierSaved;
      }),
  );
  const claimed = await journal();
  assert.ok(claimed.every((entry) => entry.accountId === owner));
  await page.reload();
  await page.getByRole("button", { name: "View Results" }).first().waitFor();
  assert.equal(await page.locator("article.assessment-card").count(), 2);
  await page.goto(base + path + "?r=v1" + "1".repeat(20));
  await page
    .getByText("Viewing an existing or shared result. No new attempt was created.")
    .waitFor();
  assert.equal((await journal()).length, 2);
  // Cross-device account history contains both distinct saved attempt IDs.
  const second = await browser.newPage();
  await second
    .context()
    .addCookies([{ name: "cd_auth_access", value: "fixture-schema-modes", url: base }]);
  await second.route("**/*", (route) =>
    new URL(route.request().url()).origin === base ? route.continue() : route.abort(),
  );
  await second.goto(base + "/saved-assessments");
  await second.getByRole("button", { name: "View Results" }).first().waitFor();
  assert.equal(await second.locator("article.assessment-card").count(), 2);
  console.log(
    "PASS: legacy guest completion, refresh, identical retake, guest-to-account claim, transient failure retry, lost-response deduplication, shared URL, and cross-device rows.",
  );
} finally {
  await browser?.close();
  server.kill();
}
