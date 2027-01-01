import { z } from "zod";
import { emptyPerson, type PersonInput, type SessionState } from "./session";
import { saveAssessmentSchema, deriveAssessmentPatch } from "./saved-assessments-validation";
import { testBySlug } from "./tests";

const scoreMap = z.record(z.string().max(80), z.number().finite().min(0).max(100));
const estimates = z
  .array(z.object({ label: z.string().max(200), percent: z.number().finite() }))
  .max(100);
const optionalText = z.string().max(300).optional();
// Whitelist profile inputs only. No generated report, chart, raw answers,
// purchased summary, ownership or entitlement is accepted here.
const personSchema = z.object({
  name: z.string().max(300),
  dob: z.string().max(32),
  birthTime: z.string().max(32),
  birthPlace: z.string().max(300),
  gender: optionalText,
  relationshipStatus: optionalText,
  mbti: optionalText,
  mbtiEstimates: estimates.optional(),
  enneagramType: optionalText,
  enneagramWing: optionalText,
  enneagramInstinct: optionalText,
  enneagramEstimates: estimates.optional(),
  attachment: optionalText,
  attachmentEstimates: estimates.optional(),
  bigFive: scoreMap.optional(),
  hexaco: scoreMap.optional(),
  hsp: z.number().finite().min(0).max(100).optional(),
  assessmentResults: z.record(z.string().max(80), scoreMap).optional(),
  assessmentSources: z.record(z.string().max(80), z.string().max(300)).optional(),
});
export const dossierStateSchema = z.object({
  p1: personSchema,
  p2: personSchema.nullable().optional(),
  hasGeneratedDossier: z.boolean().optional(),
});
export type DossierState = z.infer<typeof dossierStateSchema>;

export function dossierSnapshot(session: SessionState): DossierState {
  return dossierStateSchema.parse({
    p1: session.p1,
    p2: session.p2 ?? null,
    hasGeneratedDossier: session.hasGeneratedDossier ?? false,
  });
}

export type SavedDossierResult = {
  assessment_slug: string;
  result_version: number;
  scores: Record<string, number>;
  display_label: string | null;
  source_label: string | null;
};

function hasSelectedResult(person: PersonInput, slug: string) {
  if (person.assessmentResults?.[slug]) return true;
  switch (slug) {
    case "mbti":
      return Boolean(person.mbti);
    case "enneagram":
      return Boolean(person.enneagramType);
    case "attachment-style":
      return Boolean(person.attachment);
    case "big-five":
      return Boolean(person.bigFive);
    case "hexaco":
      return Boolean(person.hexaco);
    case "highly-sensitive-person":
      return typeof person.hsp === "number";
    default:
      return false;
  }
}

/** Results arrive newest first. Keep explicit selections and fill missing domains only. */
export function hydrateSavedResults(
  snapshot: DossierState | null,
  rows: SavedDossierResult[],
): DossierState {
  let p1: PersonInput = snapshot?.p1 ?? emptyPerson();
  for (const item of rows) {
    if (item.result_version !== 1 || hasSelectedResult(p1, item.assessment_slug)) continue;
    const validated = saveAssessmentSchema.safeParse({
      assessmentSlug: item.assessment_slug,
      scores: item.scores,
    });
    if (!validated.success) continue;
    const patch = deriveAssessmentPatch(validated.data);
    const source =
      item.assessment_slug === "dark-triad"
        ? item.display_label === "Dark Triad (SD3 · 27 items)"
          ? "Short Dark Triad (SD3) · 27 items"
          : "Legacy Dark Triad · inventory not confirmed"
        : (item.source_label ?? testBySlug(item.assessment_slug)?.name ?? item.assessment_slug);
    p1 = {
      ...p1,
      ...patch,
      assessmentResults: { ...p1.assessmentResults, ...patch.assessmentResults },
      assessmentSources: { ...p1.assessmentSources, [item.assessment_slug]: source },
    };
  }
  return dossierSnapshot({ ...snapshot, p1 });
}
