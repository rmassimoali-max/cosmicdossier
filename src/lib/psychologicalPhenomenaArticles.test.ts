import { describe, expect, test } from "bun:test";
import { articleBySlug, dossierArticles } from "./articles";
import { searchIndex, topics, topicLibraryCount } from "./articleTopics";
import { PSYCHOLOGICAL_PHENOMENA_CATEGORY } from "./psychologicalPhenomenaArticles";

describe("Psychological Phenomena dossier registry", () => {
  test("retains numbering and surfaces Pareidolia in the article search and category", () => {
    expect(dossierArticles.slice(86, 89).map((article) => article.slug)).toEqual([
      "psychology-of-anthropomorphism-attachment-ai",
      "limerence-vs-love-psychology",
      "pareidolia-why-we-see-faces",
    ]);

    const article = articleBySlug("pareidolia-why-we-see-faces")!;
    expect(article.category).toBe(PSYCHOLOGICAL_PHENOMENA_CATEGORY);
    const entry = searchIndex.find((candidate) => candidate.article === article)!;
    expect(entry.index).toBe(88);
    expect(entry.topic).toBe("psychological-phenomena");
    expect(entry.text).toContain("face pareidolia");
    expect(entry.text).toContain("auditory pareidolia");

    const category = topics.find((topic) => topic.id === entry.topic)!;
    expect(category.href).toBe("/guides/psychological-phenomena");
    expect(topicLibraryCount(category)).toBe(
      1 + searchIndex.filter((candidate) => candidate.topic === entry.topic).length,
    );

    for (const match of article.content.join("\n").matchAll(/\]\(\/articles\/([^/)]+)\)/g)) {
      expect(articleBySlug(match[1]!)).toBeDefined();
    }
  });
});
