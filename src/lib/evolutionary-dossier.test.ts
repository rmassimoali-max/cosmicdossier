/// <reference types="bun" />
import { describe, expect, test } from "bun:test";
import { dossierFor } from "./synthesis";
import { buildProfile } from "./profile";
import { integratedRead } from "./integrated-read";
import {
  clearEvolutionarySummary,
  serializePersistentSession,
  evolutionaryAccountState,
  emptyPerson,
  type EvolutionarySummary,
} from "./session";

const summary: EvolutionarySummary = {
  personality: { aloof: 77, reticent: 72 },
  distress: { anxiety: 67 },
  polarities: { pleasure_pain: -21, active_passive: 0, self_other: 0 },
  flagged: false,
};
describe("evolutionary dossier", () => {
  test("counts the independent domain and interprets relative scores", () => {
    const profile = buildProfile({ ...emptyPerson(), evolutionary: summary });
    expect(profile.psychometricDomainCount).toBe(1);
    const narrative = integratedRead(profile);
    expect(narrative).toContain("Detachment and apprehension");
    expect(narrative).toContain("pain avoidance");
    expect(narrative).toContain("hypothetical");
    expect(narrative).toContain("past two weeks");
  });
  test("flags suppress evolutionary conclusions", () => {
    const narrative = integratedRead(
      buildProfile({ ...emptyPerson(), evolutionary: { ...summary, flagged: true } }),
    );
    expect(narrative).toContain("warrant caution");
    expect(narrative).not.toContain("Detachment and apprehension");
    expect(narrative).not.toContain("pain avoidance");
  });
  test("removal invalidates generated text but preserves other inputs", () => {
    const p1 = { ...emptyPerson(), name: "Example", mbti: "INFJ", evolutionary: summary };
    const cleared = clearEvolutionarySummary({
      p1,
      dossier: {
        p1: { headline: "Example", synthesis: "Sensitive", dominantTraits: [], sections: [] },
      },
    });
    expect(cleared.p1.evolutionary).toBeUndefined();
    expect(cleared.dossier).toBeUndefined();
    expect(cleared.p1.mbti).toBe("INFJ");
    expect(cleared.hasGeneratedDossier).toBe(true);
  });
});

describe("expanded evolutionary synthesis", () => {
  test("standalone profile supplies executive and individual reflections", () => {
    const report = dossierFor({ ...emptyPerson(), evolutionary: summary });
    expect(report.executiveSummary).toContain("aloof, reticent");
    expect(report.executiveSummary).toContain("hypothetical");
    const body = (title: string) => report.sections.find((s) => s.title === title)?.body ?? "";
    expect(body("Emotional Processing")).toContain("evaluation");
    expect(body("Internal Motivation")).toContain("pain avoidance");
    expect(body("Stress Response")).toContain("anxiety");
    expect(body("Career & Work Style")).toContain("independent work");
    expect(body("Growth Areas")).toContain("anticipated evaluation");
    expect(report.sections.some((s) => s.title === "Possible Strengths")).toBe(true);
    expect(report.sections.some((s) => s.title === "Possible Blind Spots")).toBe(true);
    expect(report.sections.some((s) => s.title === "Insufficient cross-assessment data")).toBe(
      true,
    );
  });
  test("combined profile retains MBTI and evolutionary evidence", () => {
    const report = dossierFor({ ...emptyPerson(), mbti: "INFJ", evolutionary: summary });
    expect(report.executiveSummary).toContain("INFJ");
    expect(report.executiveSummary).toContain("aloof");
    expect(report.sections.some((s) => s.title.includes("MBTI"))).toBe(true);
  });
  test("flagged profile suppresses new interpretations", () => {
    const report = dossierFor({ ...emptyPerson(), evolutionary: { ...summary, flagged: true } });
    const serialized = JSON.stringify(report.sections);
    expect(report.executiveSummary).toContain("withheld");
    expect(report.executiveSummary).not.toContain("aloof");
    expect(serialized).not.toContain("pain avoidance");
    expect(serialized).not.toContain("independent work");
    expect(serialized).not.toContain("Relative recent distress indicators");
  });
  test("existing MBTI-only dossier is not assigned evolutionary evidence", () => {
    const report = dossierFor({ ...emptyPerson(), mbti: "INFJ" });
    expect(report.executiveSummary).toContain("INFJ");
    expect(report.executiveSummary).not.toContain("evolutionary");
  });
});

