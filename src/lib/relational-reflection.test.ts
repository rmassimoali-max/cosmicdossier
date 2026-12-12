import { describe, expect, test } from "bun:test";
import { buildProfile } from "./profile";
import { integratedRead } from "./integrated-read";
import { relationalReflection } from "./relational-reflection";
import { RELATIONAL_ITEMS, scoreRelationalApperception } from "./tests/relational-apperception";

const person = {
  name: "Example",
  dob: "",
  birthTime: "",
  birthPlace: "",
};

const answers = Object.fromEntries(
  RELATIONAL_ITEMS.map((item) => [
    item.id,
    item.choices.findIndex((choice) => choice.value === "autonomous") + 1,
  ]),
);

const scores = scoreRelationalApperception(answers);

describe("relational narrative integration", () => {
  test("standalone relational results contribute to the integrated read", () => {
    const profile = buildProfile({
      ...person,
      assessmentResults: {
        "relational-apperception": scores,
      },
    });

    expect(relationalReflection(profile)).toContain("autonomous / self-protective");

    expect(integratedRead(profile)).toContain("Your relational narratives");
  });

  test("assessment-rich profiles retain relational findings", () => {
    const profile = buildProfile({
      ...person,
      assessmentResults: {
        "relational-apperception": scores,
        alexithymia: { overall: 50, identifying: 50 },
        "self-compassion": { overall: 50 },
        resilience: { resilience: 50 },
      },
    });

    expect(integratedRead(profile)).toContain("Your relational narratives");
  });

  test("missing assessments do not manufacture relational findings", () => {
    const profile = buildProfile(person);

    expect(relationalReflection(profile)).toBe("");
  });

  test("inconsistent scores are rejected", () => {
    const profile = buildProfile({
      ...person,
      assessmentResults: {
        "relational-apperception": {
          ...scores,
          agency: 99,
        },
      },
    });

    expect(relationalReflection(profile)).toBe("");
  });
});
