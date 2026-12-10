/// <reference types="bun" />
import { describe, expect, test } from "bun:test";
import {
  EVOLUTIONARY_INVENTORY_ITEMS,
  getOrderedInventoryItems,
} from "../data/evolutionaryInventory120";
import {
  keyedResponse,
  referenceT,
  interpretBand,
  scoreEvolutionaryInventory,
} from "./scoreEvolutionaryInventory";
import {
  scaleInterpretations,
  polarityInterpretations,
} from "./evolutionaryInventoryInterpretations";

const neutral = () => Object.fromEntries(EVOLUTIONARY_INVENTORY_ITEMS.map((item) => [item.id, 3]));
describe("evolutionary inventory", () => {
  test("bank and ordering", () => {
    const order = getOrderedInventoryItems();
    expect(order.length).toBe(120);
    expect(new Set(order.map((item) => item.id)).size).toBe(120);
    for (const item of order)
      if (item.pairWith) {
        expect(
          Math.abs(order.indexOf(item) - order.findIndex((anchor) => anchor.id === item.pairWith)),
        ).toBeGreaterThanOrEqual(35);
      }
  });
  test("keying and reference boundaries", () => {
    expect(keyedResponse(1, true)).toBe(5);
    expect(keyedResponse(5, true)).toBe(1);
    expect(referenceT(13.5, 13.5, 4.2)).toBe(50);
    expect(referenceT(-100, 13.5, 4.2)).toBe(20);
    expect(referenceT(100, 13.5, 4.2)).toBe(85);
    expect([44.99, 45, 59.99, 60, 69.99, 70, 85].map(interpretBand)).toEqual([
      "Low",
      "Normative",
      "Normative",
      "Elevated Style",
      "Elevated Style",
      "Prominent Pattern",
      "Prominent Pattern",
    ]);
  });
  test("neutral profile and complete interpretation coverage", () => {
    const result = scoreEvolutionaryInventory(neutral());
    expect(result.personality.length).toBe(15);
    expect(result.distress.length).toBe(4);
    expect(result.primaryStyles.length).toBe(15);
    for (const axis of result.polarities) {
      expect(axis.difference).toBeCloseTo(0);
      expect(polarityInterpretations[axis.id]).toBeDefined();
    }
    for (const scale of [...result.personality, ...result.distress])
      expect(scaleInterpretations[scale.id]).toBeDefined();
    expect(result.validity.flags).toEqual({
      inconsistent: false,
      high_impression_bias: false,
      invalid_infrequency: false,
    });
    expect(result.showSupport).toBe(false);
  });
  test("quality thresholds and crisis support", () => {
    const responses = neutral();
    for (const item of EVOLUTIONARY_INVENTORY_ITEMS) {
      if (item.scale === "inconsistency") {
        responses[item.id] = 5;
        responses[item.pairWith!] = 1;
      }
      if (item.scale === "impression_mgmt") responses[item.id] = 5;
      if (item.scale === "infrequency") responses[item.id] = 4;
      if (item.scale === "depression") responses[item.id] = item.reverse ? 1 : 5;
    }
    const result = scoreEvolutionaryInventory(responses);
    expect(result.validity.flags).toEqual({
      inconsistent: true,
      high_impression_bias: true,
      invalid_infrequency: true,
    });
    expect(result.showSupport).toBe(true);
  });
  test("reject incomplete, unknown and invalid responses", () => {
    expect(() => scoreEvolutionaryInventory({})).toThrow();
    expect(() => scoreEvolutionaryInventory({ ...neutral(), extra: 3 })).toThrow();
    expect(() => scoreEvolutionaryInventory({ ...neutral(), A01: 6 })).toThrow();
    expect(() => scoreEvolutionaryInventory({ ...neutral(), A01: 2.5 })).toThrow();
  });
});
