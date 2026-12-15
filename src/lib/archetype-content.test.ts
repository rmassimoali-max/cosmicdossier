import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { ARCHETYPES, archetypeBySlug } from "./archetypes";
import { ARCHETYPE_CONTENT, archetypeContentBySlug } from "./archetype-content";
import { testBySlug } from "./tests";

describe("Archetype content integrity", () => {
  test("every archetype has expanded content", () => {
    expect(Object.keys(ARCHETYPE_CONTENT).sort()).toEqual(
      ARCHETYPES.map((item) => item.slug).sort(),
    );
  });

  for (const archetype of ARCHETYPES) {
    describe(archetype.name, () => {
      const content = ARCHETYPE_CONTENT[archetype.slug];
      if (!content) {
        throw new Error(`Missing content for ${archetype.slug}`);
      }

      test("has complete editorial content", () => {
        expect(content).toBeDefined();
        expect(content.subtitle.length).toBeGreaterThan(0);
        expect(content.metaDescription.length).toBeGreaterThan(0);
        expect(content.centralTension.length).toBeGreaterThan(0);
        expect(content.coreMotivation.length).toBeGreaterThan(0);
        expect(content.coreFear.length).toBeGreaterThan(0);
        expect(content.sections.length).toBeGreaterThanOrEqual(9);
        expect(content.reflectionQuestions.length).toBeGreaterThanOrEqual(5);
        expect(content.faqs.length).toBeGreaterThanOrEqual(4);
      });

      test("has unique and populated article sections", () => {
        const ids = content.sections.map((section) => section.id);
        expect(new Set(ids).size).toBe(ids.length);

        for (const section of content.sections) {
          expect(section.heading.trim().length).toBeGreaterThan(0);
          expect(section.paragraphs.length).toBeGreaterThan(0);
          for (const paragraph of section.paragraphs) {
            expect(paragraph.trim().length).toBeGreaterThan(0);
          }
        }
      });

      test("links only to valid related archetypes", () => {
        expect(content.relatedArchetypes.length).toBeGreaterThan(0);
        expect(content.relatedArchetypes).not.toContain(archetype.slug);

        for (const slug of content.relatedArchetypes) {
          expect(archetypeBySlug(slug)).toBeDefined();
        }
      });

      test("links only to registered assessments", () => {
        expect(content.relatedAssessments.length).toBeGreaterThan(0);

        for (const slug of content.relatedAssessments) {
          expect(testBySlug(slug)).toBeDefined();
        }
      });
    });
  }

  test("unknown archetypes return undefined", () => {
    expect(archetypeContentBySlug("not-an-archetype")).toBeUndefined();
  });

  test("directory and all profiles appear once in sitemap", () => {
    const sitemap = readFileSync("public/sitemap.xml", "utf8");
    const paths = ["/archetype", ...ARCHETYPES.map((item) => `/archetype/${item.slug}`)];

    for (const path of paths) {
      const entry = `<loc>https://www.cosmicdossier.com${path}</loc>`;
      expect(sitemap.split(entry).length - 1).toBe(1);
    }
  });
});
