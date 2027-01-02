// Registry of the Cosmic Dossier test library.
import { CODEPENDENCY_INVENTORY, DISSOCIATION_INVENTORY } from "./experiential-inventories";
import type { TestDef } from "./types";
import { PERCEPTUAL_INKBLOT_TEST } from "./perceptual-inkblot";
import { RELATIONAL_APPERCEPTION_TEST } from "./relational-apperception";
import { SYMBOLIC_METAPHOR_TEST } from "./symbolic-metaphor";
import { BIG_FIVE_TEST } from "./big-five";
import { ATTACHMENT_TEST } from "./attachment-style";
import { MACHIAVELLIAN_STRATEGY_TEST } from "./machiavellian-strategy";
import { DARK_TRIAD_TEST } from "./dark-triad";
import { PSYCHOPATHY_TRAITS_TEST } from "./psychopathy-traits";
import { NARCISSISTIC_DYNAMICS_TEST } from "./narcissistic-dynamics";
import { EMOTIONAL_IDENTITY_FLUX_TEST } from "./emotional-identity-flux";
import { HSP_TEST } from "./highly-sensitive-person";
import { COGNITIVE_FUNCTIONS_TEST } from "./cognitive-functions";
import { MBTI_TEST } from "./mbti";
import { ENNEAGRAM_TEST } from "./enneagram";
import { EI_TEST } from "./emotional-intelligence";
import { REJECTION_SENSITIVITY_TEST } from "./rejection-sensitivity";
import { LOVE_STYLES_TEST } from "./love-styles";
import { UNCERTAINTY_TEST } from "./intolerance-of-uncertainty";
import { LOCUS_OF_CONTROL_AGENCY_TEST } from "./locus-of-control-agency";
import { RESILIENCE_TEST } from "./resilience";
import { ADHD_TEST } from "./adhd-traits";
import { AQ_TEST } from "./autism-quotient";
import { HEXACO_TEST } from "./hexaco";
import { DIMENSIONAL_PERSONALITY_STYLE_TEST } from "./dimensional-personality-style";

import { PERFECTIONISM_TEST } from "./perfectionism";

import { SOCIAL_ANXIETY_TEST } from "./social-anxiety-traits";
import { SELF_COMPASSION_TEST } from "./self-compassion";
import { ALEXITHYMIA_TEST } from "./alexithymia";
import { PSYCHOLOGICAL_FLEXIBILITY_TEST } from "./psychological-flexibility";
import { DEFENSE_MECHANISMS_TEST } from "./defense-mechanisms";
import { SCHEMA_MODES_TEST } from "./schema-modes";
import { MALADAPTIVE_SCHEMAS_TEST } from "./maladaptive-schemas";

export const TEST_CATEGORIES = [
  "Personality",
  "Relationships & Attachment",
  "Dark Traits",
  "Sensitivity & Emotional Style",
  "Schemas & Defense Patterns",
  "Neurodiversity",
  "Projective, State & Perceptual Assessments",
] as const;

export const TESTS: TestDef[] = [
  BIG_FIVE_TEST,
  MBTI_TEST,
  COGNITIVE_FUNCTIONS_TEST,
  ENNEAGRAM_TEST,
  HEXACO_TEST,
  DIMENSIONAL_PERSONALITY_STYLE_TEST,
  ATTACHMENT_TEST,
  LOVE_STYLES_TEST,
  REJECTION_SENSITIVITY_TEST,
  CODEPENDENCY_INVENTORY.test,
  DARK_TRIAD_TEST,
  NARCISSISTIC_DYNAMICS_TEST,
  PSYCHOPATHY_TRAITS_TEST,
  MACHIAVELLIAN_STRATEGY_TEST,
  HSP_TEST,
  EI_TEST,
  RESILIENCE_TEST,
  UNCERTAINTY_TEST,
  LOCUS_OF_CONTROL_AGENCY_TEST,
  PERFECTIONISM_TEST,
  SOCIAL_ANXIETY_TEST,
  SELF_COMPASSION_TEST,
  ALEXITHYMIA_TEST,
  PSYCHOLOGICAL_FLEXIBILITY_TEST,
  DEFENSE_MECHANISMS_TEST,
  EMOTIONAL_IDENTITY_FLUX_TEST,
  MALADAPTIVE_SCHEMAS_TEST,
  SCHEMA_MODES_TEST,
  ADHD_TEST,
  AQ_TEST,
  PERCEPTUAL_INKBLOT_TEST,
  RELATIONAL_APPERCEPTION_TEST,
  SYMBOLIC_METAPHOR_TEST,
  DISSOCIATION_INVENTORY.test,
];

export function testBySlug(slug: string): TestDef | undefined {
  return TESTS.find((t) => t.slug === slug);
}

export function testsInCategory(category: string): TestDef[] {
  return TESTS.filter((t) => t.category === category);
}
