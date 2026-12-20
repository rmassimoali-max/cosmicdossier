import { describe, expect, test } from "bun:test";
import { renderToStaticMarkup } from "react-dom/server";
import { ARCHETYPES, archetypeEmblemForHeadline } from "@/lib/archetypes";
import { ArchetypeEmblem } from "./ArchetypeEmblem";

describe("Hybrid archetype emblems", () => {
  test("all eight archetypes have distinct standalone SVGs in both styles", () => {
    expect(new Set(ARCHETYPES.map((archetype) => archetype.emblem)).size).toBe(8);
    for (const variant of ["sigil", "medallion"] as const) {
      const artwork = ARCHETYPES.map(({ emblem }) =>
        renderToStaticMarkup(<ArchetypeEmblem archetype={emblem} variant={variant} />),
      );
      expect(new Set(artwork).size).toBe(8);
      for (const svg of artwork) {
        expect(svg).toContain('xmlns="http://www.w3.org/2000/svg"');
        expect(svg).toContain('stroke="#C8A45D"');
        expect(svg).toContain('fill="none"');
        expect(svg).toContain('stroke-linecap="round"');
        expect(svg).toContain('aria-hidden="true"');
        expect(svg).toContain(
          variant === "sigil" ? 'viewBox="0 0 120 120"' : 'viewBox="0 0 200 240"',
        );
        if (variant === "medallion") {
          expect(svg).toContain('stroke-dasharray="2 3"');
          expect(svg).toContain("M20 220 L20 95 A80 80 0 0 1 180 95 L180 220 Z");
        }
      }
    }
  });

  test("headline aliases select artwork without changing the synthesis label", () => {
    for (const archetype of ARCHETYPES) {
      expect(archetypeEmblemForHeadline(archetype.name)).toBe(archetype.emblem);
    }
    const aliases = {
      Perfecter: "strategist",
      Caretaker: "empath",
      Performer: "visionary",
      Individualist: "visionary",
      Observer: "observer",
      Sentinel: "warden",
      Seeker: "firestarter",
      Protector: "maverick",
      Harmoniser: "harmonizer",
    } as const;
    for (const [noun, emblem] of Object.entries(aliases)) {
      expect(archetypeEmblemForHeadline(`The Interior Pattern-Reader ${noun}`)).toBe(emblem);
    }
    expect(archetypeEmblemForHeadline("Your Natal Chart")).toBeUndefined();
    expect(archetypeEmblemForHeadline("Your Psychological Profile")).toBeUndefined();
    expect(archetypeEmblemForHeadline("Your Dossier Preview")).toBeUndefined();
    expect(archetypeEmblemForHeadline("The Unknown")).toBeUndefined();
  });
});
