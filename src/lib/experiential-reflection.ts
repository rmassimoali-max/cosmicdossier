import type { Profile } from "./profile";
import { CODEPENDENCY_INVENTORY, DISSOCIATION_INVENTORY } from "./tests/experiential-inventories";

function readInventory(p: Profile, inventory: typeof DISSOCIATION_INVENTORY) {
  const scores = p.assessmentResults?.[inventory.test.slug];
  if (!scores) return;
  try {
    return { scores, profile: inventory.profile(scores) };
  } catch {
    return undefined;
  }
}

export function experientialReflection(p: Profile) {
  const dissociation = readInventory(p, DISSOCIATION_INVENTORY);
  const codependency = readInventory(p, CODEPENDENCY_INVENTORY);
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
