import type { Profile } from "./profile";
import { validateRelationalScores } from "./tests/relational-apperception";

export function relationalReflection(p: Profile): string {
  const results = p.assessmentResults ?? {};
  const scores = results["relational-apperception"];

  if (!scores) return "";

  try {
    const profile = validateRelationalScores(scores);
    const primary = profile.primary.map((lens) => lens.key);
    const has = (key: string) => primary.some((lens) => lens === key);

    const narrative = [
      `Your relational narratives emphasize ${profile.primary
        .map((lens) => lens.label.toLowerCase())
        .join(" and ")}.`,
    ];

    if (has("autonomous") && has("grounded")) {
      narrative.push(
        "Your selected stories give equal importance to protecting independence and negotiating connection through mutual understanding.",
      );
    }

    if (profile.agencyShift < 0) {
      narrative.push(
        "Collaborative possibilities appear more frequently in your initial interpretations than in your anticipated outcomes.",
      );
    } else if (profile.agencyShift > 0) {
      narrative.push(
        "Your anticipated outcomes introduce collaborative possibilities beyond those present in your initial interpretations.",
      );
    }

    const attachment = p.attachment?.style;

    if (attachment) {
      narrative.push(
        `Read alongside your ${attachment} attachment pattern, these narratives offer a separate perspective on expectations of closeness, distance and interpersonal resolution.`,
      );
    }

    const schemas = results["maladaptive-schemas"];

    if (schemas) {
      const high = (key: string) => typeof schemas[key] === "number" && schemas[key] >= 66;

      if (has("hypervigilant") && (high("abandonment") || high("mistrust"))) {
        narrative.push(
          "Anticipated rejection in your stories parallels your reported abandonment or mistrust themes.",
        );
      } else if (has("autonomous") && (high("isolation") || high("inhibition"))) {
        narrative.push(
          "Self-protective narrative choices offer a parallel to your reported isolation or emotional inhibition themes.",
        );
      } else if (has("caretaking") && (high("self_sacrifice") || high("subjugation"))) {
        narrative.push(
          "Responsibility for others in your narratives parallels your reported accommodation or self-sacrifice themes.",
        );
      }
    }

    if (results["perceptual-inkblot"]) {
      narrative.push(
        "The inkblot inventory explores visual ambiguity, while these scenes explore interpersonal ambiguity. Together they invite reflection on the distinction between noticing information and assigning relational meaning to it.",
      );
    }

    return narrative.join(" ");
  } catch {
    // Invalid or incomplete historical results must not
    // prevent the remainder of a dossier from rendering.
    return "";
  }
}
