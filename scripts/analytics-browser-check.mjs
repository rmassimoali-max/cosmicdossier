// Run with Playwright installed in an isolated test environment.
// All requests are intercepted; no visitor data is transmitted.
import assert from "node:assert/strict";
import { chromium } from "playwright";

const browser = await chromium.launch({ headless: true });
try {
  const page = await browser.newPage();
  const origin = "https://www.cosmicdossier.com";
  const base = process.env.ANALYTICS_TEST_BASE || "http://localhost:8080";
  const requests = [];
  await page.route("**/*", async (route) => {
    const url = new URL(route.request().url());
    if (url.origin === origin) {
      if (url.pathname === "/api/analytics-region") {
        return route.fulfill({ json: { defaultGranted: false } });
      }
      const response = await route.fetch({
        url: base + url.pathname + url.search,
        maxRedirects: 0,
      });
      return route.fulfill({ response });
    }
    if (url.hostname === "www.googletagmanager.com") {
      requests.push(url.href);
      return route.fulfill({ contentType: "application/javascript", body: "" });
    }
    return route.abort();
  });
  await page.goto(origin);
  await page.getByRole("button", { name: "Accept analytics" }).waitFor();
  assert.equal(requests.length, 0, "No tag before explicit consent");
  const tagRequested = page.waitForRequest("https://www.googletagmanager.com/gtag/js?id=*");
  await page.getByRole("button", { name: "Accept analytics" }).click();
  await tagRequested;
  await page.waitForFunction(() => Boolean(window.gtag));
  await page.getByRole("button", { name: "Analytics preferences" }).click();
  await page.getByRole("button", { name: "Decline analytics" }).click();
  await page.waitForFunction(() => window["ga-disable-G-36J088Y83E"] === true);
  console.log("Consent smoke test passed (stubbed Google tag).");
} finally {
  await browser.close();
}
