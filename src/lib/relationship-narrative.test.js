import { describe, expect, test } from "bun:test";
import { crossAspects } from "./synastry";
import { buildDossier, buildSynastry } from "./generate";
import { emptyPerson } from "./session";

describe("cross-chart angular separation", () => {
  for (const [longitude, type] of [
    [0, "conjunction"],
    [60, "sextile"],
    [90, "square"],
    [120, "trine"],
    [180, "opposition"],
    [359, "conjunction"],
  ]) {
    test(`recognizes ${longitude} degrees as ${type}`, () => {
      const a = { placements: [{ label: "Moon", longitude: 0 }] };
      const b = { placements: [{ label: "Moon", longitude }] };
      expect(crossAspects(a, b)[0]?.type).toBe(type);
    });
  }
});

test("relationship generation preserves individual assessment lenses", () => {
  const a = {
    ...emptyPerson(),
    name: "Example A",
    mbti: "INFJ",
    attachment: "Fearful-Avoidant",
    assessmentResults: {
      "love-styles": { words: 80, time: 80, gifts: 80, service: 50, touch: 20 },
      resilience: { resilience: 50 },
    },
  };
  const b = { ...emptyPerson(), name: "Example B", mbti: "ENFJ", attachment: "Secure" };
  const before = buildDossier(a);
  const relationship = buildSynastry(a, undefined, b, undefined);
  const after = buildDossier(a);
  expect(before.sections.some((s) => s.title.includes("Love Styles"))).toBe(true);
  expect(before.sections.some((s) => s.title.includes("Resilience"))).toBe(true);
  expect(after.sections).toEqual(before.sections);
  expect(
    relationship.sections.find((s) => s.title === "Cross-System Relationship Synthesis")?.body,
  ).toContain("Example A");
});
