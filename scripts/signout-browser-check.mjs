// Test real auth server functions and both sign-out controls against a local mock provider.
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";

const base = "http://127.0.0.1:8081";
const fixtureEmail = "fixture@example.test";
const sessionKey = "cosmic-dossier-v1";
const server = spawn(
  process.execPath,
  [
    "--import",
    fileURLToPath(new URL("./signout-auth-fixture.mjs", import.meta.url)),
    ".output/server/index.mjs",
  ],
  {
    env: {
      ...process.env,
      HOST: "127.0.0.1",
      PORT: "8081",
      SUPABASE_URL: "https://signout-fixture.invalid",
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
  for (let attempt = 0; attempt < 60 && server.exitCode === null; attempt++) {
    try {
      ready = (await fetch(base)).ok;
      if (ready) break;
    } catch {
      // The node-server preview may still be starting.
    }
    await new Promise((resolve) => setTimeout(resolve, 250));
  }
  assert.ok(ready, logs);

  browser = await chromium.launch({
    headless: true,
    executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE,
  });
  const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
  await page.route("**/*", (route) =>
    new URL(route.request().url()).origin === base ? route.continue() : route.abort(),
  );

  async function signIn() {
    await page.goto(base + "/sign-in");
    await page.getByLabel("Email address").fill(fixtureEmail);
    await page.getByLabel("Password", { exact: true }).fill("fixture-password");
    await page.getByRole("button", { name: "Sign in", exact: true }).click();
    await page.waitForURL(base + "/dashboard");
    await page.getByRole("button", { name: "My Account" }).waitFor();
    const cookies = await page.context().cookies();
    assert.ok(cookies.some((cookie) => cookie.name === "cd_auth_access"));
    assert.ok(cookies.some((cookie) => cookie.name === "cd_auth_refresh"));
  }

  async function assertSignedOut() {
    await page.waitForURL(base + "/");
    await page.locator('header a[href="/sign-in"]').waitFor();
    assert.equal(await page.getByRole("button", { name: "My Account" }).count(), 0);
    const cookies = await page.context().cookies();
    assert.ok(
      !cookies.some((cookie) =>
        ["cd_auth_access", "cd_auth_refresh", "cd_auth_recovery"].includes(cookie.name),
      ),
    );
    assert.equal(
      await page.evaluate((key) => JSON.parse(localStorage.getItem(key)).p1.name, sessionKey),
      "Local guest profile",
    );
    await page.goto(base + "/account");
    await page.getByText("You're not signed in.", { exact: false }).waitFor();
  }

  // Seed local data before sign-in, so the test also guards against clearing
  // browser-local guest dossiers when the authenticated session ends.
  await page.goto(base);
  await page.evaluate((key) => {
    const existing = JSON.parse(localStorage.getItem(key) ?? "{}");
    localStorage.setItem(
      key,
      JSON.stringify({
        ...existing,
        p1: { ...(existing.p1 ?? {}), name: "Local guest profile" },
        p2: null,
      }),
    );
  }, sessionKey);

  await signIn();
  await page.getByRole("button", { name: "My Account" }).click();
  await page
    .getByRole("navigation", { name: "Account", exact: true })
    .getByRole("button", { name: "Sign out", exact: true })
    .click();
  await assertSignedOut();

  await signIn();
  await page.goto(base + "/account");
  await page.getByText(`Signed in as ${fixtureEmail}`, { exact: true }).waitFor();
  await page.locator("main").getByRole("button", { name: "Sign out", exact: true }).click();
  await assertSignedOut();
  // A new browser context has no localStorage from the first laptop.
  const freshContext = await browser.newContext();
  const fresh = await freshContext.newPage();
  await fresh.route("**/*", (route) =>
    new URL(route.request().url()).origin === base ? route.continue() : route.abort(),
  );
  await fresh.goto(base + "/sign-in");
  await fresh.getByLabel("Email address").fill(fixtureEmail);
  await fresh.getByLabel("Password", { exact: true }).fill("fixture-password");
  await fresh.getByRole("button", { name: "Sign in", exact: true }).click();
  await fresh.waitForURL(base + "/dashboard");
  await fresh.getByRole("link", { name: "View My Dossier" }).waitFor();
  await fresh.getByRole("link", { name: "View My Dossier" }).click();
  await fresh.getByText("Personality Synthesis", { exact: true }).waitFor();
  await fresh.getByRole("link", { name: "Add an Optional Natal Chart" }).waitFor();
  await fresh.goto(base + "/input");
  await fresh.getByPlaceholder("Full name").fill("Synced profile");
  await fresh.locator('input[type="date"]').fill("2000-01-01");
  await fresh.getByPlaceholder("Austin, Texas").fill("Nashville, Tennessee");
  await fresh.getByText("Saving dossier changes…").waitFor({ state: "hidden" });
  const secondContext = await browser.newContext();
  const second = await secondContext.newPage();
  await second.route("**/*", (route) =>
    new URL(route.request().url()).origin === base ? route.continue() : route.abort(),
  );
  await second.goto(base + "/sign-in");
  await second.getByLabel("Email address").fill(fixtureEmail);
  await second.getByLabel("Password", { exact: true }).fill("fixture-password");
  await second.getByRole("button", { name: "Sign in", exact: true }).click();
  await second.waitForURL(base + "/dashboard");
  await second.getByRole("link", { name: "View My Dossier" }).waitFor();
  await second.goto(base + "/input");
  await second.getByPlaceholder("Full name").waitFor();
  assert.equal(await second.getByPlaceholder("Full name").inputValue(), "Synced profile");
  assert.equal(await second.locator('input[type="date"]').inputValue(), "2000-01-01");
  assert.equal(await second.getByPlaceholder("Austin, Texas").inputValue(), "Nashville, Tennessee");
  const guestCopy = await second.evaluate(
    (key) => JSON.parse(localStorage.getItem(key) ?? "{}"),
    sessionKey,
  );
  assert.ok(!guestCopy.p1?.name && !guestCopy.p1?.birthPlace && !guestCopy.p1?.assessmentResults);
  await freshContext.close();
  await secondContext.close();
  console.log(
    "PASS: new browser restores assessments without natal data and syncs profile and birth fields across devices.",
  );
  console.log(
    "PASS: navbar and account sign-out clear cookies, replace the stale screen, and preserve local guest data.",
  );
} catch (error) {
  console.error(logs.slice(-6000));
  throw error;
} finally {
  await browser?.close();
  server.kill();
}
