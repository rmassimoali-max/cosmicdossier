import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { articleBySlug, dossierArticles, therapyGuideArticles } from "./articles";
import { searchIndex, topics, topicLibraryCount } from "./articleTopics";
import { DEPTH_GUIDES, depthGuideAssessments, depthGuideRelatedSlugs } from "./depthGuides";
import { testBySlug } from "./tests";
import { therapyDisorderLinks } from "./therapyDisorderLinks";

describe("depth and relationship bridge dossiers", () => {
  test("the three new dossiers follow the existing 76 without renumbering earlier files", () => {
    expect(dossierArticles[75]?.slug).toBe("understanding-the-dark-triad");
    expect(dossierArticles.slice(76, 79).map((article) => article.slug)).toEqual(
      DEPTH_GUIDES.map((article) => article.slug),
    );
    expect(new Set(dossierArticles.map((article) => article.slug)).size).toBe(
      dossierArticles.length,
    );
    expect(dossierArticles[27]?.slug).toBe("karpman-drama-triangle");
    expect(dossierArticles[59]?.slug).toBe("kernberg-levels-of-personality-organization");
  });

  test("therapy and attachment counts include the new files only in their primary categories", () => {
    expect(therapyGuideArticles).toHaveLength(19);
    expect(topicLibraryCount(topics[4])).toBe(20);
    expect(searchIndex.find((entry) => entry.article === DEPTH_GUIDES[2])?.topic).toBe(
      "attachment-relationships",
    );
    expect(topicLibraryCount(topics[0])).toBe(
      searchIndex.filter((entry) => entry.topic === topics[0].id).length + 1,
    );
  });

  test("new related-file links are reciprocal and resolve", () => {
    for (const guide of DEPTH_GUIDES) {
      expect(depthGuideRelatedSlugs(guide.slug).length).toBeGreaterThan(0);
      for (const slug of depthGuideRelatedSlugs(guide.slug)) {
        expect(articleBySlug(slug)).toBeDefined();
        expect(depthGuideRelatedSlugs(slug)).toContain(guide.slug);
      }
    }
    expect(therapyDisorderLinks["borderline"]).toContain("mentalization-based-treatment-mbt");
    expect(therapyDisorderLinks["borderline"]).toContain("transference-focused-psychotherapy-tfp");
    expect(therapyDisorderLinks["narcissistic"]).toContain(
      "transference-focused-psychotherapy-tfp",
    );
  });

  test("all assessment callouts resolve and new article URLs appear once in the sitemap", () => {
    const sitemap = readFileSync(new URL("../../public/sitemap.xml", import.meta.url), "utf8");
    for (const guide of DEPTH_GUIDES) {
      expect(guide.content.includes("## Educational Disclaimer")).toBe(true);
      expect(guide.content.includes("## Frequently Asked Questions")).toBe(true);
      expect(
        sitemap.split(`<loc>https://www.cosmicdossier.com/articles/${guide.slug}</loc>`).length,
      ).toBe(2);
      for (const slug of depthGuideAssessments[guide.slug] ?? []) {
        expect(testBySlug(slug)).toBeDefined();
      }
      for (const match of guide.content.join("\n").matchAll(/\]\(\/articles\/([^/)]+)\)/g)) {
        expect(articleBySlug(match[1]!)).toBeDefined();
      }
    }
  });
});
