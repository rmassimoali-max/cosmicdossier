import type { Profile } from "./profile";
import { validateSymbolicScores } from "./tests/symbolic-metaphor";
import { hasPerceptualCoverage } from "./tests/perceptual-inkblot";

export function symbolicReflection(p: Profile): string {
  const results = p.assessmentResults ?? {};
  const scores = results["symbolic-metaphor"];

  if (!scores) return "";

  try {
    const profile = validateSymbolicScores(scores);
    const primary = profile.primary.map((orientation) => orientation.key);
    const has = (key: string) => primary.some((value) => value === key);

    const narrative: string[] = [];

    if (profile.balanced) {
      narrative.push(
        "Your symbolic choices distribute emphasis equally across order, meaning, connection and autonomy. No single motif dominates this session.",
      );
    } else {
      narrative.push(
        `Your symbolic choices emphasize ${profile.primary
          .map((orientation) => orientation.label.toLowerCase())
          .join(" and ")}.`,
      );

      if (has("architect") && has("wayfarer")) {
        narrative.push(
          "Structure and freedom share prominence in your symbolic world, inviting reflection on when boundaries support independence and when they restrict it.",
        );
      }

      if (has("sentinel") && has("wayfarer")) {
        narrative.push(
          "Connection and autonomy share prominence in your selected metaphors. Consider how belonging and personal freedom coexist in your everyday choices.",
        );
      }

      if (has("architect") && has("seeker")) {
        narrative.push(
          "Your selected metaphors bring together coherent structure and the search for underlying meaning.",
        );
      }

      const ink = results["perceptual-inkblot"];

      if (ink && hasPerceptualCoverage(ink, "structural")) {
        if (has("architect") && (ink["structural"] ?? 0) >= 66) {
          narrative.push(
            "The emphasis on order in your symbolic choices parallels your preference for recognizable form in ambiguous images.",
          );
        } else if (has("architect") && (ink["structural"] ?? 100) <= 35) {
          narrative.push(
            "Your symbolic preference for order contrasts with your atmosphere-oriented visual associations, illustrating how preferences can differ across domains.",
          );
        } else if (has("seeker") && (ink["structural"] ?? 100) <= 35) {
          narrative.push(
            "Your search for symbolic meaning complements your attention to atmosphere beyond literal visual definition.",
          );
        }
      }
    }

    if (p.ennea) {
      narrative.push(
        "Read alongside your Enneagram profile, these metaphors provide a separate vocabulary for reflecting on the motives and priorities you identify with.",
      );
    }

    if (results["cognitive-functions"]) {
      narrative.push(
        "Your cognitive function responses describe reported ways of processing information and making judgments, while your symbolic choices describe the themes you prioritize within imagined situations. Consider where these preferences reinforce or differ from one another.",
      );
    }

    if (p.chart) {
      narrative.push(
        "Your natal chart offers a separate symbolic tradition for exploring identity. Compare its themes with the metaphors you actively selected, without treating either framework as confirmation of the other.",
      );
    }

    return narrative.join(" ");
  } catch {
    // Invalid symbolic records must not interrupt dossier generation.
    return "";
  }
}
