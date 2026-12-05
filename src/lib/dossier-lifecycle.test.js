import { describe, expect, test } from "bun:test";
import { canGenerateDossier, emptyPerson, getSession, resetSession, setSession } from "./session";
import { getAssessmentEntries } from "./assessment-discovery";

describe("dossier lifecycle", () => {
  test("requires a name and paired birth date and place", () => {
    expect(canGenerateDossier({ p1: emptyPerson() })).toBe(false);
    expect(canGenerateDossier({ p1: { ...emptyPerson(), name: "Example" } })).toBe(true);
    expect(
      canGenerateDossier({ p1: { ...emptyPerson(), name: "Example", dob: "2000-01-01" } }),
    ).toBe(false);
  });
  test("retains generated history after invalidation and resets it on reset", () => {
    resetSession();
    try {
      setSession({
        p1: { ...emptyPerson(), name: "Example" },
        dossier: { p1: { headline: "", synthesis: "", dominantTraits: [], sections: [] } },
      });
      setSession({ dossier: undefined });
      expect(getSession().hasGeneratedDossier).toBe(true);
      expect(getSession().dossier).toBeUndefined();
    } finally {
      resetSession();
    }
    expect(getSession().hasGeneratedDossier).toBeUndefined();
  });
  test("distinguishes manual, completed and absent core results", () => {
    const entries = getAssessmentEntries({
      ...emptyPerson(),
      mbti: "INFJ",
      attachment: "Secure",
      attachmentEstimates: [{ label: "Secure", percent: 80 }],
    });
    expect(entries.find((e) => e.slug === "mbti")).toMatchObject({
      manual: true,
      completed: false,
      detail: "INFJ",
    });
    expect(entries.find((e) => e.slug === "attachment")).toMatchObject({
      manual: false,
      completed: true,
      detail: "Secure",
    });
    expect(entries.find((e) => e.slug === "enneagram")).toMatchObject({
      manual: false,
      completed: false,
    });
  });
});
