// @ts-expect-error Bun provides this module at test runtime.
import { describe, expect, test } from "bun:test";
import { DARK_TRIAD_TEST, scoreDarkTriadTest } from "./dark-triad";
import { bandFor, decodeAnswers, encodeAnswers } from "./types";

describe("Short Dark Triad", () => {
  const items = DARK_TRIAD_TEST.items;
  test("has nine items per trait and the five specified reverse keys", () => {
    expect(items).toHaveLength(27);
    expect(items.filter((item) => item.reverse).map((item) => item.id)).toEqual([
      "sd3-11",
      "sd3-15",
      "sd3-17",
      "sd3-20",
      "sd3-25",
    ]);
    for (const dim of DARK_TRIAD_TEST.dimensions) {
      expect(items.filter((item) => item.dimension === dim.key)).toHaveLength(9);
    }
  });

  test("scores the minimum, midpoint, and maximum independently", () => {
    for (const [value, expected] of [
      [1, 0],
      [3, 50],
      [5, 100],
    ] as const) {
      const answers = Object.fromEntries(
        items.map((item) => [item.id, item.reverse ? 6 - value : value]),
      );
      expect(Object.values(scoreDarkTriadTest(answers))).toEqual([expected, expected, expected]);
    }
  });

  test("uses the requested rounded-mean bands for every possible nine-item sum", () => {
    for (const dim of DARK_TRIAD_TEST.dimensions) {
      for (let sum = 9; sum <= 45; sum++) {
        const mean = Math.round((sum / 9) * 10) / 10;
        const percent = Math.round(((sum / 9 - 1) / 4) * 100);
        expect(bandFor(dim, percent).label).toBe(
          mean <= 2.3 ? "Low" : mean >= 3.7 ? "High" : "Moderate",
        );
      }
    }
  });

  test("round-trips SD3 answers and rejects twelve-item legacy links", () => {
    const answers = Object.fromEntries(items.map((item) => [item.id, 3]));
    expect(decodeAnswers(items, encodeAnswers(items, answers), DARK_TRIAD_TEST.scale)).toEqual(
      answers,
    );
    expect(decodeAnswers(items, "v1" + "3".repeat(12), DARK_TRIAD_TEST.scale)).toBeNull();
  });
});
