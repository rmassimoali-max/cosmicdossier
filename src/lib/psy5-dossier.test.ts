import { expect, test } from "bun:test";
import { renderToStaticMarkup } from "react-dom/server";
import { createElement } from "react";
import { Psy5DossierProfile } from "../components/cosmic/psy5/DossierProfile";
import {
  PSY5_DOMAIN_LABELS,
  PSY5_TITLE,
  summarizePsy5Result,
  psy5ValidityNote,
} from "./assessments/comprehensive-psy5/dossier-summary";
import { orderedItems, pairs } from "./assessments/comprehensive-psy5/itemsData.server";
import { scoreAssessment } from "./assessments/comprehensive-psy5/scoringEngine";
import { buildDossier } from "./generate";
import { buildDossierPdf } from "./pdf";
import { buildProfile } from "./profile";
import { emptyPerson, serializePersistentSession } from "./session";
import { psy5Reflection } from "./psy5-reflection";

function fixture() {
  // Synthetic answers passed through the production scorer, including reversed
  // keys. Override only the response-quality status to exercise both branches.
  const responses = Object.fromEntries(
    orderedItems.map((item) => {
      if ("validity" in item) return [item.id, 1];
      const value = [
        "Anhedonia",
        "Social Withdrawal",
        "Emotional Detachment",
        "Anxiousness",
        "Affective Lability",
        "Relationship Insecurity",
        "Romantic Disinterest",
        "Anger",
        "Depressiveness",
        "Mistrust",
        "Health Anxiety",
        "Submissiveness",
        "Self Harm",
      ].includes(item.scale)
        ? item.scale === "Anhedonia"
          ? 5
          : 4
        : 2;
      return [item.id, item.key === "-" ? 6 - value : value];
    }),
  );
  const result = scoreAssessment(orderedItems, pairs, responses, 1000000, 1600000);
  return {
    ...result,
    validity: {
      ...result.validity,
      status: "Valid / Consistent",
      metrics: result.validity.metrics.map((metric) => ({ ...metric, flagged: false })),
    },
  };
}

const person = { ...emptyPerson(), name: "Synthetic profile" };

test("map all five actual scored domains and four highest elevated facets, without item data", () => {
  const result = fixture();
  const summary = summarizePsy5Result(result);
  expect(summary.domains.map(({ domain, percentage }) => ({ domain, percentage }))).toEqual(
    result.domains.map(({ domain, percentage }) => ({ domain, percentage })),
  );
  expect(summary.facets).toHaveLength(4);
  expect(summary.facets[0]?.name).toBe("Anhedonia");
  expect(summary.facets[0]?.percentage).toBe(100);
  expect(summary.facets.map((facet) => facet.percentage)).toEqual(
    [...summary.facets.map((facet) => facet.percentage)].sort((a, b) => b - a),
  );
  expect(psy5ValidityNote(summary)).toContain("VRIN");
  expect(JSON.stringify(summary)).not.toContain("rawSum");
  expect(JSON.stringify(summary)).not.toContain("discrepancies");
  const markup = renderToStaticMarkup(createElement(Psy5DossierProfile, { summary }));
  expect(markup.match(/role="meter"/g)).toHaveLength(5);
  expect(markup).toContain("Anhedonia");
  for (const label of Object.values(PSY5_DOMAIN_LABELS)) expect(markup).toContain(label);
});

test("standalone PSY-5 counts as one inventory and absent results leave no PSY-5 narrative", () => {
  const summary = summarizePsy5Result(fixture());
  expect(buildProfile({ ...person, psy5: summary }).psychometricDomainCount).toBe(1);
  expect(JSON.stringify(buildDossier(person))).not.toContain("PSY-5");
  const report = buildDossier({ ...person, psy5: summary });
  expect(report.synthesis).toContain("Detachment / Introversion");
  expect(report.sections.find((s) => s.title === "The Integrated Read")?.body).toContain(
    "Anhedonia",
  );
  expect(report.sections.some((s) => s.title.includes("Construct Overlap & Facet Precision"))).toBe(
    false,
  );
});

