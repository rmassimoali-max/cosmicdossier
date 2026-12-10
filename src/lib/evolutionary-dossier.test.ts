/// <reference types="bun" />
import { describe, expect, test } from "bun:test";
import { buildProfile } from "./profile";
import { integratedRead } from "./integrated-read";
import { clearEvolutionarySummary, emptyPerson, type EvolutionarySummary } from "./session";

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
