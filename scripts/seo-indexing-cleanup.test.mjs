import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const generator = path.join(root, "scripts/generate-sitemap.mjs");
const base = "https://www.cosmicdossier.com";
const ledger = JSON.parse(fs.readFileSync(path.join(root, "scripts/sitemap-lastmod.json"), "utf8"));

function runFixture(t, env = {}) {
  const temp = fs.mkdtempSync(path.join(os.tmpdir(), "cosmic-sitemap-"));
  t.after(() => fs.rmSync(temp, { recursive: true, force: true }));
  fs.mkdirSync(path.join(temp, "public"));
  fs.mkdirSync(path.join(temp, "src"));
  fs.cpSync(path.join(root, "src/lib"), path.join(temp, "src/lib"), { recursive: true });
  // Simulate an older static sitemap still containing the two utility paths.
  const prior = fs.readFileSync(path.join(root, "public/sitemap.xml"), "utf8");
  const stale = prior.replace(
    "</urlset>",
    `  <url><loc>${base}/billing</loc></url>\n  <url><loc>${base}/account-data</loc></url>\n</urlset>`,
  );
  const output = path.join(temp, "public/sitemap.xml");
  fs.writeFileSync(output, stale);
  const flags = {
    ...process.env,
    VERCEL_ENV: "preview",
    EVOLUTIONARY_ASSESSMENT_ENABLED: "false",
    EVOLUTIONARY_INTEGRATION_VERIFIED: "false",
    PSY5_ASSESSMENT_ENABLED: "false",
    PSY5_SOURCE_VERIFIED: "false",
    PSY5_INTEGRATION_VERIFIED: "false",
    COMPLETE_DOSSIER_ENABLED: "false",
    ...env,
  };
  const run = () =>
    execFileSync(process.execPath, [generator], { cwd: temp, env: flags, encoding: "utf8" });
  run();
  const xml = fs.readFileSync(output, "utf8");
  const entries = new Map(
    [...xml.matchAll(/<url><loc>([^<]+)<\/loc><lastmod>([^<]+)<\/lastmod><\/url>/g)].map(
      ([, url, date]) => [url, date],
    ),
  );
  assert.equal(entries.size, [...xml.matchAll(/<loc>/g)].length);
  assert.ok(entries.size >= 240);
  for (const [url, date] of entries) {
    assert.ok(url.startsWith(base + "/"), url);
    assert.match(date, /^\d{4}-\d{2}-\d{2}$/);
    assert.equal(new Date(date).toISOString().slice(0, 10), date);
    assert.equal(date, ledger[new URL(url).pathname], url);
  }
  for (const [alias, target] of [
    ["/articles/anxiety-disorders", "/anxiety-disorders"],
    ["/articles/trauma-and-stressor-disorders", "/trauma"],
    ["/articles/clinical-personality-disorders", "/personality-disorders"],
    ["/articles/therapy-treatment-approaches", "/therapy"],
  ]) {
    assert.ok(!entries.has(base + alias), alias + " excluded");
    assert.ok(entries.has(base + target), target + " canonical");
  }
  assert.ok(!entries.has(base + "/billing"));
  assert.ok(!entries.has(base + "/account-data"));
  run();
  assert.equal(fs.readFileSync(output, "utf8"), xml, "rebuilding must not bump lastmod");
  return entries;
}

test("sitemap excludes utility and disabled premium routes and preserves URL-level dates", (t) => {
  const entries = runFixture(t);
  assert.ok(!entries.has(base + "/assessments/evolutionary-personality-inventory"));
  assert.ok(!entries.has(base + "/assessments/comprehensive-psy5-personality-inventory"));
  assert.ok(!entries.has(base + "/pricing"));
  for (const pathname of [
    "/articles/why-some-people-need-reassurance-constantly",
    "/articles/the-psychology-of-people-pleasing",
    "/articles/the-five-love-languages",
    "/tests/dimensional-personality-style",
    "/tests/highly-sensitive-person",
    "/tests/resilience",
    "/tests/love-styles",
    "/attachment/anxious",
  ]) {
    assert.equal(entries.get(base + pathname), "2026-12-17");
  }
});

test("public release keeps premium routes dated without exposing account utilities", (t) => {
  const entries = runFixture(t, {
    VERCEL_ENV: "production",
    EVOLUTIONARY_ASSESSMENT_ENABLED: "true",
    EVOLUTIONARY_INTEGRATION_VERIFIED: "true",
    PSY5_ASSESSMENT_ENABLED: "true",
    PSY5_SOURCE_VERIFIED: "true",
    PSY5_INTEGRATION_VERIFIED: "true",
    COMPLETE_DOSSIER_ENABLED: "true",
  });
  assert.equal(entries.get(base + "/assessments/evolutionary-personality-inventory"), "2026-12-17");
  assert.ok(entries.has(base + "/assessments/comprehensive-psy5-personality-inventory"));
  assert.ok(entries.has(base + "/pricing"));
});
