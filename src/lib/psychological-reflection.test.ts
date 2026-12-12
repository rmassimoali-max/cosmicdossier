import { describe, expect, test } from "bun:test";
import { buildProfile, headlineFor } from "./profile";
import { psychologicalReflection } from "./psychological-reflection";
import { integratedRead } from "./integrated-read";

const person = {
  name: "Example",
  dob: "",
  birthTime: "",
  birthPlace: "",
};

const richResults = {
  alexithymia: {
    overall: 7,
    identifying: 16,
    describing: 0,
    external: 6,
  },
  "self-compassion": {
    overall: 21,
    mindfulness: 19,
    judgment: 69,
    isolation: 81,
    overidentification: 100,
  },
  "social-anxiety-traits": {
    overall: 93,
    avoidance: 96,
    evaluation: 92,
  },
  "psychological-flexibility": {
    overall: 59,
    values: 96,
    action: 63,
    acceptance: 46,
  },
  "maladaptive-schemas": {
    isolation: 100,
    inhibition: 100,
    negativity: 95,
  },
  resilience: {
    resilience: 20,
  },
};

describe("psychological reflection", () => {
  test("counts standalone psychological assessment domains", () => {
    const p = buildProfile({
      ...person,
      assessmentResults: richResults,
    });

    expect(p.psychometricDomainCount).toBe(6);
    expect(headlineFor(p)).toBe("Your Psychological Profile");
  });

  test("populates all major psychological sections", () => {
    const p = buildProfile({
      ...person,
      assessmentResults: richResults,
    });

    const r = psychologicalReflection(p);

    expect(r.emotional.length).toBeGreaterThan(0);
    expect(r.motivation.length).toBeGreaterThan(0);
    expect(r.stress.length).toBeGreaterThan(0);
    expect(r.strengths.length).toBeGreaterThan(0);
    expect(r.blind.length).toBeGreaterThan(0);
    expect(r.career.length).toBeGreaterThan(0);
    expect(r.growth.length).toBeGreaterThan(0);
    expect(r.connections.length).toBeGreaterThanOrEqual(4);
  });

  test("distinguishes emotional awareness from inhibition", () => {
    const p = buildProfile({
      ...person,
      assessmentResults: richResults,
    });

    const r = psychologicalReflection(p);

    expect(r.connections.join(" ")).toContain(
      "Ease in describing emotions coexists with emotional inhibition",
    );
    expect(r.connections.join(" ")).toContain(
      "Emotional awareness and emotional regulation diverge",
    );
  });

  test("produces an expanded narrative without core typologies", () => {
    const p = buildProfile({
      ...person,
      assessmentResults: richResults,
    });

    const body = integratedRead(p);

    expect(body.split("\n\n")).toHaveLength(3);
    expect(body).toContain("emotional regulation");
    expect(body.toLowerCase()).toContain("personal values");
    expect(body).not.toContain("INFJ");
    expect(body).not.toContain("Outward Strategist");
  });

  test("does not invent findings for missing assessments", () => {
    const r = psychologicalReflection(buildProfile(person));

    for (const observations of Object.values(r)) {
      expect(observations).toHaveLength(0);
    }
  });

  test("responds differently to contrasting scores", () => {
    const p = buildProfile({
      ...person,
      assessmentResults: {
        alexithymia: {
          identifying: 90,
          describing: 85,
        },
        resilience: {
          resilience: 90,
        },
        "self-compassion": {
          mindfulness: 90,
          overidentification: 10,
          judgment: 10,
        },
      },
    });

    const r = psychologicalReflection(p);

    expect(r.emotional.join(" ")).toContain("Identifying what you are feeling presents");
    expect(r.strengths.join(" ")).toContain("capacity to recover");
    expect(r.connections).toHaveLength(0);
    expect(r.blind).toHaveLength(0);
  });

  test("single assessment does not manufacture connections", () => {
    const p = buildProfile({
      ...person,
      assessmentResults: {
        alexithymia: richResults.alexithymia,
      },
    });

    expect(p.psychometricDomainCount).toBe(1);
    expect(psychologicalReflection(p).connections).toHaveLength(0);
  });
});

describe("dimensional personality integration", () => {
  const dimensional = {
    negativeAffectivity: 53,
    detachment: 93,
    antagonism: 7,
    disinhibition: 20,
    psychoticism: 47,
  };

  test("preserves dimensional findings in a standalone profile", () => {
    const p = buildProfile({
      ...person,
      assessmentResults: {
        "dimensional-personality-style": dimensional,
      },
    });

    const body = integratedRead(p);
    expect(body.split("\n\n")).toHaveLength(3);
    expect(body).toContain("Detachment");
  });

  test("preserves dimensional findings in an assessment-rich profile", () => {
    const p = buildProfile({
      ...person,
      assessmentResults: {
        ...richResults,
        "dimensional-personality-style": dimensional,
      },
    });

    const body = integratedRead(p);
    expect(body.split("\n\n")).toHaveLength(3);
    expect(body).toContain("Detachment");
  });

  test("distinguishes emotional intensity from behavioral restraint", () => {
    const p = buildProfile({
      ...person,
      assessmentResults: {
        "dimensional-personality-style": dimensional,
      },
    });

    const r = psychologicalReflection(p);
    expect(r.connections.join(" ")).toContain(
      "Elevated emotional reactivity coexists with low disinhibition",
    );
  });
});
