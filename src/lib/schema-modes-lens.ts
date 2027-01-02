import { GROUPS, type ReportSection } from "./report";
import { schemaModesFromScores, type SchemaMode } from "./tests/schema-modes";

type ModeProfile = ReturnType<typeof schemaModesFromScores>;
type Mode = ModeProfile["ranked"][number];
type Tier = "low" | "moderate" | "high";

// Use the inventory's existing descriptive bands; these aren't clinical cutoffs.
function tier(mode: Mode): Tier {
  return mode.band.min >= 67 ? "high" : mode.band.min >= 34 ? "moderate" : "low";
}

const BEHAVIOR: Record<SchemaMode, Record<Tier, string>> = {
  angry_impulsive_child: {
    high: "When needs feel dismissed or blocked, frustration may quickly turn into urgency or sharp boundary pushback, before there is time to choose how to respond.",
    moderate:
      "Frustration may sometimes prompt hurried reactions or boundary pushback when your needs feel blocked, especially under pressure.",
    low: "You report relatively little urgency or reactive boundary pushback when frustrated, even though anger may still arise.",
  },
  punitive_demanding_critic: {
    high: "Strict internal standards may leave little room for mistakes, turning ordinary setbacks into harsh self-evaluation and relentless pressure to do better.",
    moderate:
      "Internal pressure and harsh self-evaluation may surface around mistakes or unmet expectations, without necessarily dominating everyday life.",
    low: "You report relatively little harsh self-evaluation or pressure to meet rigid standards, leaving more room for ordinary mistakes.",
  },
  overcompensator: {
    high: "Taking control, demonstrating exceptional competence, or adopting assertive armor may be a frequent way of managing a sense of vulnerability.",
    moderate:
      "When uncertainty or criticism feels exposing, you may sometimes rely on control, competence, or defensiveness to regain a sense of security.",
    low: "You report relatively little need to prove competence, take control, or adopt an assertive defense when feeling vulnerable.",
  },
  vulnerable_child: {
    high: "Rejection, loneliness, or uncertainty about support may register deeply, bringing a sense of emotional exposure that can persist beneath outward responses.",
    moderate:
      "Feeling overlooked, alone, or emotionally exposed may be particularly noticeable in certain situations, even if it is not a constant experience.",
    low: "You report relatively infrequent feelings of loneliness, emotional exposure, or unmet needs for reassurance under stress.",
  },
  detached_protector: {
    high: "When emotion becomes intense, you may frequently create distance through withdrawal, selective numbing, or immersion in other tasks.",
    moderate:
      "You may sometimes step back or set feelings aside when intensity becomes difficult to manage, gaining breathing room at the risk of leaving needs unaddressed.",
    low: "You report relatively little emotional numbing or withdrawal as a response to intensity, although taking space can still be useful.",
  },
  healthy_adult: {
    high: "You frequently report pausing before reacting, taking balanced perspectives, and setting boundaries with compassion toward yourself and others.",
    moderate:
      "Grounded perspective, self-regulation, and compassionate boundary-setting appear available in some situations, with room for greater consistency under stress.",
    low: "Pausing before reacting, taking balanced perspectives, and setting compassionate boundaries are less frequently reported and may be useful capacities to practice.",
  },
};

const STRESS_RESPONSE: Record<Exclude<SchemaMode, "healthy_adult">, string> = {
  angry_impulsive_child: "urgent frustration when needs or boundaries feel blocked",
  punitive_demanding_critic: "harsh inner judgment when expectations are not met",
  vulnerable_child: "sensitivity to rejection or uncertainty about support",
  detached_protector: "emotional distance when intensity feels overwhelming",
  overcompensator: "a drive to regain control or prove competence when feeling exposed",
};

const COPING_RESPONSE = {
  punitive_demanding_critic:
    "tightening standards and self-monitoring to try to prevent further criticism or mistakes",
  detached_protector: "distancing from painful feelings to reduce emotional intensity",
  overcompensator: "using control or competence to try to reduce the risk of feeling exposed",
} as const;

type CopingMode = keyof typeof COPING_RESPONSE;

function modeList(modes: Mode[]): string {
  return modes.length === 1
    ? modes[0]!.label
    : modes.map((mode) => mode.label.replace(/ Mode$/, "")).join(" & ") + " (tied)";
}

function joinResponses(responses: string[]): string {
  return responses.length <= 2
    ? responses.join(" and ")
    : responses.slice(0, -1).join(", ") + ", and " + responses.at(-1);
}

function primarySentence(profile: ModeProfile): string {
  const modes = profile.primary;
  const leading = modeList(modes);
  const responses = joinResponses(
    modes.map((mode) => STRESS_RESPONSE[mode.key as Exclude<SchemaMode, "healthy_adult">]),
  );
  const intensity = tier(modes[0]!);
  if (modes.length === 5)
    return `All five non-Healthy modes share the highest score (tied), ${intensity === "low" ? "but this low level points to infrequently reported stress reactions rather than a dominant emotional pattern" : "suggesting a mix of emotional sensitivity, frustration, self-criticism, withdrawal and efforts to regain control rather than a single dominant stress reaction"}.`;
  if (intensity === "low")
    return `${leading} ${modes.length > 1 ? "share" : "has"} your highest non-Healthy score, but this low level suggests that experiences of ${responses} are not frequent responses to stress.`;
  return `Your leading ${modes.length > 1 ? "modes are" : "mode is"} ${leading}, suggesting that under stress you may ${intensity === "high" ? "often" : "sometimes"} experience ${responses}.`;
}

