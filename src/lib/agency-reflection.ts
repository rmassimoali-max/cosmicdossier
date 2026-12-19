import { isBand, type Profile } from "./profile";
import { agencyProfile, validAgencyScores } from "./tests/locus-of-control-agency";

// Evidence-gated comparisons; absent or malformed scores never count as low.
export function agencyReflection(p: Profile) {
  const results = p.assessmentResults ?? {};
  const scores = results["locus-of-control-agency"];
  if (!scores || !validAgencyScores(scores)) return undefined;

  const orientation = agencyProfile(scores);
  const high = (v: number | undefined) => typeof v === "number" && Number.isFinite(v) && v >= 66;
  const low = (v: number | undefined) => typeof v === "number" && Number.isFinite(v) && v <= 35;
  const flexibility = results["psychological-flexibility"];
  const uncertainty = results["intolerance-of-uncertainty"];
  const defenses = results["defense-mechanisms"];
  const connections: string[] = [];

  if (high(scores["autonomyProtection"]) && high(uncertainty?.["predictability"]))
    connections.push(
      "Autonomy protection and desire for predictability converge around retaining oversight. Distinguish preparation that changes your options from vigilance intended to remove uncertainty.",
    );
  if (high(scores["internal"]) && high(flexibility?.["action"]))
    connections.push(
      "Internal agency and reported values-guided action complement one another: belief in your ability to influence events and willingness to act despite difficult experiences are distinct resources.",
    );
  else if (high(scores["internal"]) && low(flexibility?.["action"]))
    connections.push(
      "Confidence in personal influence alongside lower values-guided action suggests exploring the gap between identifying a strategy and putting it into practice.",
    );
  if (high(scores["autonomyProtection"]) && low(flexibility?.["acceptance"]))
    connections.push(
      "Autonomy protection and lower reported acceptance invite reflection on whether protecting your choices sometimes extends into trying to eliminate uncomfortable experiences.",
    );
  if (high(scores["internal"]) && isBand(p, "Conscientiousness", "high"))
    connections.push(
      "Internal agency and higher Big Five Conscientiousness suggest complementary resources for goal pursuit: perceived influence and reported organization or follow-through.",
    );
  else if (high(scores["internal"]) && isBand(p, "Conscientiousness", "low"))
    connections.push(
      "Internal agency and lower Big Five Conscientiousness distinguish confidence in finding a strategy from the habits needed to sustain it.",
    );
  if (high(scores["autonomyProtection"]) && high(defenses?.["anticipation"]))
    connections.push(
      "Autonomy protection and reported anticipatory coping both involve preparation for possible difficulty. Consider when planning supports action and when it mainly protects against dependence; neither score establishes an unconscious defense.",
    );
  if (high(scores["autonomyProtection"]) && high(defenses?.["isolation_affect"]))
    connections.push(
      "Autonomy protection and reported separation of feeling from recollection invite reflection on whether managing a situation independently leaves enough room for emotional processing and support.",
    );
  if (high(scores["chance"]) && high(uncertainty?.["paralysis"]))
    connections.push(
      "Chance attribution and uncertainty-related hesitation highlight the difference between not being able to guarantee an outcome and not being able to take a useful next step.",
    );

  return {
    orientation,
    connections,
    motivation:
      high(scores["internal"]) && high(scores["autonomyProtection"])
        ? "Confidence in personal influence coexists with a strong preference for protecting autonomy. These are distinct: strategic action need not require removing all dependence."
        : orientation.integrated,
  };
}
