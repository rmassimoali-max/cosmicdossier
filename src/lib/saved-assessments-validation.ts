import { SYMBOLIC_ITEMS, validateSymbolicScores } from "./tests/symbolic-metaphor";
import { narcissisticDynamicsFromScores } from "./tests/narcissistic-dynamics";
import { psychopathyTraitsFromScores } from "./tests/psychopathy-traits";
import {
  MACHIAVELLIAN_STRATEGY_SLUG,
  machiavellianStrategyFromScores,
} from "./tests/machiavellian-strategy";
import { SCHEMA_MODES_SLUG, schemaModesFromScores } from "./tests/schema-modes";
import { emotionalIdentityFluxFromScores } from "./tests/emotional-identity-flux";
import { validAgencyScores } from "./tests/locus-of-control-agency";
import { experientialInventory } from "./tests/experiential-inventories";
import { z } from "zod";
import { testBySlug } from "./tests";
import { RELATIONAL_ITEMS, validateRelationalScores } from "./tests/relational-apperception";
import { dimensionalPersonalityProfile } from "./tests/dimensional-personality-style";
import {
  inkblotAnswersToResponses,
  PERCEPTUAL_INKBLOT_TEST,
  perceptualCoverage,
} from "./tests/perceptual-inkblot";

const numericScores = z.record(z.string().min(1).max(80), z.number().finite().min(0).max(100));