test("cross-read aligns both comparators and preserves distinct summary and final copy", () => {
  const fullPerson = {
    ...person,
    psy5: summarizePsy5Result(fixture()),
    bigFive: {
      Extraversion: 12,
      Neuroticism: 90,
      Agreeableness: 50,
      Conscientiousness: 50,
      Openness: 70,
    },
    assessmentResults: {
      "dimensional-personality-style": {
        negativeAffectivity: 80,
        detachment: 80,
        antagonism: 20,
        disinhibition: 20,
        psychoticism: 20,
      },
    },
  };
  const report = buildDossier(fullPerson);
  const bridge =
    report.sections.find((s) => s.title.includes("Construct Overlap & Facet Precision"))?.body ??
    "";
  expect(bridge).toContain("low Big Five Extraversion");
  expect(bridge).toContain("high Big Five Neuroticism");
  expect(bridge).toContain("Dimensional Personality Style");
  expect(bridge).toContain("Anhedonia");
  const reflection = psy5Reflection(buildProfile(fullPerson))!;
  expect(report.synthesis).toContain(reflection.synthesis);
  const integrated = report.sections.find((s) => s.title === "The Integrated Read")?.body ?? "";
  expect(integrated).toContain(reflection.integrated);
  expect(integrated).not.toContain(reflection.synthesis);
});

test("flagged results retain score display, suppress interpretations, and are never serialized", () => {
  const result = fixture();
  result.validity.status = "Flagged for Review";
  result.validity.metrics[0]!.flagged = true;
  const summary = summarizePsy5Result(result);
  const profile = { ...person, psy5: summary, bigFive: { Extraversion: 0 } };
  const report = buildDossier(profile);
  expect(psy5ValidityNote(summary)).toContain("Infrequency");
  expect(report.synthesis).toContain("response-quality flags");
  expect(report.sections.some((s) => s.title.includes("Construct Overlap & Facet Precision"))).toBe(
    false,
  );
  const markup = renderToStaticMarkup(createElement(Psy5DossierProfile, { summary }));
  expect(markup).toContain("Anhedonia");
  expect(markup).not.toContain("Responses emphasize");
  const persisted = serializePersistentSession({ p1: profile, dossier: { p1: report } });
  expect(persisted).not.toContain("psy5");
  expect(persisted).not.toContain("PSY-5");
});

test("nothing is called elevated when all facet and domain scores are low", () => {
  const result = fixture();
  result.scales = result.scales.map((score) => ({ ...score, percentage: 10, displayTier: "Low" }));
  result.domains = result.domains.map((score) => ({
    ...score,
    percentage: 10,
    displayTier: "Low",
  }));
  const summary = summarizePsy5Result(result);
  expect(summary.facets).toEqual([]);
  expect(buildDossier({ ...person, psy5: summary }).synthesis).toContain(
    "no Elevated or High domain scores",
  );
});

test("PDF keeps the entire PSY-5 block together after Evolutionary distress and omits it if absent", async () => {
  const fullPerson = {
    ...person,
    psy5: summarizePsy5Result(fixture()),
    evolutionary: {
      personality: { aloof: 70 },
      polarities: { pleasure_pain: 0, active_passive: 0, self_other: 0 },
      distress: { anxiety: 66, depression: 62, trauma_stress: 60, impulsive_coping: 40 },
      flagged: false,
    },
  };
  const doc = await buildDossierPdf({ person: fullPerson, dossier: buildDossier(fullPerson) });
  const output = doc.output();
  for (const label of [
    "Motivational Polarities",
    "Pleasure / Pain",
    "Active / Passive",
    "Self / Other",
    "Anxiety:",
    "Depression:",
    "Trauma Stress:",
    "Impulsive Coping:",
  ]) {
    expect(output).toContain(label);
  }
  const streams = output.split("endstream");
  const blockIndex = streams.findIndex((stream) => stream.includes("PSY-5 Dimensional Profile"));
  expect(blockIndex).toBeGreaterThanOrEqual(
    streams.findIndex((stream) => stream.includes("Recent Distress at Assessment Completion")),
  );
  const block = streams[blockIndex]!;
  expect(block).toContain("Top Facet Highlights");
  expect(block).toContain("VRIN");
  for (const label of Object.values(PSY5_DOMAIN_LABELS)) expect(block).toContain(label);
  for (const facet of fullPerson.psy5.facets) expect(block).toContain(facet.name);
  expect((await buildDossierPdf({ person, dossier: buildDossier(person) })).output()).not.toContain(
    PSY5_TITLE,
  );
});

