import type { Profile } from "./profile";
import { CODEPENDENCY_INVENTORY, DISSOCIATION_INVENTORY } from "./tests/experiential-inventories";
import { bandFor } from "./tests/types";

type SectionReads = { emotional: string; integrated: string };

// Use distinct, context-specific takeaways instead of copying the assessment
// narrative into every section. The lens still owns the full profile and prompts.
const dissociationReads: Record<string, SectionReads> = {
  absorption: {
    emotional:
      "Imaginative absorption may concentrate attention on an inner experience rather than the emotional demands of the immediate setting.",
    integrated:
      "Read imaginative immersion alongside your other assessments as depth of engagement, not necessarily disengagement from life around you.",
  },
  drift: {
    emotional:
      "Attentional drift invites reflection on whether feelings are harder to notice during familiar, automatic activities.",
    integrated:
      "Consider attentional drift independently of personality preferences: habitual action and conscious engagement can vary with task context.",
  },
  blunting: {
    emotional:
      "Stress-linked blunting makes the timing of emotional and bodily awareness worth exploring, including whether feelings become clearer once demands ease.",
    integrated:
      "Read emotional muting alongside your other emotional patterns to distinguish the accessibility of feelings from their expression or regulation.",
  },
  observer: {
    emotional:
      "Observer-like distance invites reflection on how emotionally immediate an experience feels, separately from the feelings the situation evokes.",
    integrated:
      "Keep subjective distance from immediate experience distinct from preferences for solitude or interpersonal distance in the rest of your dossier.",
  },
  low: {
    emotional:
      "Your absorption and detachment responses give little emphasis to shifts in attention or emotional accessibility.",
    integrated:
      "The Dissociative & Absorption inventory provides a low-endorsement context for interpreting the other patterns in your dossier.",
  },
  shared: {
    emotional:
      "Your shared attentional profile invites comparison of emotional accessibility during immersive, routine, and demanding situations.",
    integrated:
      "The Dissociative & Absorption inventory has no single leading dimension; keep attention, emotional awareness and subjective distance separate when reading it alongside other results.",
  },
};

const codependencyReads: Record<string, SectionReads> = {
  caretaking: {
    emotional:
      "Caretaking responses invite reflection on the emotional pressure to resolve another person's discomfort before attending to your own.",
    integrated:
      "Read over-responsibility alongside your broader relational preferences to distinguish chosen support from a felt obligation to manage other people's difficulties.",
  },
  appeasement: {
    emotional:
      "Self-silencing under tension invites reflection on whether emotions remain privately accessible even when they are difficult to express.",
    integrated:
      "Consider how conflict appeasement interacts with other relationship patterns, distinguishing accommodation from freely expressed agreement.",
  },
  approval: {
    emotional:
      "Approval-contingent worth highlights how another person's response may influence your emotional appraisal of yourself.",
    integrated:
      "Read approval sensitivity alongside your values and relationship preferences to distinguish personal commitments from external affirmation.",
  },
  boundaries: {
    emotional:
      "Boundary permeability invites reflection on how easily your own feelings and priorities remain distinguishable from another person's distress.",
    integrated:
      "Consider relational boundaries alongside your other interpersonal results: caring about another person's experience is distinct from assuming responsibility for it.",
  },
  low: {
    emotional:
      "Your codependency and fawn responses give little emphasis to emotional pressure from caretaking or approval.",
    integrated:
      "The Codependency & Fawn Response inventory offers low-endorsement context for the relational patterns described elsewhere in your dossier.",
  },
  shared: {
    emotional:
      "Your shared relational profile invites attention to the distinct emotional pressures associated with helping, accommodating, seeking approval and maintaining boundaries.",
    integrated:
      "The Codependency & Fawn Response inventory has no single leading dimension; compare its relational themes separately rather than treating them as one interpersonal style.",
  },
};

function readInventory(
  p: Profile,
  inventory: typeof DISSOCIATION_INVENTORY,
  reads: Record<string, SectionReads>,
) {
  const scores = p.assessmentResults?.[inventory.test.slug];
  if (!scores) return;
  try {
    const profile = inventory.profile(scores);
    const highest = Math.max(...Object.values(scores));
    const leaders = inventory.test.dimensions.filter(
      (dimension) => scores[dimension.key] === highest,
    );
    const band = bandFor(leaders[0]!, highest).label;
    const summary =
      band === "Low"
        ? `All dimensions of the ${inventory.test.name} fall in the Low descriptive band.`
        : `${inventory.test.name}: ${leaders.map((dimension) => dimension.label).join("; ")} ${leaders.length === 1 ? "leads" : "share the highest relative endorsement"} (${band}).`;
    const read = reads[band === "Low" ? "low" : leaders.length > 1 ? "shared" : leaders[0]!.key]!;
    return { scores, profile, takeaways: { synthesis: summary, ...read } };
  } catch {
    return undefined;
  }
}

export function experientialReflection(p: Profile) {
  const dissociation = readInventory(p, DISSOCIATION_INVENTORY, dissociationReads);
  const codependency = readInventory(p, CODEPENDENCY_INVENTORY, codependencyReads);
  const elevated = (score: number | undefined) => typeof score === "number" && score >= 67;
  const connections: string[] = [];
  const results = p.assessmentResults ?? {};
  if (
    dissociation &&
    elevated(dissociation.scores["absorption"]) &&
    (p.bigFive?.["Openness"] ?? 0) >= 66
  ) {
    connections.push(
      "Imaginative absorption and higher reported Big Five Openness provide distinct perspectives on rich inner experience: depth of engagement versus broader curiosity and interest.",
    );
  }
  if (
    dissociation &&
    elevated(dissociation.scores["blunting"]) &&
    elevated(results["alexithymia"]?.["identifying"])
  ) {
    connections.push(
      "Stress-linked blunting and difficulty identifying feelings converge around access to emotional experience. Recognizing an emotion and experiencing its intensity remain different processes.",
    );
  }
  if (dissociation && elevated(dissociation.scores["observer"]) && p.attachment) {
    connections.push(
      "Read observer-like detachment separately from your attachment profile: distance from immediate experience is not the same as distance from emotional closeness.",
    );
  }
  if (codependency && elevated(codependency.scores["appeasement"]) && p.attachment) {
    connections.push(
      "Self-silencing under interpersonal tension adds a behavioral lens to your attachment profile. Expectations of closeness and the choice to suppress a preference describe distinct processes.",
    );
  }
  if (
    codependency &&
    elevated(codependency.scores["appeasement"]) &&
    elevated(results["rejection-sensitivity"]?.["overall"])
  ) {
    connections.push(
      "Rejection sensitivity and self-silencing converge around anticipated disapproval: one describes sensitivity to the reaction, while the other describes accommodation in response to tension.",
    );
  }
  if (
    codependency &&
    elevated(codependency.scores["approval"]) &&
    elevated(results["maladaptive-schemas"]?.["approval"])
  ) {
    connections.push(
      "Approval-contingent worth and approval-seeking schema responses highlight overlapping concerns with external evaluation, without establishing their origin.",
    );
  }
  if (
    dissociation &&
    codependency &&
    elevated(dissociation.scores["blunting"]) &&
    elevated(codependency.scores["appeasement"])
  ) {
    connections.push(
      "Stress-linked emotional muting and interpersonal self-silencing coexist in your responses. Distinguish difficulty accessing a feeling from withholding a feeling you can already identify.",
    );
  }
  return { dissociation, codependency, connections };
}
