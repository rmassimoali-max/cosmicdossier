import { expect, test } from "bun:test";
import { buildChart } from "./ephemeris";
import { buildDossier } from "./generate";
import { buildDossierPdf } from "./pdf";
import { testBySlug } from "./tests";
import { scoreTest } from "./tests/types";

const person = {
  name: "Example",
  dob: "1990-01-01",
  birthTime: "12:00",
  birthPlace: "Example City",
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
