import { expect, test } from "bun:test";
import { buildChart } from "./ephemeris";
import { buildDossier } from "./generate";
import { dossierFor } from "./synthesis";
import { psychopathyFactorTakeaway } from "./psychopathy-reflection";
import { PSYCHOPATHY_TIERS } from "./tests/psychopathy-traits";
import { buildDossierPdf } from "./pdf";
import { formatBirthLocation, formatDossierLabel } from "./dossier-typography";
import { testBySlug } from "./tests";
import { scoreTest } from "./tests/types";

const person = {
  name: "Example",
  dob: "1990-01-01",
  birthTime: "12:00",
  birthPlace: "aurora, colorado",
};

test("PDF placements retain degree, house and retrograde text within the page margins", async () => {
  const chart = buildChart({
    date: person.dob,
    time: person.birthTime,
    latitude: 39.7,
    longitude: -104.8,
    placeLabel: person.birthPlace,
    timeZone: "America/Denver",
  });
  // Exercise the reported problem with an odd final row and a long right-hand cell.
  chart.placements = [
    {
      label: "Mercury",
      sign: "Scorpio",
      degree: "19° 19'",
      house: 5,
      retrograde: true,
      longitude: 229,
    },
    {
      label: "Saturn",
      sign: "Sagittarius",
      degree: "29° 59'",
      house: 12,
      retrograde: true,
      longitude: 269,
    },
    {
      label: "North Node",
      sign: "Aries",
      degree: "11° 19'",
      house: 10,
      retrograde: true,
      longitude: 11,
    },
  ];
  const doc = await buildDossierPdf({ person, chart });
  const textOperations = Array.from(
    doc.output().matchAll(/([\d.]+) ([\d.]+) Td\n\((.*)\) Tj/g),
    (match) => ({
      x: Number(match[1]),
      y: Number(match[2]),
      text: match[3]!.replace(/\\([()\\])/g, "$1"),
    }),
  );

  expect(textOperations.some((entry) => entry.text.includes("Aurora, Colorado"))).toBe(true);

  doc.setFont("times", "normal");
  doc.setFontSize(10);
  const width = doc.internal.pageSize.getWidth();
  const height = doc.internal.pageSize.getHeight();
  for (const placement of chart.placements) {
    const expected = `${placement.label} in ${placement.sign} ${placement.degree} (H${placement.house}) (retrograde)`;
    const operation = textOperations.find((entry) => entry.text === expected);
    expect(operation).toBeDefined();
    expect(operation!.x).toBeGreaterThanOrEqual(56);
    expect(operation!.x + doc.getTextWidth(expected)).toBeLessThanOrEqual(width - 56);
    expect(operation!.y).toBeGreaterThanOrEqual(56);
    expect(operation!.y).toBeLessThanOrEqual(height - 56);
  }
  expect(textOperations.find((entry) => entry.text.startsWith("Saturn in"))!.x).toBeGreaterThan(
    width / 2,
  );
});

test("selected assessment lenses use concise report notices without altering standalone disclaimers", () => {
  const slugs = [
    "resilience",
    "intolerance-of-uncertainty",
    "perfectionism",
    "social-anxiety-traits",
    "self-compassion",
    "alexithymia",
    "psychological-flexibility",
    "maladaptive-schemas",
    "defense-mechanisms",
  ];
  const defs = slugs.map((slug) => testBySlug(slug)!);
  const assessmentResults = Object.fromEntries(
    defs.map((def) => [
      def.slug,
      scoreTest(
        def,
        Object.fromEntries(
          def.items.map((item) => [item.id, Math.round((def.scale.min + def.scale.max) / 2)]),
        ),
      ),
    ]),
  );
  const dossier = buildDossier({ ...person, assessmentResults });
  for (const def of defs) {
    const lens = dossier.sections.find(
      (section) => section.title === `${def.name} — Assessment Lens`,
    );
    expect(lens).toBeDefined();
    if (def.slug === "defense-mechanisms") {
      expect(lens?.body).toContain(def.disclaimer!);
    } else {
      expect(lens?.body).toContain("Unvalidated educational self-report; descriptive bands only");
      expect(lens?.body).not.toContain(def.disclaimer!);
      expect(lens?.body).toContain("• ");
    }
  }
});

