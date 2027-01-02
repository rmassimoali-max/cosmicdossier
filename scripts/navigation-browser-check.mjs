// Run against the built node-server preview with Playwright installed.
import assert from "node:assert/strict";
import { chromium } from "playwright";

const base = process.env.NAVIGATION_TEST_BASE || "http://localhost:8080";
const clinical = [
  "/personality-disorders",
  "/anxiety-disorders",
  "/trauma",
  "/trauma/dissociative-identity-disorder",
  "/trauma/depersonalization-derealization-disorder",
  "/neurodevelopmental",
  "/mood-disorders",
  "/psychotic-disorders",
  "/therapy",
];
const browser = await chromium.launch({
  headless: true,
  executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE,
});

async function newPage(options) {
  const page = await browser.newPage(options);
  // Keep the test local: no analytics, external fonts, or other network services.
  await page.route("**/*", (route) =>
    new URL(route.request().url()).origin === new URL(base).origin
      ? route.continue()
      : route.abort(),
  );
  return page;
}

async function assertClinicalLinks(nav) {
  const hrefs = await nav
    .locator("a")
    .evaluateAll((links) => links.map((link) => link.getAttribute("href")));
  assert.deepEqual(
    hrefs.filter((href) => clinical.includes(href)),
    clinical,
  );
}

async function assertExpanded(button, expected) {
  await button
    .page()
    .waitForFunction(
      ({ id, expanded }) =>
        document
          .querySelector(`[aria-controls="${CSS.escape(id)}"]`)
          ?.getAttribute("aria-expanded") === expanded,
      { id: await button.getAttribute("aria-controls"), expanded: String(expected) },
    );
}

