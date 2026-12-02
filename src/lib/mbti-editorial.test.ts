// @ts-expect-error Bun provides this module at test runtime.
import { describe, expect, test } from "bun:test";
import { MBTI_STACKS, RELATED_MBTI_ARTICLES, type EditorialType } from "./mbti-editorial";
import { MBTI_EDITORIAL } from "./mbti-editorial-library";
import { MBTI_LIBRARY, mbtiDimensionText } from "./interpret/mbti";

const expected = {
  INTJ: ["The Architect", "Ni Te Fi Se"],
  INTP: ["The Analyst", "Ti Ne Si Fe"],
  ENTJ: ["The Commander", "Te Ni Se Fi"],
  ENTP: ["The Challenger of Premises", "Ne Ti Fe Si"],
  INFJ: ["The Advocate", "Ni Fe Ti Se"],
  INFP: ["The Idealist", "Fi Ne Si Te"],
  ENFJ: ["The Protagonist", "Fe Ni Se Ti"],
  ENFP: ["The Catalyst", "Ne Fi Te Si"],
  ISTJ: ["The Steward", "Si Te Fi Ne"],
  ISFJ: ["The Guardian", "Si Fe Ti Ne"],
  ESTJ: ["The Organizer", "Te Si Ne Fi"],
  ESFJ: ["The Host", "Fe Si Ne Ti"],
  ISTP: ["The Troubleshooter", "Ti Se Ni Fe"],
  ISFP: ["The Composer", "Fi Se Ni Te"],
  ESTP: ["The Operator", "Se Ti Fe Ni"],
  ESFP: ["The Performer", "Se Fi Te Ni"],
} as const;

describe("MBTI editorial profiles", () => {
  test("all sixteen types and four related articles are present", () => {
    expect(Object.keys(MBTI_EDITORIAL).sort()).toEqual(Object.keys(expected).sort());
    expect(Object.keys(MBTI_LIBRARY).sort()).toEqual(Object.keys(expected).sort());
    expect(new Set(RELATED_MBTI_ARTICLES.map((article) => article.slug)).size).toBe(4);
  });

  for (const type of Object.keys(expected) as EditorialType[]) {
    test(type + " preserves identity, stack, content length and related types", () => {
      const profile = MBTI_LIBRARY[type];
      if (!profile) throw new Error("Missing MBTI profile: " + type);
      const editorial = MBTI_EDITORIAL[type];
      expect(profile.type).toBe(type);
      expect(profile.nickname).toBe(expected[type][0]);
      expect(MBTI_STACKS[type].join(" ")).toBe(expected[type][1]);
      expect(editorial.functions).toHaveLength(4);
      expect(editorial.faqs).toHaveLength(4);
      expect(new Set(editorial.faqs.map((faq) => faq.question)).size).toBe(4);
      expect(editorial.related).toHaveLength(4);
      expect(new Set(editorial.related.map((related) => related.type)).size).toBe(4);
      for (const related of editorial.related) {
        expect(related.type).not.toBe(type);
        expect(MBTI_LIBRARY[related.type]).toBeDefined();
        expect(related.description.trim().length).toBeGreaterThan(0);
      }
      const sections = [
        editorial.communication,
        editorial.decisions,
        editorial.stress,
        editorial.relationships,
        editorial.work,
        editorial.individualVariation,
      ];
      for (const section of sections) {
        expect(section.length).toBeGreaterThanOrEqual(1);
        expect(section.length).toBeLessThanOrEqual(2);
      }
      const words = [
        profile.core,
        ...profile.strengths,
        ...profile.blindSpots,
        ...mbtiDimensionText(type),
        ...editorial.functions,
        ...sections.flat(),
        ...editorial.faqs.flatMap(({ question, answer }) => [question, answer]),
        ...editorial.related.map(({ description }) => description),
      ]
        .join(" ")
        .trim()
        .split(/\s+/).length;
      expect(words).toBeGreaterThanOrEqual(900);
      expect(words).toBeLessThanOrEqual(1200);
    });
  }
});
