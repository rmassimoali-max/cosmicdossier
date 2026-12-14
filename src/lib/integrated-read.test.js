import { describe, expect, test } from "bun:test";
import { buildProfile } from "./profile";
import { integratedRead } from "./integrated-read";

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
