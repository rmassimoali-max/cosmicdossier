// Exercise the real account-gated inventory flow with a fake auth/storage provider.
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";

const base = "http://127.0.0.1:8082";
const inventory = base + "/assessments/evolutionary-personality-inventory";
const signIn = base + "/sign-in?next=evolutionary-personality-inventory";
const server = spawn(
  process.execPath,
  [
    "--import",
    fileURLToPath(new URL("./evolutionary-start-auth-fixture.mjs", import.meta.url)),
    ".output/server/index.mjs",
  ],
  {
    env: {
      ...process.env,
      HOST: "127.0.0.1",
      PORT: "8082",
      VERCEL_ENV: "production",
      EVOLUTIONARY_ASSESSMENT_ENABLED: "true",
      EVOLUTIONARY_INTEGRATION_VERIFIED: "true",
      SUPABASE_URL: "https://evolutionary-fixture.invalid",
      SUPABASE_PUBLISHABLE_KEY: "fixture-key",
      SUPABASE_SERVICE_ROLE_KEY: "fixture-evolutionary-storage",
      STRIPE_SECRET_KEY: "",
      STRIPE_PUBLISHABLE_KEY: "",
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
  for (let i = 0; i < 60 && server.exitCode === null; i++) {
    try {
      ready = (await fetch(inventory)).ok;
      if (ready) break;
    } catch {
      // Local server still starting.
    }
    await new Promise((resolve) => setTimeout(resolve, 250));
  }
  assert.ok(ready, logs);
  const html = await (await fetch(inventory)).text();
  assert.match(html, /Sign in or create a free account to begin/);
  assert.match(html, /href="\/sign-in\?next=evolutionary-personality-inventory"/);

  browser = await chromium.launch({
    headless: true,
    executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE,
  });
  const context = await browser.newContext({ viewport: { width: 1280, height: 800 } });
  await context.route("**/*", (route) => {
    const request = route.request();
    if (new URL(request.url()).origin !== base) return route.abort();
    // The production origin guard remains unchanged. Simulate that Origin only
    // on requests to this isolated, local fixture server.
    return route.continue({
      headers:
        request.method() === "POST"
          ? { ...request.headers(), origin: "https://www.cosmicdossier.com" }
          : request.headers(),
    });
  });
  const page = await context.newPage();
  await page.goto(inventory);
  const guestCta = page.getByRole("link", { name: "Sign in or create a free account to begin" });
  await guestCta.waitFor();
  await page.getByText("Checking your account…").waitFor({ state: "hidden" });
  assert.equal(
    await page.getByRole("button", { name: "Begin / Resume free assessment" }).count(),
    0,
  );
  await guestCta.click();
  await page.waitForURL(signIn);

  // Registration requiring confirmation: the continuation also works from a
  // confirmation page in a new tab in the same browser context.
  await page.getByRole("button", { name: "New here? Create an account" }).click();
  await page.getByLabel("Email address").fill("fixture@example.test");
  await page.getByLabel("Password", { exact: true }).fill("fixture-password");
  await page.getByRole("button", { name: "Create free account" }).click();
  await page.getByText("Account requested.", { exact: false }).waitFor();
  const confirmed = await context.newPage();
  await confirmed.goto(base + "/auth/confirmed");
  await confirmed.getByRole("link", { name: "Go to sign in" }).waitFor();
  await confirmed.locator('a[href="/sign-in?next=evolutionary-personality-inventory"]').click();
  await confirmed.waitForURL(signIn);
  await confirmed.getByLabel("Email address").fill("fixture@example.test");
  await confirmed.getByLabel("Password", { exact: true }).fill("fixture-password");
  await confirmed.getByRole("button", { name: "Sign in", exact: true }).click();
  await confirmed.waitForURL(inventory);

  const begin = confirmed.getByRole("button", { name: "Begin / Resume free assessment" });
  await begin.waitFor();
  assert.equal(
    await confirmed
      .getByRole("link", { name: "Sign in or create a free account to begin" })
      .count(),
    0,
  );
  await begin.click();
  const alert = confirmed.getByRole("alert").filter({ hasText: "Unable to complete this request" });
  await alert.waitFor();
  assert.equal(
    await alert.getByRole("link", { name: "Sign in again" }).getAttribute("href"),
    "/sign-in?next=evolutionary-personality-inventory",
  );
  const alertBox = await alert.boundingBox();
  const beginBox = await begin.boundingBox();
  assert.ok(
    alertBox && beginBox && alertBox.y > beginBox.y && alertBox.y - beginBox.y < 150,
    "Start error should be directly below the CTA",
  );
  await begin.click();
  await confirmed.getByText("Page 1 of 12 · 0 of 120 answered").waitFor();
  assert.equal(await confirmed.locator("fieldset").count(), 10);
  console.log(
    "PASS: guest CTA, registration confirmation continuation, sign-in return, visible recoverable start error, and authenticated questionnaire.",
  );
} catch (error) {
  console.error(logs.slice(-6000));
  throw error;
} finally {
  await browser?.close();
  server.kill();
}