try {
  // JS disabled proves that the collapsed links are present in server-rendered HTML.
  const ssr = await newPage({ javaScriptEnabled: false, viewport: { width: 320, height: 568 } });
  await ssr.goto(base);
  await assertClinicalLinks(ssr.locator('header nav[aria-label="Site"]'));
  await assertClinicalLinks(ssr.locator('header nav[aria-label="Main navigation"]'));
  const agencyPath = "/tests/locus-of-control-agency";
  const agencyArticles = [
    "/articles/psychological-reactance",
    "/articles/what-resilience-really-means",
    "/articles/why-some-people-overanalyze-everything",
  ];
  assert.equal((await ssr.goto(base + agencyPath)).status(), 200);
  for (const article of agencyArticles) {
    assert.ok(await ssr.locator(`a[href="${article}"]`).count(), article);
  }
  for (const article of agencyArticles) {
    assert.equal((await ssr.goto(base + article)).status(), 200);
    assert.ok(await ssr.locator(`a[href="${agencyPath}"]`).count(), article);
  }
  await ssr.close();

  const mobile = await newPage({
    viewport: { width: 320, height: 568 },
    isMobile: true,
    hasTouch: true,
  });
  await mobile.goto(base);
  await mobile.waitForLoadState("networkidle");
  const menu = mobile.getByRole("button", { name: "Menu", exact: true });
  await menu.click();
  await assertExpanded(menu, true);
  const drawer = mobile.getByRole("navigation", { name: "Site", exact: true });
  const accordion = drawer.getByRole("button", { name: "Conditions & Therapy" });
  await assertExpanded(accordion, false);
  await assertClinicalLinks(drawer);
  const collapsed = drawer.locator(`[id="${await accordion.getAttribute("aria-controls")}"]`);
  assert.equal(await collapsed.getAttribute("inert"), "");
  const cta = drawer.getByRole("link", { name: "Build My Dossier" });
  assert.ok(await cta.isVisible());
  const ctaBefore = await cta.boundingBox();
  assert.ok(ctaBefore.y + ctaBefore.height <= 568);
  const scrolling = drawer.locator(".overflow-y-auto");
  assert.ok(
    await scrolling.evaluate((element) => element.scrollHeight <= element.clientHeight + 1),
    "Collapsed menu fits a short mobile viewport",
  );

  await accordion.click();
  await assertExpanded(accordion, true);
  await mobile.waitForFunction(() => {
    const region = document.querySelector('header nav[aria-label="Site"] .overflow-y-auto');
    return region.scrollHeight > region.clientHeight;
  });
  const ctaAfter = await cta.boundingBox();
  assert.ok(ctaAfter.y + ctaAfter.height <= 568, "CTA remains within viewport when expanded");
  await drawer.getByRole("link", { name: "Personality Disorders" }).click();
  await mobile.waitForURL("**/personality-disorders");
  await assertExpanded(menu, false);
  await menu.click();
  await assertExpanded(accordion, true);
  assert.equal(
    await drawer.getByRole("link", { name: "Personality Disorders" }).getAttribute("aria-current"),
    "page",
  );
  await mobile.keyboard.press("Escape");
  await assertExpanded(menu, false);
  assert.ok(await menu.evaluate((element) => element === document.activeElement));

  await mobile.goto(base + "/personality-disorders/borderline");
  await mobile.waitForLoadState("networkidle");
  await menu.click();
  await assertExpanded(accordion, true);
  assert.ok(await drawer.locator('a[href="/personality-disorders"]').getAttribute("aria-current"));
  await mobile.close();

  const desktop = await newPage({ viewport: { width: 1280, height: 800 } });
  await desktop.goto(base);
  await desktop.waitForLoadState("networkidle");
  const main = desktop.getByRole("navigation", { name: "Main navigation" });
  const dropdown = main.getByRole("button", { name: "Conditions & Therapy" });
  const desktopCta = desktop
    .locator("header > div")
    .getByRole("link", { name: "Build My Dossier" });
  assert.ok(await desktopCta.isVisible());
  assert.ok(
    await desktopCta.evaluate((element) => element.getBoundingClientRect().right <= innerWidth),
  );
  assert.ok(!(await desktop.getByRole("button", { name: "Menu", exact: true }).isVisible()));
  await assertExpanded(dropdown, false);
  await assertClinicalLinks(main);
  await dropdown.hover();
  await assertExpanded(dropdown, true);
  await desktop.mouse.move(10, 300);
  await assertExpanded(dropdown, false);
  await dropdown.focus();
  await desktop.keyboard.press("Enter");
  await assertExpanded(dropdown, true);
  await desktop.keyboard.press("Tab");
  assert.equal(
    await desktop.evaluate(() => document.activeElement?.getAttribute("href")),
    clinical[0],
  );
  await desktop.keyboard.press("Escape");
  await assertExpanded(dropdown, false);
  assert.ok(await dropdown.evaluate((element) => element === document.activeElement));
  await dropdown.click();
  await assertExpanded(dropdown, true);
  await desktop.mouse.click(20, 300);
  await assertExpanded(dropdown, false);
  await dropdown.click();
  await main.getByRole("link", { name: "Therapy", exact: true }).click();
  await desktop.waitForURL("**/therapy");
  await assertExpanded(dropdown, false);
  await dropdown.click();
  assert.equal(
    await main.getByRole("link", { name: "Therapy", exact: true }).getAttribute("aria-current"),
    "page",
  );
  await desktop.goto(base + "/tests");
  await desktop.waitForLoadState("networkidle");
  const free = desktop.locator("#free-assessments");
  const cards = free.locator("a.assessment-card");
  const slugs = async () =>
    cards.evaluateAll((links) =>
      links.map((link) => new URL(link.href).pathname.split("/").pop()).sort(),
    );
  assert.equal(await cards.count(), 34);
  const badges = free.getByText("Recommended for Dossier", { exact: true });
  assert.equal(await badges.count(), 6);
  assert.deepEqual(
    await badges.evaluateAll((items) =>
      items.map((badge) => new URL(badge.closest("a").href).pathname.split("/").pop()).sort(),
    ),
    [
      "attachment-style",
      "big-five",
      "defense-mechanisms",
      "dimensional-personality-style",
      "maladaptive-schemas",
      "schema-modes",
    ],
  );
  for (const [label, expected] of [
    ["Exploring Identity & Core Traits", ["big-five", "enneagram"]],
    [
      "Understanding Relationship Patterns",
      ["attachment-style", "rejection-sensitivity", "relational-apperception"],
    ],
    [
      "Mapping Defenses & Shadow Dynamics",
      [
        "defense-mechanisms",
        "dimensional-personality-style",
        "maladaptive-schemas",
        "schema-modes",
      ],
    ],
  ]) {
    const button = desktop.getByRole("button", { name: label });
    await button.click();
    await desktop.waitForFunction(
      (count) => document.querySelectorAll("#free-assessments a.assessment-card").length === count,
      expected.length,
    );
    assert.equal(await button.getAttribute("aria-pressed"), "true");
    assert.deepEqual(await slugs(), expected);
    if (label.startsWith("Exploring")) {
      assert.equal(
        await desktop
          .getByRole("link", { name: "Explore Personality Archetypes" })
          .getAttribute("href"),
        "/archetype",
      );
    }
    await desktop.getByRole("button", { name: "Show all 34 tests" }).click();
    await desktop.waitForFunction(
      () => document.querySelectorAll("#free-assessments a.assessment-card").length === 34,
    );
  }
  console.log("PASS: all three assessment paths, 34-test reset, six badges, and archetype link.");
  await desktop.close();

  console.log(
    "PASS: navigation SSR links, mobile drawer, sticky CTA, clinical active routes, desktop interactions.",
  );
} finally {
  await browser.close();
}
