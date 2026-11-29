import {
  traitItems,
  orderedItems,
  pairs as realPairs,
  pages,
  reliability,
} from "./itemsData.server";
import { test } from "node:test";
import assert from "node:assert/strict";
import { scoreAssessment, domains, type Item, type Pair, type Responses } from "./scoringEngine";

const traits: Item[] = Object.values(domains).flatMap((scales) =>
  Object.entries(scales).flatMap(([scale, count]) =>
    Array.from({ length: count }, (_, i): Item => ({
      id: scale + ":" + i,
      scale,
      key: i === 0 ? "-" : "+",
    })),
  ),
);
const checks: Item[] = Array.from({ length: 4 }, (_, i) => ({ id: "check" + i, validity: true }));
const items = [...traits, ...checks];
const pairs: Pair[] = Array.from({ length: 8 }, (_, i) => ({
  a: traits[i * 2]!.id,
  b: traits[i * 2 + 1]!.id,
  reverseA: false,
  reverseB: false,
}));
const neutral = (): Responses => Object.fromEntries(items.map((item) => [item.id, 3]));
const start = 1000000;
const score = (responses = neutral(), seconds = 480) =>
  scoreAssessment(items, pairs, responses, start, start + seconds * 1000);

test("33 scales and five domains with neutral midpoint", () => {
  const result = score();
  assert.equal(traits.length, 216);
  assert.equal(result.scales.length, 33);
  assert.equal(result.domains.length, 5);
  for (const scale of result.scales) {
    assert.equal(scale.mean, 3);
    assert.equal(scale.percentage, 50);
    assert.equal(scale.rawSum, scale.itemCount * 3);
  }
});
test("reverse keys and inverse disconstraint facets", () => {
  const responses = Object.fromEntries(
    items.map((item) => [item.id, "key" in item && item.key === "-" ? 1 : 5]),
  );
  const result = score(responses);
  assert.ok(result.scales.every((s) => s.mean === 5 && s.percentage === 100));
  assert.equal(result.domains.find((d) => d.domain === "DISC")?.mean, 3.5);
});
test("infrequency boundary", () => {
  const responses = neutral();
  responses["check0"] = 4;
  assert.equal(score(responses).validity.metrics[0]!.flagged, false);
  responses["check1"] = 5;
  assert.equal(score(responses).validity.metrics[0]!.flagged, true);
});
test("paired discrepancy boundary", () => {
  const responses = neutral();
  for (const pair of pairs) {
    responses[pair.a] = 1;
    responses[pair.b] = 3;
  }
  assert.equal(score(responses).validity.metrics[1]!.value, 2);
  assert.equal(score(responses).validity.metrics[1]!.flagged, true);
  responses[pairs[0]!.a] = 2;
  assert.equal(score(responses).validity.metrics[1]!.flagged, false);
});
test("longstring boundary", () => {
  const responses = Object.fromEntries(items.map((item, i) => [item.id, (i % 2) + 1]));
  for (let i = 0; i < 14; i++) responses[items[i]!.id] = 5;
  assert.equal(score(responses).validity.metrics[2]!.value, 14);
  assert.equal(score(responses).validity.metrics[2]!.flagged, false);
  responses[items[14]!.id] = 5;
  assert.equal(score(responses).validity.metrics[2]!.flagged, true);
});
test("completion time boundary", () => {
  assert.equal(score(neutral(), 479).validity.metrics[3]!.flagged, true);
  assert.equal(score(neutral(), 480).validity.metrics[3]!.flagged, false);
});
test("reject incomplete or out-of-range answers", () => {
  const responses = neutral();
  delete responses[items[0]!.id];
  assert.throws(() => score(responses));
  responses[items[0]!.id] = 6;
  assert.throws(() => score(responses));
});

test("actual item bank, pagination, reliability and scoring integration", () => {
  assert.equal(traitItems.length, 216);
  assert.equal(new Set(traitItems.map((i) => i.catId)).size, 216);
  assert.equal(pages.length, 12);
  assert.deepEqual(
    pages.map((p) => p.length),
    [18, 19, 18, 18, 19, 18, 18, 19, 18, 18, 19, 18],
  );
  const responses = Object.fromEntries(
    orderedItems.map((i) => [i.id, "key" in i && i.key === "-" ? 1 : "validity" in i ? 1 : 5]),
  );
  const result = scoreAssessment(orderedItems, realPairs, responses, start, start + 480000);
  assert.equal(result.scales.length, 33);
  assert.equal(Object.keys(reliability).length, 33);
  for (const s of result.scales) {
    assert.equal(s.mean, 5);
    assert.ok(Object.hasOwn(reliability, s.name));
  }
});