test("birthplace and inventory labels are formatted for display only", () => {
  expect(formatBirthLocation("aurora, colorado")).toBe("Aurora, Colorado");
  expect(formatBirthLocation("são paulo, BR")).toBe("São Paulo, BR");
  expect(formatBirthLocation("McAllen, TX")).toBe("McAllen, TX");
  expect(formatDossierLabel("pleasure_pain", " / ")).toBe("Pleasure / Pain");
  expect(formatDossierLabel("active_passive", " / ")).toBe("Active / Passive");
  expect(formatDossierLabel("self_other", " / ")).toBe("Self / Other");
  expect(formatDossierLabel("trauma_stress")).toBe("Trauma Stress");
  expect(formatDossierLabel("impulsive_coping")).toBe("Impulsive Coping");
});

test("PDF keeps assessment lens heading and introduction with the first bullet near a page break", async () => {
  const title = "Self-Compassion — Assessment Lens";
  const opening = "Introductory assessment reflection. ".repeat(7).trim();
  const firstItem = "First bullet marker: reflective observations, not a clinical finding.";
  // Vary preceding content so the lens opening approaches multiple page boundaries.
  for (const count of [15, 16, 17, 18, 19, 20]) {
    const dossier = {
      headline: "",
      synthesis: Array.from({ length: count }, (_, index) => `Preceding line ${index}.`).join("\n"),
      dominantTraits: [],
      sections: [{ title, body: `${opening}\n• ${firstItem}\n• Additional reflection.` }],
    };
    const doc = await buildDossierPdf({ person, dossier });
    const streams = doc.output().split("endstream");
    const page = streams.find((stream) => stream.includes("Self-Compassion"));
    expect(page).toBeDefined();
    expect(page).toContain("Introductory assessment reflection.");
    expect(page).toContain(firstItem);
  }
});

test("executive summary uses thematic prose rather than copying detailed cross-assessment findings", () => {
  const report = dossierFor({
    ...person,
    assessmentResults: {
      "dissociative-absorption-experiences": {
        absorption: 80,
        drift: 0,
        blunting: 100,
        observer: 0,
      },
      "codependency-fawn-response": { caretaking: 0, appeasement: 100, approval: 0, boundaries: 0 },
      alexithymia: { identifying: 20, describing: 20 },
      "self-compassion": { overidentification: 80, judgment: 80 },
      "maladaptive-schemas": { inhibition: 100, isolation: 80 },
      "social-anxiety-traits": { avoidance: 80 },
    },
  });
  const detailed = report.sections.find((s) => s.title === "Integrated Psychological Patterns")!;
  expect(detailed.bullets!.length).toBeGreaterThan(0);
  expect(report.executiveSummary).toContain("between insight and regulation");
  expect(report.executiveSummary).not.toContain("Dissociative & Absorption Experiences Inventory:");
  expect(report.executiveSummary).not.toContain("Codependency & Fawn Response Inventory:");
  for (const bullet of detailed.bullets!) expect(report.executiveSummary).not.toContain(bullet);
});

test("Schema Modes is integrated for sparse and rich profiles, but invalid snapshots are ignored", () => {
  const scores = {
    vulnerable_child: 80,
    angry_impulsive_child: 100,
    punitive_demanding_critic: 100,
    detached_protector: 80,
    overcompensator: 60,
    healthy_adult: 20,
  };
  const related = {
    "maladaptive-schemas": { abandonment: 100, standards: 80 },
    "defense-mechanisms": { isolation_affect: 100 },
    "emotional-identity-flux": { affective: 100, identity: 0, splitting: 0, abandonment: 100 },
  };
  const integrated = (assessmentResults: Record<string, Record<string, number>>) =>
    dossierFor({ ...person, assessmentResults }).sections.find(
      (s) => s.title === "The Integrated Read",
    )!.body;
  for (const rich of [
    {},
    { alexithymia: { identifying: 20 }, "self-compassion": { overall: 50 } },
  ]) {
    const body = integrated({ "schema-modes": scores, ...related, ...rich });
    for (const text of [
      "Schema Modes adds a state-level perspective",
      "Maladaptive Schemas",
      "Defense Mechanisms",
      "Emotional & Identity Flux",
      "Healthy Adult",
    ]) {
      expect(body).toContain(text);
    }
    expect(body).not.toContain("invalid");
  }
  expect(integrated({ "schema-modes": { healthy_adult: 100 } })).not.toContain("Schema Modes adds");
  expect(
    integrated({ "schema-modes": Object.fromEntries(Object.keys(scores).map((key) => [key, 0])) }),
  ).toContain("relatively little reported activation");
});

