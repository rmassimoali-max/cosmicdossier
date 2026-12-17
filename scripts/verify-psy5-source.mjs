import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const source = "https://ipip.ori.org/newCAT-PD-SFv1.1Keys.htm";
const base = new URL("../src/lib/assessments/comprehensive-psy5/", import.meta.url);
const bank = await readFile(new URL("itemsData.server.ts", base), "utf8");
const reliability = await readFile(new URL("reliabilityData.ts", base), "utf8");
const response = await fetch(source);
assert.ok(response.ok, "Official source unavailable");
const bytes = await response.arrayBuffer();
let html;
try {
  html = new TextDecoder("utf-8", { fatal: true }).decode(bytes);
} catch {
  html = new TextDecoder("windows-1252", { fatal: true }).decode(bytes);
}
const decode = (s) =>
  s
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;|&#160;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&alpha;/gi, "α")
    .replace(/&rsquo;/gi, "’")
    .replace(/&apos;|&#39;/gi, "'")
    .replace(/&quot;/gi, '"')
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/\s+/g, " ")
    .trim();

const expected = new Map();
const coefficients = new Map();
let scale;
for (const row of html.matchAll(/<tr\b[^>]*>([\s\S]*?)<\/tr>/gi)) {
  const cells = [...row[1].matchAll(/<t[dh]\b[^>]*>([\s\S]*?)<\/t[dh]>/gi)].map((m) =>
    decode(m[1]),
  );
  const header = cells
    .join(" ")
    .match(
      /^(.+?)\s*\(\s*(\d+) items\s*;\s*Comm\s*α\s*=\s*([.\d]+)\s*,\s*Pat\s*α\s*=\s*([.\d]+)\s*\)/i,
    );
  if (header) {
    scale = header[1];
    assert.ok(!coefficients.has(scale), "Duplicate scale");
    coefficients.set(scale, [Number(header[2]), Number(header[3]), Number(header[4])]);
  } else if (cells.length === 3 && /^\d+$/.test(cells[0]) && /^\d+$/.test(cells[1])) {
    assert.ok(scale, "Item without scale");
    const sf = Number(cells[0]);
    assert.ok(!expected.has(sf), "Duplicate source identifier");
    expected.set(sf, {
      cat: Number(cells[1]),
      scale,
      key: /\(RK\)$/.test(cells[2]) ? "-" : "+",
      text: cells[2].replace(/\s*\(RK\)$/, ""),
    });
  }
}
assert.equal(expected.size, 216, "Source item count");
assert.equal(coefficients.size, 33, "Source scale count");
const actual = [
  ...bank.matchAll(
    /id: "cat_pd_(\d+)",\s*sfId: (\d+),\s*catId: (\d+),\s*scale: "([^"]+)",\s*key: "([+-])",\s*text:\s*("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'),/g,
  ),
];
assert.equal(actual.length, 216);
// Prettier may choose single quotes for items containing double quotes.
const decodeItemWording = (literal) => {
  if (literal.startsWith('"')) return JSON.parse(literal);
  const escaped = literal.slice(1, -1).replace(/\\[\s\S]|"/g, (token) => {
    if (token === "\\'") return "'";
    if (token === '"') return '\\"';
    return token;
  });
  return JSON.parse('"' + escaped + '"');
};
const seen = new Set();
for (const [, id, sf, cat, name, key, wording] of actual) {
  assert.equal(Number(id), Number(sf));
  assert.ok(!seen.has(Number(sf)));
  seen.add(Number(sf));
  assert.deepEqual(
    { cat: Number(cat), scale: name, key, text: decodeItemWording(wording) },
    expected.get(Number(sf)),
    "Mismatch for static-form item " + sf,
  );
}
const alphas = [
  ...reliability.matchAll(
    /(?:^|\n)\s*(?:"([^"]+)"|([A-Za-z]+)):\s*\{\s*communityAlpha:\s*([.\d]+),\s*patientAlpha:\s*([.\d]+),\s*communityN:\s*(\d+),\s*patientN:\s*(\d+),/g,
  ),
];
assert.equal(alphas.length, 33);
for (const [, quoted, bare, community, patient, cn, pn] of alphas) {
  const name = quoted || bare;
  assert.deepEqual(
    [...expected.values()].filter((item) => item.scale === name).length,
    coefficients.get(name)?.[0],
  );
  assert.deepEqual([Number(community), Number(patient)], coefficients.get(name)?.slice(1));
  assert.equal(Number(cn), 1269);
  assert.equal(Number(pn), 628);
}
const plain = decode(html);
assert.match(plain, /Community Sample\s*\(N\s*=\s*1,269\)/);
assert.match(plain, /Patient Sample\s*\(N\s*=\s*628\)/);
console.log("PASS: 216 exact source items, 33 scales, 66 reliability coefficients, sample sizes");