function strongestCoping(profile: ModeProfile): Mode[] {
  // The Dossier reads critical self-monitoring alongside protective coping.
  // The standalone inventory's official secondary coping ranking is unchanged.
  const candidates = profile.ranked.filter((mode) => Object.hasOwn(COPING_RESPONSE, mode.key));
  return candidates.filter((mode) => mode.raw === candidates[0]!.raw);
}

function copingResponse(modes: Mode[]): string {
  return joinResponses(modes.map((mode) => COPING_RESPONSE[mode.key as CopingMode]));
}

function copingSentence(profile: ModeProfile, strongest: Mode[]): string {
  const vulnerable = profile.ranked.find((mode) => mode.key === "vulnerable_child")!;
  const vulnerability = `Vulnerable Child (${vulnerable.mean.toFixed(2)}/6.00)`;
  const defense = modeList(strongest);
  const pattern = strongest.length > 1 ? "patterns" : "pattern";
  const response = copingResponse(strongest);
  if (tier(strongest[0]!) === "low")
    return `Your strongest defensive or critical ${pattern}, ${defense}, ${strongest.length > 1 ? "are" : "is"} still infrequently endorsed, offering little support for a recurring defense against ${vulnerability} experiences.`;
  if (tier(vulnerable) === "low")
    return `Your strongest defensive or critical ${pattern}, ${defense}, may help manage stress by ${response}, but your low ${vulnerability} score does not establish concealed vulnerability.`;
  return `With a ${tier(vulnerable) === "high" ? "high" : "moderate"} ${vulnerability} score, ${defense} may reflect ${tier(strongest[0]!) === "high" ? "frequent" : "occasional"} attempts to manage emotional exposure by ${response}.`;
}

function secondarySentence(profile: ModeProfile, strongest: Mode[]): string | undefined {
  // Include a distinct, meaningfully endorsed secondary protective pattern if present.
  const secondary = profile.secondary.filter(
    (mode) => tier(mode) !== "low" && !strongest.some((entry) => entry.key === mode.key),
  );
  if (!secondary.length) return undefined;
  return `${modeList(secondary)} may offer a complementary way of managing stress by ${copingResponse(secondary)}.`;
}

function balanceSentence(profile: ModeProfile): string {
  const { balanceRatio, healthy } = profile;
  const ratio = `Your Healthy Adult Balance Ratio of ${balanceRatio.toFixed(2)}:1`;
  // These are narrative comparisons around parity, not validated thresholds.
  if (balanceRatio < 0.8)
    return `${ratio} indicates that the average of reactive and protective modes noticeably outpaces your reported grounding responses${tier(profile.primary[0]!) === "low" ? ", although those modes are themselves infrequently endorsed" : ", suggesting room to strengthen the pause between emotional reaction and chosen response"}.`;
  if (balanceRatio > 1.2)
    return `${ratio} indicates that Healthy Adult responses are reported more often than the average of the other modes, ${tier(healthy) === "low" ? "although they remain infrequent in absolute terms" : "suggesting a relative grounding resource when difficult emotions arise"}.`;
  return `${ratio} places Healthy Adult responses relatively close to the average of the other modes; ${tier(healthy) === "low" ? "this reflects similar low-to-modest frequency rather than strong grounding capacity" : "the pattern suggests that grounding and reactive responses can coexist, with context influencing which is more accessible"}.`;
}

function behavioralTakeaway(mode: Mode, profile: ModeProfile): string {
  const interpretation = BEHAVIOR[mode.key][tier(mode)];
  if (mode.key === "healthy_adult" && mode.mean < profile.nonHealthyMean)
    return interpretation.replace(
      /\.$/,
      "; there is room to strengthen these responses relative to the other modes.",
    );
  return interpretation;
}

/** A synthesis-first lens: one opening paragraph, ranked behavioral bullets, one footer. */
export function schemaModesLens(scores: Record<string, number>): ReportSection {
  const profile = schemaModesFromScores(scores);
  const strongest = strongestCoping(profile);
  return {
    group: GROUPS.lenses,
    title: "Schema Modes — Assessment Lens",
    body: [
      primarySentence(profile),
      copingSentence(profile, strongest),
      secondarySentence(profile, strongest),
      balanceSentence(profile),
    ]
      .filter(Boolean)
      .join(" "),
    bullets: profile.ranked.map(
      (mode) =>
        `${mode.label}: ${mode.mean.toFixed(2)}/6.00 (${mode.percentage.toFixed(0)}%). ${behavioralTakeaway(mode, profile)}`,
    ),
    footer:
      "Unvalidated educational self-report; not diagnostic. Percentages describe the possible score range, not population percentiles.",
  };
}