test("three upgraded lenses open with interpretation, include behavioral score bullets, and retain footer notices", () => {
  const defs = ["psychopathy-traits", "relational-apperception", "symbolic-metaphor"].map((slug) =>
    testBySlug(slug)!,
  );
  const assessmentResults = Object.fromEntries(
    defs.map((def) => [
      def.slug,
      scoreTest(def, Object.fromEntries(def.items.map((item) => [item.id, def.scale.min]))),
    ]),
  );
  const report = dossierFor({ ...person, assessmentResults });
  const adapted = buildDossier({ ...person, assessmentResults });
  for (const def of defs) {
    const lens = report.sections.find((s) => s.title === def.name + " — Assessment Lens")!;
    expect(lens.body).not.toMatch(
      /^Source:|^Core Pattern:|^Dominant Narrative Pattern:|^Archetypal Signature:/,
    );
    expect(lens.body).not.toContain(def.disclaimer!);
    expect(lens.footer).toContain(def.disclaimer!);
    expect(adapted.sections.find((s) => s.title === lens.title)?.footer).toBe(lens.footer);
    expect(lens.bullets![0]).toMatch(/\)\. .+/);
    expect(lens.bullets![1]).toMatch(/\)\. .+/);
  }
  expect(
    new Set(PSYCHOPATHY_TIERS.map((tier) => psychopathyFactorTakeaway("primary", tier))).size,
  ).toBe(5);
  expect(
    new Set(PSYCHOPATHY_TIERS.map((tier) => psychopathyFactorTakeaway("secondary", tier))).size,
  ).toBe(5);
});

test("About This Dossier is a complete compact block at every tested page boundary", async () => {
  for (let count = 12; count <= 60; count++) {
    const dossier = {
      headline: "",
      synthesis: Array.from({ length: count }, (_, index) => `Preceding line ${index}.`).join("\n"),
      dominantTraits: [],
      sections: [],
    };
    const doc = await buildDossierPdf({ person, dossier });
    const pages = doc.output().split("endstream");
    const page = pages.find((stream) => stream.includes("About This Dossier"))!;
    expect(page).toContain("Assessment scores are not diagnoses.");
    expect(page).toContain("This report does not replace individualized assessment");
    // These layouts formerly left only the notice on a new page.
    if (count === 12) expect(doc.getNumberOfPages()).toBe(1);
    if (count === 46) expect(doc.getNumberOfPages()).toBe(2);
  }
});

test("PDF keeps a compact lens intact and the final two bullets plus notice together in a long lens", async () => {
  const compact = {
    title: "Schema Modes — Assessment Lens",
    body:
      "Opening reflection.\n\n" +
      Array.from(
        { length: 6 },
        (_, i) => `• Compact marker ${i}. ${"A reflective behavioral description. ".repeat(4)}`,
      ).join("\n\n"),
    footer: "Compact non-diagnostic notice.",
  };
  const long = {
    title: "Extended — Assessment Lens",
    body:
      "Opening reflection.\n\n" +
      Array.from(
        { length: 18 },
        (_, i) =>
          `• Extended marker ${i}. ${"Long behavior description. ".repeat(14)} End marker ${i}.`,
      ).join("\n\n"),
    footer: "Extended non-diagnostic notice.",
  };
  for (const count of [10, 15, 20, 25, 30, 35]) {
    const dossier = {
      headline: "",
      synthesis: Array.from({ length: count }, (_, i) => `Preceding line ${i}.`).join("\n"),
      dominantTraits: [],
      sections: [compact, long],
    };
    const doc = await buildDossierPdf({ person, dossier });
    const pages = doc.output().split("endstream");
    const compactPage = pages.find((stream) => stream.includes("Compact non-diagnostic notice."))!;
    expect(compactPage).toContain("Schema Modes");
    expect(compactPage).toContain("Compact marker 0.");
    expect(compactPage).toContain("Compact marker 5.");
    for (let i = 0; i < 18; i++) {
      expect(pages.find((stream) => stream.includes(`Extended marker ${i}.`))).toContain(
        `End marker ${i}.`,
      );
    }
    const finalPage = pages.find((stream) => stream.includes("Extended non-diagnostic notice."))!;
    expect(finalPage).toContain("Extended marker 16.");
    expect(finalPage).toContain("Extended marker 17.");
  }
});