describe("evolutionary account reconciliation", () => {
  const owned = {
    ...emptyPerson(),
    mbti: "INFJ",
    evolutionary: { ...summary, accountId: "account-a" },
  };
  const state = {
    p1: owned,
    dossier: {
      p1: { headline: "Example", synthesis: "Sensitive", dominantTraits: [], sections: [] },
    },
  };
  test("matching account preserves summary and generated report", () => {
    expect(evolutionaryAccountState(state, "account-a")).toBe(state);
  });
  test("different or missing account clears sensitive summary and cached report", () => {
    for (const id of ["account-b", null]) {
      const cleared = evolutionaryAccountState(state, id);
      expect(cleared.p1.evolutionary).toBeUndefined();
      expect(cleared.dossier).toBeUndefined();
      expect(cleared.p1.mbti).toBe("INFJ");
    }
  });
  test("legacy unowned summary is cleared", () => {
    expect(
      evolutionaryAccountState({ p1: { ...emptyPerson(), evolutionary: summary } }, "account-a").p1
        .evolutionary,
    ).toBeUndefined();
  });
  test("partner mismatch also clears both summaries", () => {
    const cleared = evolutionaryAccountState(
      { ...state, p2: { ...owned, evolutionary: { ...summary, accountId: "account-b" } } },
      "account-a",
    );
    expect(cleared.p1.evolutionary).toBeUndefined();
    expect(cleared.p2?.evolutionary).toBeUndefined();
    expect(cleared.dossier).toBeUndefined();
  });
});

describe("persistent evolutionary privacy", () => {
  const sensitive = {
    headline: "Sensitive headline",
    synthesis: "Sensitive narrative",
    dominantTraits: ["Sensitive trait"],
    sections: [{ title: "Sensitive section", body: "Sensitive body" }],
  };
  test("serialization excludes both summaries and all derived reports without mutating active state", () => {
    const person = {
      ...emptyPerson(),
      mbti: "INFJ",
      evolutionary: { ...summary, accountId: "account-a" },
    };
    const active = {
      p1: person,
      p2: person,
      dossier: { p1: sensitive, p2: sensitive, synastry: sensitive },
    };
    const serialized = serializePersistentSession(active);
    expect(serialized).not.toContain("evolutionary");
    expect(serialized).not.toContain("account-a");
    expect(serialized).not.toContain("Sensitive");
    const restored = JSON.parse(serialized);
    expect(restored.p1.mbti).toBe("INFJ");
    expect(restored.p2.mbti).toBe("INFJ");
    expect(restored.hasGeneratedDossier).toBe(true);
    expect(active.p1.evolutionary).toBe(person.evolutionary);
    expect(active.dossier.p1).toBe(sensitive);
  });
  test("partner-only evolutionary data also excludes derived reports", () => {
    const serialized = serializePersistentSession({
      p1: emptyPerson(),
      p2: { ...emptyPerson(), evolutionary: summary },
      dossier: { synastry: sensitive },
    });
    expect(serialized).not.toContain("evolutionary");
    expect(serialized).not.toContain("Sensitive");
  });
  test("ordinary dossiers retain their existing persistence behavior", () => {
    const ordinary = {
      p1: { ...emptyPerson(), mbti: "INFJ" },
      dossier: { p1: { ...sensitive, synthesis: "Ordinary narrative" } },
    };
    expect(JSON.parse(serializePersistentSession(ordinary))).toEqual(ordinary);
  });
});

describe("Enneagram motivation grammar", () => {
  test("all nine types use a complete motivational sentence", () => {
    for (const type of ["1", "2", "3", "4", "5", "6", "7", "8", "9"]) {
      const report = dossierFor({
        ...emptyPerson(),
        name: "Example",
        enneagramType: type,
      });

      const body = report.sections.find((s) => s.title === "Internal Motivation")?.body ?? "";

      expect(body).toContain("At a core motivational level, your primary drive is to ");
      expect(body).not.toContain("your primary drive is To ");
      expect(body).toContain(". Underneath it sits the fear of ");
    }
  });
});