test("the report reads only completed scores for a verified paid account", async () => {
  const { loadDossierResult } = await import("./assessments/comprehensive-psy5/storage.server");
  const account = "00000000-0000-4000-8000-000000000001";
  const session = "cs_test_psy5fixture";
  const env = {
    SUPABASE_URL: "https://fixture.supabase.co",
    SUPABASE_PUBLISHABLE_KEY: "fixture",
    SUPABASE_SERVICE_ROLE_KEY: "fixture",
    STRIPE_SECRET_KEY: "sk_test_fixture",
    VERCEL_ENV: "development",
    PSY5_ASSESSMENT_ENABLED: "true",
    PSY5_SOURCE_VERIFIED: "true",
    PSY5_INTEGRATION_VERIFIED: "true",
    COMPLETE_DOSSIER_ENABLED: "false",
  };
  const previous = Object.fromEntries(Object.keys(env).map((key) => [key, process.env[key]]));
  const originalFetch = globalThis.fetch;
  let paid = true;
  let completed = true;
  let owner = account;
  let attemptReads = 0;
  const result = fixture();
  try {
    Object.assign(process.env, env);
    globalThis.fetch = (async (input: RequestInfo | URL) => {
      const url = new URL(String(input));
      if (url.origin === "https://api.stripe.com") {
        return Response.json({
          livemode: false,
          client_reference_id: account,
          metadata: { user_id: account, product: "comprehensive-psy5-inventory" },
          mode: "payment",
          status: "complete",
          currency: "usd",
          amount_subtotal: 400,
          amount_total: 0,
          total_details: { amount_discount: 400 },
          payment_status: "no_payment_required",
          payment_intent: null,
        });
      }
      expect(url.origin).toBe(env.SUPABASE_URL);
      expect(url.searchParams.get("user_id")).toBe("eq." + account);
      if (url.pathname.endsWith("/psy5_purchases"))
        return Response.json(paid ? [{ session_id: session, user_id: account }] : []);
      if (url.pathname.endsWith("/psy5_pending_checkouts")) return Response.json([]);
      if (url.pathname.endsWith("/psy5_attempts")) {
        attemptReads++;
        expect(url.searchParams.get("session_id")).toBe("eq." + session);
        expect(url.searchParams.get("select")).toBe("user_id,result,submitted_at");
        expect(url.searchParams.get("submitted_at")).toBe("not.is.null");
        expect(url.searchParams.get("result")).toBe("not.is.null");
        expect(url.searchParams.get("order")).toBe("submitted_at.desc,id.desc");
        expect(url.searchParams.get("limit")).toBe("1");
        return Response.json(
          completed ? [{ user_id: owner, submitted_at: "2026-01-01T12:00:00Z", result }] : [],
        );
      }
      throw new Error("Unexpected fixture request.");
    }) as typeof fetch;
    expect(await loadDossierResult(account)).toEqual(result);
    completed = false;
    expect(await loadDossierResult(account)).toBeNull();
    completed = true;
    owner = "00000000-0000-4000-8000-000000000009";
    await expect(loadDossierResult(account)).rejects.toThrow("ownership mismatch");
    paid = false;
    expect(await loadDossierResult(account)).toBeNull();
    expect(attemptReads).toBe(3);
  } finally {
    globalThis.fetch = originalFetch;
    for (const [key, value] of Object.entries(previous)) {
      if (value === undefined) delete process.env[key];
      else process.env[key] = value;
    }
  }
});