export const saveAssessmentSchema = z
  .object({
    assessmentSlug: z.string().min(1).max(80),
    displayLabel: z.string().trim().max(100).optional(),
    scores: numericScores,
    completionId: z.string().uuid().optional(),
    completedAt: z.string().datetime().optional(),
    sourceLabel: z.string().trim().max(160).optional(),
    expectedAccountId: z.string().uuid().optional(),
  })
  .strict()
  .superRefine((data, ctx) => {
    const test = testBySlug(data.assessmentSlug);
    if (!test?.dossierPatch) {
      ctx.addIssue({
        code: "custom",
        path: ["assessmentSlug"],
        message: "Unknown or unsupported assessment.",
      });
      return;
    }
    const inventory = experientialInventory(data.assessmentSlug);
    if (inventory) {
      try {
        inventory.validate(data.scores);
      } catch {
        ctx.addIssue({
          code: "custom",
          path: ["scores"],
          message: "Invalid experiential inventory scores.",
        });
      }
    }
    if (
      (data.completionId || data.expectedAccountId || data.completedAt || data.sourceLabel) &&
      (!data.completionId || !data.expectedAccountId)
    ) {
      ctx.addIssue({
        code: "custom",
        path: ["completionId"],
        message: "Unsupported completion ID.",
      });
    }
    if (data.assessmentSlug === SCHEMA_MODES_SLUG) {
      try {
        schemaModesFromScores(data.scores);
      } catch {
        ctx.addIssue({ code: "custom", path: ["scores"], message: "Invalid schema mode scores." });
      }
    }
    if (data.assessmentSlug === MACHIAVELLIAN_STRATEGY_SLUG) {
      try {
        machiavellianStrategyFromScores(data.scores);
      } catch {
        ctx.addIssue({
          code: "custom",
          path: ["scores"],
          message: "Invalid Machiavellian strategy scores.",
        });
      }
    }
    const actualKeys = Object.keys(data.scores);
    // Some scoring engines (MBTI and Enneagram) produce dynamic result keys
    // rather than the display dimensions used by the other tests.
    const expectedKeys = test.dimensions.map((dimension) => dimension.key).sort();
    if (
      [
        "intolerance-of-uncertainty",
        "social-anxiety-traits",
        "self-compassion",
        "alexithymia",
        "psychological-flexibility",
      ].includes(data.assessmentSlug)
    )
      expectedKeys.push("overall");
    if (data.assessmentSlug === "locus-of-control-agency" && !validAgencyScores(data.scores)) {
      ctx.addIssue({
        code: "custom",
        path: ["scores"],
        message: "Invalid agency inventory scores.",
      });
    }
    if (data.assessmentSlug === "defense-mechanisms")
      expectedKeys.push("mature", "neurotic", "immature");
    if (data.assessmentSlug === "maladaptive-schemas")
      expectedKeys.push("disconnection", "autonomy", "limits", "other", "vigilance");
    if (data.assessmentSlug === "perceptual-inkblot") {
      expectedKeys.push(
        "archetype",
        "achromaticAtmosphere",
        "chromaticAtmosphere",
        "holisticUnobserved",
        "structuralUnobserved",
        "archetypeTie",
      );

      // Preserve compatibility with earlier summary-only results.
      const responseKeys = Array.from({ length: 10 }, (_, i) => [
        `ink-${i + 1}-location`,
        `ink-${i + 1}-determinant`,
      ]).flat();

      const hasResponses = responseKeys.some((key) => key in data.scores);

      if (hasResponses) {
        expectedKeys.push(...responseKeys);

        try {
          const validResponses = responseKeys.every((key) => {
            const value = data.scores[key];
            return typeof value === "number" && Number.isInteger(value) && value >= 1 && value <= 4;
          });

          if (!validResponses) {
            throw new Error("Invalid plate responses.");
          }

          inkblotAnswersToResponses(data.scores);

          const recomputed = PERCEPTUAL_INKBLOT_TEST.scoreAnswers?.(data.scores);

          const holisticCoverage = perceptualCoverage(data.scores, "holistic");

          const matchesScore = (key: string) => {
            if (!recomputed) return false;
            if (recomputed[key] === data.scores[key]) return true;

            // Earlier scoring versions marked only zero coverage as unobserved.
            return (
              key === "holisticUnobserved" &&
              holisticCoverage !== undefined &&
              holisticCoverage >= 1 &&
              holisticCoverage < 3 &&
              data.scores[key] === 0 &&
              recomputed[key] === 1
            );
          };

          if (!recomputed || !expectedKeys.every(matchesScore)) {
            throw new Error("Inconsistent perceptual scores.");
          }
        } catch {
          ctx.addIssue({
            code: "custom",
            path: ["scores"],
            message: "Invalid or inconsistent inkblot responses.",
          });
        }
      }

      const archetype = data.scores["archetype"];
      const validArchetype =
        typeof archetype === "number" &&
        Number.isInteger(archetype) &&
        archetype >= 0 &&
        archetype <= 3;

      const validFlags = ["holisticUnobserved", "structuralUnobserved", "archetypeTie"].every(
        (key) => data.scores[key] === 0 || data.scores[key] === 1,
      );

      const validAtmosphere = ["achromaticAtmosphere", "chromaticAtmosphere"].every((key) => {
        const value = data.scores[key];
        return typeof value === "number" && value % 20 === 0;
      });

      if (!validArchetype || !validFlags || !validAtmosphere) {
        ctx.addIssue({
          code: "custom",
          path: ["scores"],
          message: "Invalid perceptual inventory result.",
        });
      }
    }

    if (data.assessmentSlug === "emotional-identity-flux") {
      try {
        emotionalIdentityFluxFromScores(data.scores);
      } catch {
        ctx.addIssue({
          code: "custom",
          path: ["scores"],
          message: "Invalid emotional and identity flux scores.",
        });
      }
    }

    if (data.assessmentSlug === "psychopathy-traits") {
      try {
        psychopathyTraitsFromScores(data.scores);
      } catch {
        ctx.addIssue({
          code: "custom",
          path: ["scores"],
          message: "Invalid primary and secondary psychopathy trait scores.",
        });
      }
    }

    if (data.assessmentSlug === "narcissistic-dynamics") {
      try {
        narcissisticDynamicsFromScores(data.scores);
      } catch {
        ctx.addIssue({
          code: "custom",
          path: ["scores"],
          message: "Invalid narcissistic dynamics scores.",
        });
      }
    }

    if (data.assessmentSlug === "dimensional-personality-style") {
      try {
        dimensionalPersonalityProfile(data.scores);
      } catch {
        ctx.addIssue({
          code: "custom",
          path: ["scores"],
          message: "Invalid dimensional personality trait scores.",
        });
      }
    }

    if (data.assessmentSlug === "symbolic-metaphor") {
      expectedKeys.push(...SYMBOLIC_ITEMS.map((item) => item.id));

      try {
        validateSymbolicScores(data.scores);
      } catch {
        ctx.addIssue({
          code: "custom",
          path: ["scores"],
          message: "Invalid or inconsistent symbolic metaphor responses.",
        });
      }
    }

    if (data.assessmentSlug === "relational-apperception") {
      expectedKeys.push("agency", ...RELATIONAL_ITEMS.map((item) => item.id));

      try {
        validateRelationalScores(data.scores);
      } catch {
        ctx.addIssue({
          code: "custom",
          path: ["scores"],
          message: "Invalid or inconsistent relational responses.",
        });
      }
    }

    expectedKeys.sort();
    const matchesDimensions =
      expectedKeys.length > 0 &&
      actualKeys.length === expectedKeys.length &&
      actualKeys
        .slice()
        .sort()
        .every((key, index) => key === expectedKeys[index]);
    const matchesMbti =
      data.assessmentSlug === "mbti" &&
      (actualKeys.length === 3 || actualKeys.length === 16) &&
      actualKeys.every((key) => /^[EI][SN][TF][JP]$/.test(key));
    const matchesEnneagram =
      data.assessmentSlug === "enneagram" &&
      actualKeys.length >= 3 &&
      actualKeys.length <= 16 &&
      actualKeys.includes("core") &&
      actualKeys.includes("wing") &&
      Number.isInteger(data.scores["core"]) &&
      (data.scores["core"] ?? 0) >= 1 &&
      (data.scores["core"] ?? 0) <= 9 &&
      Number.isInteger(data.scores["wing"]) &&
      (data.scores["wing"] ?? 0) >= 1 &&
      (data.scores["wing"] ?? 0) <= 9;
    if (!matchesDimensions && !matchesMbti && !matchesEnneagram) {
      ctx.addIssue({
        code: "custom",
        path: ["scores"],
        message: "Scores do not match this assessment's scoring format.",
      });
    }
    if (JSON.stringify(data).length > 8192) {
      ctx.addIssue({ code: "custom", message: "Assessment payload too large." });
    }
  });

export type SaveAssessmentInput = z.infer<typeof saveAssessmentSchema>;

// Never accept dossier patches or account ownership from the browser.
// Recompute the patch from validated scores on the server.
export function deriveAssessmentPatch(data: SaveAssessmentInput) {
  const test = testBySlug(data.assessmentSlug);
  if (!test?.dossierPatch) throw new Error("Unsupported assessment.");
  return test.dossierPatch(data.scores);
}
