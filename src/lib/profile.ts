// Builds a normalized Profile from stored person data + chart. Pure, deterministic.
import type { NatalChart } from "./astro";
import type { PersonInput } from "./session";
import { MBTI_LIBRARY, type MbtiProfile } from "./interpret/mbti";
import { ENNEAGRAM_LIBRARY, type EnneaProfile } from "./interpret/enneagram";
import {
  ATTACHMENT_LIBRARY,
  normalizeAttachment,
  type AttachmentProfile,
} from "./interpret/attachment";
import { BIG_FIVE, band, type Band, type BigFiveTrait } from "./interpret/bigfive";
import { TESTS } from "./tests";
import { isValidEnneagramWing } from "./enneagram-wing";

export type Profile = {
  person: PersonInput;
  name: string;
  chart?: NatalChart | undefined;
  mbti?: MbtiProfile | undefined;
  mbtiLetters: string[];
  bigFive?: Record<string, number> | undefined;
  bands: Partial<Record<BigFiveTrait, Band>>;
  ennea?: EnneaProfile | undefined;
  wing?: number | undefined;
  instinct?: string | undefined;
  attachment?: AttachmentProfile | undefined;
  hexaco?: Record<string, number> | undefined;
  hsp?: number | undefined;
  assessmentResults?: Record<string, Record<string, number>> | undefined;
  assessmentSources?: Record<string, string> | undefined;
  assessmentResultCount: number;
  assessmentDomainCount: number;
  psychometricDomainCount: number;
  symbolicDomainCount: number;
  has: {
    chart: boolean;
    mbti: boolean;
    bigFive: boolean;
    ennea: boolean;
    attachment: boolean;
    hexaco: boolean;
    hsp: boolean;
    assessmentResults: boolean;
  };
  completeness: number; // 0-100
};

export function buildProfile(person: PersonInput, chart?: NatalChart | undefined): Profile {
  const mbtiType = (person.mbti || "").toUpperCase();
  const mbti = MBTI_LIBRARY[mbtiType];
  const coreType = person.enneagramType ? Number(person.enneagramType) : undefined;
  const ennea = coreType ? ENNEAGRAM_LIBRARY[coreType] : undefined;
  const attStyle = normalizeAttachment(person.attachment);
  const attachment = attStyle ? ATTACHMENT_LIBRARY[attStyle] : undefined;

  const bands: Partial<Record<BigFiveTrait, Band>> = {};
  if (person.bigFive) {
    for (const t of BIG_FIVE) {
      const v = person.bigFive[t];
      if (typeof v === "number") bands[t] = band(v);
    }
  }

  const has = {
    chart: Boolean(chart),
    mbti: Boolean(mbti),
    bigFive: Boolean(person.bigFive),
    ennea: Boolean(ennea),
    attachment: Boolean(attachment),
    hexaco: Boolean(person.hexaco),
    hsp: typeof person.hsp === "number",
    assessmentResults: Boolean(person.assessmentResults),
  };
  const coreLibrarySlugs = new Set([
    "mbti",
    "enneagram",
    "attachment-style",
    "big-five",
    "hexaco",
    "highly-sensitive-person",
  ]);
  const baseCompleted = Object.entries(has).filter(
    ([key, value]) => key !== "assessmentResults" && value,
  ).length;
  const completedStandaloneTests = TESTS.filter(
    (test) => !coreLibrarySlugs.has(test.slug) && Boolean(person.assessmentResults?.[test.slug]),
  ).length;
  const standaloneTests = TESTS.filter((test) => !coreLibrarySlugs.has(test.slug));
  const totalDomains = 9 + standaloneTests.length;
  const psychometricDomainCount =
    (mbti ? 1 : 0) +
    (ennea ? 1 : 0) +
    (attachment ? 1 : 0) +
    (person.bigFive ? 1 : 0) +
    (person.hexaco ? 1 : 0) +
    (typeof person.hsp === "number" ? 1 : 0) +
    completedStandaloneTests +
    (person.evolutionary ? 1 : 0) +
    (person.psy5 ? 1 : 0);
  const symbolicDomainCount = chart ? 1 : 0;
  const assessmentDomainCount = psychometricDomainCount + symbolicDomainCount;
  const completeness =
    totalDomains > 0
      ? Math.round(
          ((baseCompleted +
            completedStandaloneTests +
            (person.evolutionary ? 1 : 0) +
            (person.psy5 ? 1 : 0)) /
            totalDomains) *
            100,
        )
      : 0;

  return {
    person,
    name: person.name?.trim() || "This profile",
    chart,
    mbti,
    mbtiLetters: mbti ? mbti.type.split("") : [],
    bigFive: person.bigFive,
    bands,
    ennea,
    wing: isValidEnneagramWing(person.enneagramType, person.enneagramWing)
      ? Number(person.enneagramWing)
      : undefined,
    instinct: person.enneagramInstinct,
    attachment,
    hexaco: person.hexaco,
    hsp: person.hsp,
    assessmentResults: person.assessmentResults,
    assessmentSources: person.assessmentSources,
    assessmentResultCount: Object.keys(person.assessmentResults ?? {}).length,
    assessmentDomainCount,
    psychometricDomainCount,
    symbolicDomainCount,
    has,
    completeness,
  };
}

