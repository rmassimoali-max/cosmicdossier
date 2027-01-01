import { describe, expect, test } from "bun:test";
import { buildProfile } from "./profile";
import { integratedRead } from "./integrated-read";
import { testBySlug } from "./tests";
import { scoreTest } from "./tests/types";

const person = (overrides = {}) => ({
  name: "Example",
  dob: "",
  birthTime: "",
  birthPlace: "",
  ...overrides,
});

describe("integrated read", () => {
  test("sparse profiles do not invent assessment results", () => {
    const body = integratedRead(buildProfile(person({ mbti: "INFJ" })));
    expect(body.split("\n\n")).toHaveLength(3);
    expect(body).toContain("INFJ");
    expect(body).not.toContain("attachment");
    expect(body).not.toContain("Neuroticism");
    expect(body).not.toContain("Completed psychological assessment domains");
  });

  test("preserves competing traits and both uncertainty dimensions", () => {
    const body = integratedRead(
      buildProfile(
        person({
          mbti: "INFJ",
          enneagramType: "5",
          attachment: "Fearful Avoidant",
          bigFive: { Openness: 67, Conscientiousness: 8, Extraversion: 0, Neuroticism: 83 },
          hexaco: { X: 80, C: 50, O: 80, E: 80 },
          assessmentResults: {
            "intolerance-of-uncertainty": { predictability: 90, paralysis: 85, overall: 88 },
          },
        }),
      ),
    );
    expect(body.split("\n\n")).toHaveLength(3);
    expect(body).toContain("point in different directions");
    expect(body).toContain("Desire for Predictability");
    expect(body).toContain("Uncertainty Paralysis");
    expect(body).toContain("wanting structure and sustaining it");
    expect(body).toEndWith(
      "Read this synthesis as an interpretive map across self-report and symbolic frameworks rather than a fixed verdict or clinical diagnosis.",
    );
  });
});

describe("synthesis narrative regression", () => {
  test("dimensional findings retain meaning without raw index summaries", () => {
    const body = integratedRead(
      buildProfile(
        person({
          assessmentResults: {
            "dimensional-personality-style": {
              negativeAffectivity: 53,
              detachment: 93,
              antagonism: 7,
              disinhibition: 20,
              psychoticism: 47,
            },
            "narcissistic-dynamics": {
              grandiose: 22,
              vulnerable: 56,
              communal: 41,
            },
          },
        }),
      ),
    );

    expect(body).toContain("Detachment");
    expect(body.toLowerCase()).toContain("vulnerable");
    expect(body).not.toContain("Your overall Trait Elevation");
    expect(body).not.toContain("Your self-esteem regulation profile identifies");
    expect(body.split("\n\n")).toHaveLength(3);
  });
});

test("rich Integrated Reads separate supplemental lenses without omitting dynamic insights", () => {
  const slugs = [
    "self-compassion",
    "alexithymia",
    "maladaptive-schemas",
    "narcissistic-dynamics",
    "emotional-identity-flux",
    "codependency-fawn-response",
  ];
  const assessmentResults = Object.fromEntries(
    slugs.map((slug) => {
      const def = testBySlug(slug);
      return [
        slug,
        scoreTest(def, Object.fromEntries(def.items.map((item) => [item.id, def.scale.max]))),
      ];
    }),
  );

  const richPerson = person({ mbti: "INFJ", attachment: "Fearful-Avoidant", assessmentResults });
  const reflective = integratedRead(buildProfile(richPerson)).split("\n\n");
  expect(reflective).toHaveLength(4);
  expect(reflective[0]).toContain("reported cognitive preferences");
  expect(reflective[1]).toContain("Emotional understanding");
  expect(reflective[2]).toContain("multiple co-elevated pathways");
  expect(reflective[2]).toContain("Codependency & Fawn Response");
  expect(reflective[3]).toContain("personally meaningful direction");

  const evolutionary = integratedRead(
    buildProfile({
      ...richPerson,
      evolutionary: {
        personality: { aloof: 77, reticent: 72 },
        distress: { anxiety: 67 },
        polarities: { pleasure_pain: -21 },
        flagged: false,
      },
    }),
  ).split("\n\n");
  expect(evolutionary).toHaveLength(4);
  expect(evolutionary[0]).toContain("Detachment and apprehension");
  expect(evolutionary[1]).toContain("favors pain avoidance");
  expect(evolutionary[2]).toBe(reflective[2]);
  expect(evolutionary[3]).toContain("past two weeks at assessment completion");
  expect(evolutionary[3]).toEndWith(
    "Read this synthesis as an interpretive map across self-report and symbolic frameworks rather than a fixed verdict or clinical diagnosis.",
  );
});
