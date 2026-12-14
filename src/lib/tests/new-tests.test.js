import { describe, expect, test } from "bun:test";
import { RESILIENCE_TEST } from "./resilience";
import { AQ_TEST } from "./autism-quotient";
import { HEXACO_TEST } from "./hexaco";
import { TESTS } from "./index";
import { scoreTest } from "./types";

const all = (t, v) => Object.fromEntries(t.items.map((i) => [i.id, v]));
describe("new tests", () => {
  test("registry has 29 tests", () => expect(TESTS).toHaveLength(29));

  test("narcissistic dynamics is registered after Dark Triad", () => {
    const index = TESTS.findIndex((entry) => entry.slug === "narcissistic-dynamics");

    expect(index).toBeGreaterThan(0);
    expect(TESTS[index - 1].slug).toBe("dark-triad");
    expect(TESTS[index].category).toBe("Dark Traits");
    expect(TESTS[index].items).toHaveLength(24);
  });
  test("resilience v2 has eight direct and four reverse items", () => {
    expect(RESILIENCE_TEST.items).toHaveLength(12);
    expect(RESILIENCE_TEST.items.filter((item) => item.reverse)).toHaveLength(4);
    expect(scoreTest(RESILIENCE_TEST, all(RESILIENCE_TEST, 5)).resilience).toBe(67);
    expect(scoreTest(RESILIENCE_TEST, all(RESILIENCE_TEST, 1)).resilience).toBe(33);
    expect(scoreTest(RESILIENCE_TEST, all(RESILIENCE_TEST, 3)).resilience).toBe(50);
  });
  test("AQ overall averages areas", () =>
    expect(scoreTest(AQ_TEST, all(AQ_TEST, 3)).overall).toBe(50));
  test("HEXACO yields six factors", () =>
    expect(Object.keys(scoreTest(HEXACO_TEST, all(HEXACO_TEST, 4)))).toHaveLength(6));
});
