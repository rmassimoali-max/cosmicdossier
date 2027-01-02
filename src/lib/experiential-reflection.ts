import type { Profile } from "./profile";
import { CODEPENDENCY_INVENTORY, DISSOCIATION_INVENTORY } from "./tests/experiential-inventories";
import { bandFor } from "./tests/types";

type SectionReads = { synthesis: string; emotional: string; integrated: string };

// Use distinct, context-specific takeaways instead of copying the assessment
// narrative into every section. The lens still owns the full profile and prompts.
const dissociationReads: Record<string, SectionReads> = {
  absorption: {
    synthesis:
      "Your reported attention is readily drawn into imaginative or immersive experiences, a useful distinction when considering how you engage with the world.",
    emotional:
      "Imaginative absorption may concentrate attention on an inner experience rather than the emotional demands of the immediate setting.",
    integrated:
      "Read imaginative immersion alongside your other assessments as depth of engagement, not necessarily disengagement from life around you.",
  },
  drift: {
    synthesis:
      "Your attentional responses suggest that conscious engagement can vary with the demands and familiarity of a situation.",
    emotional:
      "Attentional drift invites reflection on whether feelings are harder to notice during familiar, automatic activities.",
    integrated:
      "Consider attentional drift independently of personality preferences: habitual action and conscious engagement can vary with task context.",
  },
  blunting: {
    synthesis:
      "Under strain, the immediacy of emotional experience may change, making access to feelings as important as their intensity.",
    emotional:
      "Stress-linked blunting makes the timing of emotional and bodily awareness worth exploring, including whether feelings become clearer once demands ease.",
    integrated:
      "Read emotional muting alongside your other emotional patterns to distinguish the accessibility of feelings from their expression or regulation.",
  },
  observer: {
    synthesis:
      "Your responses suggest that feeling present in an experience and understanding it from a distance can be different aspects of self-awareness.",
    emotional:
      "Observer-like distance invites reflection on how emotionally immediate an experience feels, separately from the feelings the situation evokes.",
    integrated:
      "Keep subjective distance from immediate experience distinct from preferences for solitude or interpersonal distance in the rest of your dossier.",
  },
  low: {
    synthesis:
      "Shifts in attention or emotional presence are not prominent in your reported experiences.",
    emotional:
      "Your absorption and detachment responses give little emphasis to shifts in attention or emotional accessibility.",
    integrated:
      "The Dissociative & Absorption inventory provides a low-endorsement context for interpreting the other patterns in your dossier.",
  },
  shared: {
    synthesis:
      "Attention, immersion and emotional presence emerge as related but distinct aspects of your reported experience.",
    emotional:
      "Your shared attentional profile invites comparison of emotional accessibility during immersive, routine, and demanding situations.",
    integrated:
      "The Dissociative & Absorption inventory has no single leading dimension; keep attention, emotional awareness and subjective distance separate when reading it alongside other results.",
  },
};

const codependencyReads: Record<string, SectionReads> = {
  caretaking: {
    synthesis:
      "In relationships, attending to other people’s needs may sometimes take precedence over recognizing your own.",
    emotional:
      "Caretaking responses invite reflection on the emotional pressure to resolve another person's discomfort before attending to your own.",
    integrated:
      "Read over-responsibility alongside your broader relational preferences to distinguish chosen support from a felt obligation to manage other people's difficulties.",
  },
  appeasement: {
    synthesis:
      "Interpersonal harmony may sometimes come at the cost of openly expressing your own preferences.",
    emotional:
      "Self-silencing under tension invites reflection on whether emotions remain privately accessible even when they are difficult to express.",
    integrated:
      "Consider how conflict appeasement interacts with other relationship patterns, distinguishing accommodation from freely expressed agreement.",
  },
  approval: {
    synthesis:
      "External affirmation may play a meaningful role in how you evaluate yourself in relationships.",
    emotional:
      "Approval-contingent worth highlights how another person's response may influence your emotional appraisal of yourself.",
    integrated:
      "Read approval sensitivity alongside your values and relationship preferences to distinguish personal commitments from external affirmation.",
  },
  boundaries: {
    synthesis:
      "Maintaining a distinct sense of your own needs while remaining responsive to others emerges as a relational theme.",
    emotional:
      "Boundary permeability invites reflection on how easily your own feelings and priorities remain distinguishable from another person's distress.",
    integrated:
      "Consider relational boundaries alongside your other interpersonal results: caring about another person's experience is distinct from assuming responsibility for it.",
  },
  low: {
    synthesis:
      "Caretaking, approval and accommodation are not prominent pressures in your reported relationships.",
    emotional:
      "Your codependency and fawn responses give little emphasis to emotional pressure from caretaking or approval.",
    integrated:
      "The Codependency & Fawn Response inventory offers low-endorsement context for the relational patterns described elsewhere in your dossier.",
  },
  shared: {
    synthesis:
      "Your relational responses invite a broader look at how responsibility, approval and personal boundaries are negotiated.",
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
    const takeaways =
      reads[band === "Low" ? "low" : leaders.length > 1 ? "shared" : leaders[0]!.key]!;
    return { scores, profile, takeaways };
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