export const isL = (p: Profile, letter: string) => p.mbtiLetters.includes(letter);
export const isBand = (p: Profile, trait: BigFiveTrait, b: Band | Band[]) => {
  const v = p.bands[trait];
  return v ? (Array.isArray(b) ? b.includes(v) : v === b) : false;
};
export const score = (p: Profile, trait: BigFiveTrait) => p.bigFive?.[trait];
export const att = (p: Profile) => p.attachment?.style;
export const enneaType = (p: Profile) => p.ennea?.type;

export function headlineFor(p: Profile): string {
  if (p.psychometricDomainCount === 0) return p.chart ? "Your Natal Chart" : "Your Dossier Preview";
  if (p.person.evolutionary && p.psychometricDomainCount === 1)
    return "Your Evolutionary Personality Reflection";
  if (!p.mbti && !p.ennea) return "Your Psychological Profile";

  const bits: string[] = [];
  if (isL(p, "N")) bits.push("Pattern-Reader");
  else if (isL(p, "S")) bits.push("Grounded");
  if (isBand(p, "Conscientiousness", "high")) bits.push("Disciplined");
  if (isBand(p, "Openness", "high") && !bits.includes("Pattern-Reader")) bits.push("Restless");
  const nouns: Record<number, string> = {
    1: "Perfecter",
    2: "Caretaker",
    3: "Performer",
    4: "Individualist",
    5: "Observer",
    6: "Sentinel",
    7: "Seeker",
    8: "Protector",
    9: "Harmoniser",
  };
  const noun = p.ennea ? nouns[p.ennea.type] : isL(p, "F") ? "Empath" : "Strategist";
  const prefix = p.mbti ? (isL(p, "I") ? "Interior" : "Outward") : "";
  const label = [prefix, ...bits.slice(0, 1), noun].filter(Boolean).join(" ");
  return `The ${label}`;
}

export function dominantTraits(p: Profile): string[] {
  const out: string[] = [];
  if (p.mbti) out.push(p.mbti.nickname.replace("The ", ""));
  if (p.ennea) out.push(p.ennea.name.replace("The ", ""));
  if (p.attachment) out.push(`${p.attachment.style} attachment`);
  if (p.bigFive) {
    const ranked = BIG_FIVE.map((t) => ({ t, v: p.bigFive?.[t] ?? 50 })).sort((a, b) => b.v - a.v);
    const top = ranked[0];
    const low = ranked[ranked.length - 1];
    if (top) out.push(`High ${top.t}`);
    if (low) out.push(`Low ${low.t}`);
  }
  if (p.chart) out.push(`${p.chart.sun} Sun`, `${p.chart.moon} Moon`, `${p.chart.rising} Rising`);
  return out.slice(0, 9);
}

export const assessmentScore = (p: Profile, slug: string, dimension: string) =>
  p.assessmentResults?.[slug]?.[dimension];
