// Run against a built node-server preview; CI invokes this after server readiness.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const base = process.env.CLINICAL_TEST_BASE ?? "http://127.0.0.1:8080";
const canonical = "https://www.cosmicdossier.com";
const expected = {
  "personality-disorders": [
    "paranoid",
    "schizoid",
    "schizotypal",
    "antisocial",
    "borderline",
    "histrionic",
    "narcissistic",
    "avoidant",
    "dependent",
    "obsessive-compulsive",
    "trait-specified",
  ],
  "anxiety-disorders": [
    "generalized-anxiety-disorder",
    "panic-disorder",
    "social-anxiety-disorder",
    "agoraphobia",
    "specific-phobias",
    "separation-anxiety-disorder",
    "selective-mutism",
    "substance-medication-induced-anxiety",
    "anxiety-due-to-medical-condition",
    "obsessive-compulsive-disorder",
  ],
  trauma: [
    "post-traumatic-stress-disorder",
    "complex-ptsd",
    "acute-stress-disorder",
    "adjustment-disorders",
    "dissociative-identity-disorder",
    "depersonalization-derealization-disorder",
  ],
  neurodevelopmental: [
    "adhd",
    "autism-spectrum-disorder",
    "tic-disorders-and-tourette-syndrome",
    "specific-learning-disorders",
    "communication-and-motor-disorders",
  ],
  "mood-disorders": [
    "major-depressive-disorder",
    "persistent-depressive-disorder",
    "bipolar-i-disorder",
    "bipolar-ii-disorder",
    "cyclothymic-disorder",
    "premenstrual-dysphoric-disorder",
  ],
  "psychotic-disorders": [
    "schizophrenia",
    "schizoaffective-disorder",
    "schizophreniform-disorder",
    "brief-psychotic-disorder",
    "delusional-disorder",
    "substance-medication-induced-psychotic-disorder",
  ],
};
const clinical = new Set(
  Object.entries(expected).flatMap(([hub, slugs]) => slugs.map((slug) => "/" + hub + "/" + slug)),
);
const sitemap = readFileSync(new URL("../public/sitemap.xml", import.meta.url), "utf8");
const paths = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)]
  .map(([, url]) => new URL(url).pathname)
  .filter((path) => Object.keys(expected).includes(path.split("/")[1]));
for (const path of clinical) assert.ok(paths.includes(path), path + " sitemap");
const representativeExclusions = [
  "/",
  "/therapy",
  "/articles/emdr-therapy",
  "/mbti",
  "/attachment",
  "/systems/enneagram",
  "/systems/astrology",
  "/articles",
  "/tests",
  "/tests/dimensional-personality-style",
];
const grouped = new Set([
  "/neurodevelopmental/tic-disorders-and-tourette-syndrome",
  "/neurodevelopmental/communication-and-motor-disorders",
]);
const withoutDirectCodes = new Set([
  "/anxiety-disorders/substance-medication-induced-anxiety",
  "/psychotic-disorders/substance-medication-induced-psychotic-disorder",
]);
const missingCM = new Set(["/trauma/complex-ptsd", "/personality-disorders/trait-specified"]);
const missingICD11 = new Set([
  "/trauma/acute-stress-disorder",
  "/psychotic-disorders/schizophreniform-disorder",
  "/psychotic-disorders/brief-psychotic-disorder",
]);

function nodes(value) {
  if (!value || typeof value !== "object") return [];
  return [value, ...Object.values(value).flatMap(nodes)];
}
let count = 0;
for (const pathname of [...paths, ...representativeExclusions]) {
  const response = await fetch(base + pathname, { redirect: "manual" });
  assert.equal(response.status, 200, pathname);
  const html = await response.text();
  const schemas = [
    ...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g),
  ].flatMap(([, raw]) => nodes(JSON.parse(raw)));
  const conditions = schemas.filter(
    (node) => node["@type"] === "MedicalCondition" && node["@id"]?.includes("#clinical-condition-"),
  );
  const body = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "");
  const cards = [
    ...body.matchAll(/<section[^>]*id="clinical-classification"[^>]*>[\s\S]*?<\/section>/g),
  ];
  if (!clinical.has(pathname)) {
    assert.equal(cards.length, 0, pathname + " must not have card");
    assert.equal(conditions.length, 0, pathname + " must not have new schema");
    continue;
  }
  count++;
  assert.equal(cards.length, 1, pathname + " single card");
  assert.ok(
    schemas.some((node) => node["@type"] === "FAQPage"),
    pathname + " FAQ",
  );
  assert.ok(
    schemas.some((node) => node["@type"] === "BreadcrumbList"),
    pathname + " breadcrumbs",
  );
  assert.equal(conditions.length, grouped.has(pathname) ? 3 : 1, pathname + " condition count");
  const [card] = cards[0];
  assert.ok(card.includes("General Diagnostic Requirements"), pathname);
  assert.ok(card.includes("not for medical billing or self-diagnosis"), pathname);
  // The card precedes the second content section (not just the TOC link).
  if (pathname.startsWith("/personality-disorders/")) {
    assert.ok(body.indexOf(">Overview</h2>") < body.indexOf(card), pathname + " overview position");
    assert.ok(
      body.indexOf(card) < body.indexOf(">Core features</h2>"),
      pathname + " core position",
    );
  } else if (pathname.startsWith("/anxiety-disorders/")) {
    assert.ok(
      body.indexOf(card) < body.indexOf(">DSM-5-TR diagnostic overview</h2>"),
      pathname + " overview position",
    );
  } else {
    assert.ok(body.indexOf('id="section-1"') < body.indexOf(card), pathname + " overview position");
    assert.ok(body.indexOf(card) < body.indexOf('id="section-2"'), pathname + " core position");
  }
  for (const condition of conditions) {
    assert.equal(condition.url, canonical + pathname);
    assert.ok(condition.name && condition.description);
    assert.equal(condition.associatedAnatomy["@type"], "AnatomicalSystem");
    const codes = condition.code ?? [];
    if (withoutDirectCodes.has(pathname)) assert.equal(codes.length, 0);
    else {
      if (!missingCM.has(pathname))
        assert.ok(
          codes.some((entry) => entry.codingSystem === "ICD-10-CM"),
          pathname + " ICD-10-CM",
        );
      if (!missingICD11.has(pathname) && condition.name !== "Provisional tic disorder")
        assert.ok(
          codes.some((entry) => entry.codingSystem === "ICD-11"),
          pathname + " ICD-11",
        );
    }
    for (const entry of codes) {
      assert.equal(entry["@type"], "MedicalCode");
      assert.match(entry.codeValue, /^[A-Z0-9]+(?:\.[A-Z0-9]+)?$/);
      assert.ok(
        card.includes(">" + entry.codeValue + "</span>"),
        pathname + " visible code matches schema",
      );
    }
  }
}
assert.equal(count, 44);
const redirected = await fetch(base + "/anxiety-disorders/post-traumatic-stress-disorder", {
  redirect: "manual",
});
assert.equal(redirected.status, 301);
assert.ok(redirected.headers.get("location").endsWith("/trauma/post-traumatic-stress-disorder"));
console.log(
  "Verified 44 clinical cards, 48 named condition nodes, FAQ/breadcrumb preservation, card placement, visible code parity, exclusions and PTSD redirect.",
);

await import("./hub-library-ssr-check.mjs");
