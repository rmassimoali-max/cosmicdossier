// Run with Playwright installed in an isolated test environment.
// All requests are intercepted; no visitor data is transmitted.
import assert from "node:assert/strict";
import { chromium } from "playwright";

const browser = await chromium.launch({ headless: true });
try {
  const page = await browser.newPage();
  const origin = "https://www.cosmicdossier.com";
  const base = process.env.ANALYTICS_TEST_BASE || "http://localhost:8080";
  const tagUrl = "https://www.googletagmanager.com/gtag/js?id=G-36J088Y83E";
  const requests = [];
  const tagLoads = [];
  const realTag = process.env.ANALYTICS_REAL_TAG === "1";
  const collection = [];
  let defaultGranted = false;
  await page.route("**/*", async (route) => {
    const url = new URL(route.request().url());
    if (url.origin === origin) {
      if (url.pathname === "/api/analytics-region") {
        return route.fulfill({ json: { defaultGranted } });
      }
      const response = await route.fetch({
        url: base + url.pathname + url.search,
        maxRedirects: 0,
      });
      return route.fulfill({ response });
    }
    if (url.hostname === "www.googletagmanager.com") {
      requests.push(url.href);
      if (url.href === tagUrl) {
        tagLoads.push(url.href);
        if (realTag) {
          // Only fetch the public bootstrap script; diagnostic and unload requests
          // remain intercepted, including secondary /gtag/js?is_td=1 requests.
          const response = await fetch(tagUrl, { redirect: "error" });
          assert.ok(response.ok, "Google tag download succeeded");
          return route.fulfill({
            contentType: "application/javascript",
            body: await response.text(),
          });
        }
      }
      return route.fulfill({ contentType: "application/javascript", body: "" });
    }
    if (
      url.pathname.endsWith("/collect") ||
      url.hostname.endsWith(".google-analytics.com") ||
      url.hostname === "google-analytics.com"
    ) {
      collection.push({ url: url.href, body: route.request().postData() || "" });
      return route.fulfill({ status: 204, body: "" });
    }
    return route.abort();
  });
  // The live tag can issue diagnostics while the previous, consented document
  // unloads. Check the fresh document itself rather than treating all global
  // requests to the tag-manager hostname as new application tag loads.
  async function assertNoDocumentAnalytics(target, label) {
    await target.waitForFunction(() => window["ga-disable-G-36J088Y83E"] === true);
    const state = await target.evaluate(() => ({
      tagPresent: typeof window.gtag,
      tagScripts: [...document.scripts].filter((script) =>
        script.src.startsWith("https://www.googletagmanager.com/"),
      ).length,
      analyticsResources: performance
        .getEntriesByType("resource")
        .map((entry) => new URL(entry.name))
        .filter(
          (url) =>
            url.hostname === "www.googletagmanager.com" ||
            url.hostname === "google-analytics.com" ||
            url.hostname.endsWith(".google-analytics.com"),
        )
        .map((url) => url.href),
    }));
    assert.equal(state.tagPresent, "undefined", label + ": no gtag");
    assert.equal(state.tagScripts, 0, label + ": no injected script");
    assert.deepEqual(state.analyticsResources, [], label + ": no analytics resources");
  }

  await page.goto(origin);
  await page.getByRole("button", { name: "Accept analytics" }).waitFor();
  assert.equal(requests.length, 0, "No tag before explicit consent");
  const tagRequested = page.waitForRequest(tagUrl);
  await page.getByRole("button", { name: "Accept analytics" }).click();
  await tagRequested;
  await page.waitForFunction(() => Boolean(window.gtag));
  if (realTag) {
    await page
      .waitForRequest((request) => new URL(request.url()).pathname.endsWith("/collect"), {
        timeout: 15000,
      })
      .catch(() => {
        assert.ok(collection.length > 0, "Real tag did not collect after consent");
      });
  }
  await page.getByRole("button", { name: "Analytics preferences" }).click();
  await page.getByRole("button", { name: "Decline analytics" }).click();
  await page.waitForFunction(() => window["ga-disable-G-36J088Y83E"] === true);
  console.log("Before declined reload:", {
    requests: [...requests],
    storage: await page.evaluate(() =>
      Object.entries(localStorage).filter(([key]) => /analytics|consent/i.test(key)),
    ),
  });

  await page.reload();
  await page.getByRole("button", { name: "Analytics preferences" }).waitFor();

  console.log("After declined reload:", {
    requests: [...requests],
    storage: await page.evaluate(() =>
      Object.entries(localStorage).filter(([key]) => /analytics|consent/i.test(key)),
    ),
    disabled: await page.evaluate(() => window["ga-disable-G-36J088Y83E"]),
    tagPresent: await page.evaluate(() => typeof window.gtag),
  });

  assert.equal(tagLoads.length, 1, "Decline prevents a new application tag load");
  assert.equal(
    await page.evaluate(() => localStorage.getItem("cosmic-analytics-consent-v1")),
    "denied",
    "Decline persists across reload",
  );
  await assertNoDocumentAnalytics(page, "Declined reload");
  await page.evaluate(() => localStorage.clear());
  defaultGranted = true;
  const usTag = page.waitForRequest(tagUrl);
  await page.reload();
  await usTag;
  await page.getByRole("button", { name: "Analytics preferences" }).waitFor();
  assert.equal(await page.getByRole("button", { name: "Accept analytics" }).count(), 0);
  await page.goto(origin + "/mbti/infj?email=synthetic@example.invalid");
  await page.getByRole("button", { name: "Analytics preferences" }).waitFor();
  assert.equal(tagLoads.length, 2, "Query-bearing page does not load analytics");
  await assertNoDocumentAnalytics(page, "Query-bearing page");
  await page.goto(origin + "/");
  await page.waitForFunction(() => window["ga-disable-G-36J088Y83E"] === false);
  await page.evaluate(() => {
    const link = Array.from(document.querySelectorAll("a")).find(
      (anchor) => anchor.getAttribute("href") === "/build",
    );
    if (!link) throw new Error("Missing dossier builder navigation link");
    link.click();
  });
  await page.waitForURL("**/build");
  await page.goto(origin + "/input");
  await page.waitForURL("**/input");
  await page.waitForFunction(() => window["ga-disable-G-36J088Y83E"] === true);
  const gpcPage = await browser.newPage();
  await gpcPage.addInitScript(() => {
    Object.defineProperty(navigator, "globalPrivacyControl", { get: () => true });
  });
  await gpcPage.route("**/*", async (route) => {
    const url = new URL(route.request().url());
    if (url.origin !== origin) return route.abort();
    if (url.pathname === "/api/analytics-region") {
      return route.fulfill({ json: { defaultGranted: true } });
    }
    const response = await route.fetch({
      url: base + url.pathname + url.search,
      maxRedirects: 0,
    });
    return route.fulfill({ response });
  });
  await gpcPage.goto(origin);
  await gpcPage.getByRole("button", { name: "Analytics preferences" }).waitFor();
  await assertNoDocumentAnalytics(gpcPage, "Global Privacy Control");
  await gpcPage.close();
  if (realTag) {
    assert.ok(collection.length > 0, "Real tag attempted collection");
    for (const hit of collection) {
      const payload = decodeURIComponent(hit.url + " " + hit.body);
      assert.ok(!payload.includes("synthetic@example.invalid"));
      assert.ok(!payload.includes(origin + "/input"));
    }
  }
  console.log("Consent smoke test passed.");
} finally {
  await browser.close();
}
