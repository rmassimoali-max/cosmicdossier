import { describe, expect, test } from "bun:test";
import type { Profile } from "./profile";
import { psychopathyReflection } from "./psychopathy-reflection";

const primary = {
  coolness: 83,
  instrumentality: 75,
  impulsivity: 25,
  reactivity: 25,
};

const secondary = {
  coolness: 25,
  instrumentality: 25,
  impulsivity: 83,
  reactivity: 75,
};

function profile(
  scores?: Record<string, number>,
  overrides: Record<string, unknown> = {},
): Profile {
  return {
    bands: {},
    assessmentResults: scores ? { "psychopathy-traits": scores } : {},
    ...overrides,
  } as Profile;
}

describe("psychopathy reflection", () => {
  test("ignores missing assessment results", () => {
    expect(psychopathyReflection(profile())).toBeUndefined();
  });

  test("ignores malformed historical scores", () => {
    expect(psychopathyReflection(profile({ coolness: 999 }))).toBeUndefined();
  });

  test("distinguishes primary and secondary expression", () => {
    const a = psychopathyReflection(profile(primary));
    const b = psychopathyReflection(profile(secondary));

    expect(a?.profile.signature).toBe("primary-led");
    expect(b?.profile.signature).toBe("secondary-led");
    expect(a?.emotional).not.toBe(b?.emotional);
    expect(a?.stress).not.toBe(b?.stress);
  });

  test("recognizes dual expression", () => {
    const result = psychopathyReflection(
      profile({
        coolness: 83,
        instrumentality: 75,
        impulsivity: 83,
        reactivity: 75,
      }),
    );

    expect(result?.profile.signature).toBe("dual-expression");
    expect(result?.emotional).toContain("reactive intensity");
  });

  test("does not manufacture elevated traits", () => {
    const result = psychopathyReflection(
      profile({
        coolness: 25,
        instrumentality: 25,
        impulsivity: 25,
        reactivity: 25,
      }),
    );

    expect(result?.profile.signature).toBe("low-baseline");
    expect(result?.convergence).toBeUndefined();
    expect(result?.tension).toBeUndefined();
    expect(result?.regulation).toBeUndefined();
    expect(result?.stress).toBeUndefined();
  });

  test("recognizes secondary expression alongside distress", () => {
    const result = psychopathyReflection(
      profile(secondary, {
        bands: { Neuroticism: "high" },
        assessmentResults: {
          "psychopathy-traits": secondary,
          "dark-triad": { psychopathy: 83 },
        },
      }),
    );

    expect(result?.convergence).toContain("impulsive-reactive");
    expect(result?.integrated).toBe(result?.convergence);
  });

  test("does not infer distress from Dark Triad alone", () => {
    const result = psychopathyReflection(
      profile(secondary, {
        assessmentResults: {
          "psychopathy-traits": secondary,
          "dark-triad": { psychopathy: 83 },
        },
      }),
    );

    expect(result?.convergence).toBeUndefined();
  });

  test("recognizes primary expression alongside agreeableness", () => {
    const result = psychopathyReflection(
      profile(primary, {
        bands: { Agreeableness: "high" },
      }),
    );

    expect(result?.tension).toBeDefined();
    expect(result?.integrated).toBe(result?.tension);
  });

  test("connects secondary expression with low conscientiousness", () => {
    const result = psychopathyReflection(
      profile(secondary, {
        bands: { Conscientiousness: "low" },
      }),
    );

    expect(result?.regulation).toContain("structured decisions");
    expect(result?.integrated).toBe(result?.regulation);
  });

  test("does not apply secondary regulation rules to primary expression", () => {
    const result = psychopathyReflection(
      profile(primary, {
        bands: { Conscientiousness: "low" },
      }),
    );

    expect(result?.regulation).toBeUndefined();
  });
});
