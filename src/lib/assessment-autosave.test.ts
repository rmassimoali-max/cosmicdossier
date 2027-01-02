import { describe, expect, test } from "bun:test";
import {
  applyAssessmentAttempt,
  attemptIsSaved,
  attemptNeedsCloud,
  claimGuestAttempts,
  listAssessmentAttempts,
  registerAssessmentAttempt,
  updateAssessmentAttempt,
} from "./assessment-autosave";
import { TESTS } from "./tests";
import { scoreTest } from "./tests/types";
import { saveAssessmentSchema } from "./saved-assessments-validation";
import { dossierSnapshot } from "./dossier-state";
import { emptyPerson } from "./session";

const owner = "00000000-0000-4000-8000-000000000001";
const other = "00000000-0000-4000-8000-000000000002";

describe("one-and-done free assessment attempts", () => {
  test("all registered scoring outputs validate with attempt metadata and apply the original dossier patch", () => {
    for (const definition of TESTS) {
      for (const high of [false, true]) {
        const scores = scoreTest(
          definition,
          Object.fromEntries(
            definition.items.map((item) => [
              item.id,
              high ? (item.choices?.length ?? definition.scale.max) : definition.scale.min,
            ]),
          ),
        );
        const id = crypto.randomUUID();
        const input = saveAssessmentSchema.parse({
          assessmentSlug: definition.slug,
          scores,
          completionId: id,
          expectedAccountId: owner,
          completedAt: new Date().toISOString(),
          displayLabel: definition.name,
          sourceLabel: definition.name,
        });
        expect(input.completionId).toBe(id);
        const attempt = {
          id,
          scores,
          slug: definition.slug,
          accountId: owner,
          person: 1 as const,
          createdAt: new Date().toISOString(),
          displayLabel: definition.name,
          sourceLabel: definition.name,
          cloudSaved: false,
          dossierSaved: false,
        };
        const p1 = {
          ...emptyPerson(),
          name: "Fixture",
          assessmentResults: { unrelated: { score: 42 } },
        };
        const session = applyAssessmentAttempt({ p1 }, attempt);
        expect(session.p1).toMatchObject(definition.dossierPatch!(scores));
        expect(session.p1.assessmentResults?.["unrelated"]).toEqual({ score: 42 });
        expect(session.p1.name).toBe("Fixture");
        expect(dossierSnapshot(session).p1).toEqual(session.p1);
        expect(attemptNeedsCloud(attempt)).toBe(true);
      }
    }
  });

  test("same receipt is idempotent, identical retake is distinct, guest claims once, Person 2 stays separate", () => {
    const storage = new Map<string, string>();
    const originalStorage = Object.getOwnPropertyDescriptor(globalThis, "localStorage");
    const originalWindow = Object.getOwnPropertyDescriptor(globalThis, "window");
    Object.defineProperty(globalThis, "localStorage", {
      configurable: true,
      value: {
        get length() {
          return storage.size;
        },
        key: (i: number) => [...storage.keys()][i] ?? null,
        getItem: (key: string) => storage.get(key) ?? null,
        setItem: (key: string, value: string) => storage.set(key, value),
        removeItem: (key: string) => storage.delete(key),
      },
    });
    Object.defineProperty(globalThis, "window", { configurable: true, value: new EventTarget() });
    try {
      const definition = TESTS.find((entry) => entry.slug === "big-five")!;
      const scores = scoreTest(
        definition,
        Object.fromEntries(definition.items.map((item) => [item.id, 3])),
      );
      const first = registerAssessmentAttempt(definition.slug, scores, null, 1, definition.name);
      registerAssessmentAttempt(definition.slug, scores, null, 1, definition.name, first);
      const retake = registerAssessmentAttempt(definition.slug, scores, null, 1, definition.name);
      const secondPerson = registerAssessmentAttempt(
        definition.slug,
        scores,
        null,
        2,
        definition.name,
      );
      expect(first.id).not.toBe(retake.id);
      expect(listAssessmentAttempts()).toHaveLength(3);
      updateAssessmentAttempt(first.id, { dossierSaved: true });
      expect(attemptIsSaved(listAssessmentAttempts().find((entry) => entry.id === first.id)!)).toBe(
        true,
      );
      claimGuestAttempts(owner);
      claimGuestAttempts(other);
      const claimed = listAssessmentAttempts().find((entry) => entry.id === first.id)!;
      expect(claimed.accountId).toBe(owner);
      expect(claimed.dossierSaved).toBe(false);
      expect(attemptNeedsCloud(claimed)).toBe(true);
      expect(listAssessmentAttempts().find((entry) => entry.id === retake.id)?.accountId).toBe(
        owner,
      );
      expect(
        listAssessmentAttempts().find((entry) => entry.id === secondPerson.id)?.accountId,
      ).toBeNull();
      expect(() =>
        registerAssessmentAttempt(definition.slug, scores, other, 1, definition.name, first),
      ).toThrow();
      updateAssessmentAttempt(first.id, { cloudSaved: true });
      expect(attemptIsSaved(listAssessmentAttempts().find((entry) => entry.id === first.id)!)).toBe(
        false,
      );
      updateAssessmentAttempt(first.id, { dossierSaved: true });
      expect(attemptIsSaved(listAssessmentAttempts().find((entry) => entry.id === first.id)!)).toBe(
        true,
      );
      const p1 = emptyPerson();
      const p2 = { ...emptyPerson(), name: "Person 2" };
      const applied = applyAssessmentAttempt(
        { p1, p2 },
        listAssessmentAttempts().find((entry) => entry.id === secondPerson.id)!,
      );
      expect(applied.p1).toEqual(p1);
      expect(applied.p2).toMatchObject(definition.dossierPatch!(scores));
    } finally {
      if (originalStorage) Object.defineProperty(globalThis, "localStorage", originalStorage);
      else Reflect.deleteProperty(globalThis, "localStorage");
      if (originalWindow) Object.defineProperty(globalThis, "window", originalWindow);
      else Reflect.deleteProperty(globalThis, "window");
    }
  });
});
