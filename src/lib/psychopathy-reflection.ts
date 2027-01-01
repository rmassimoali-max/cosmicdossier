import type { Profile } from "./profile";
import { psychopathyTraitsFromScores } from "./tests/psychopathy-traits";
import { dimensionalPersonalityProfile } from "./tests/dimensional-personality-style";

export function psychopathyReflection(p: Profile) {
  const scores = p.assessmentResults?.["psychopathy-traits"];
  if (!scores) return undefined;

  let profile: ReturnType<typeof psychopathyTraitsFromScores>;

  try {
    profile = psychopathyTraitsFromScores(scores);
  } catch {
    return undefined;
  }

  const primary = profile.primary.percentage >= 55;
  const secondary = profile.secondary.percentage >= 55;
  const results = p.assessmentResults ?? {};

  let negativeAffectivity = false;
  const dimensional = results["dimensional-personality-style"];

  if (dimensional) {
    try {
      negativeAffectivity = dimensionalPersonalityProfile(dimensional).domains.some(
        (d) => d.key === "negativeAffectivity" && d.mean >= 1.5,
      );
    } catch {
      // Ignore malformed historical scores.
    }
  }

  const distressContext =
    p.bands.Neuroticism === "high" ||
    negativeAffectivity ||
    p.attachment?.style === "Fearful-Avoidant";

  const darkPsychopathy = results["dark-triad"]?.["psychopathy"];

  const convergence =
    typeof darkPsychopathy === "number" && darkPsychopathy >= 66 && secondary && distressContext
      ? "Elevated Dark Triad psychopathy scores coexist with impulsive-reactive traits and reported emotional or relational vulnerability. Consider whether reactive behavior under distress is more relevant than emotional indifference. These results cannot establish motives or clinical psychopathy."
      : undefined;

  const tension =
    primary &&
    !secondary &&
    (p.bands.Agreeableness === "high" || p.mbti?.type === "INFJ" || p.ennea?.type === 5)
      ? "Your primary-trait emphasis coexists with other reported interpersonal preferences or reflective tendencies. Consider whether emotional distance varies by context rather than assuming that warmth, personal values and detachment are mutually exclusive."
      : undefined;

  const flux = results["emotional-identity-flux"];
  const elevatedFlux = flux ? Object.values(flux).some((value) => value >= 66) : false;

  const regulation =
    secondary && (p.bands.Conscientiousness === "low" || elevatedFlux)
      ? "Impulsive-reactive traits coexist with reported difficulties involving consistency or emotional stability. Deliberate pauses, structured decisions and recovery time may help separate immediate reactions from longer-term intentions."
      : undefined;

  const emotional =
    primary && secondary
      ? "Your responses describe both emotional distance and reactive intensity. These tendencies can coexist; their presence does not establish when or why either occurs."
      : primary
        ? "Your primary-trait responses emphasize emotional coolness and instrumental thinking. Distinguish useful composure from reduced attention to emotional consequences."
        : secondary
          ? "Your secondary-trait responses emphasize emotional reactivity and impulsive responding rather than predominantly affective detachment."
          : "Your Primary vs. Secondary Psychopathy responses show limited endorsement of both affective-interpersonal and impulsive-reactive traits.";

  const stress = secondary
    ? "Under pressure, reflect on the interval between emotional activation and action, particularly when frustration or immediate rewards compete with longer-term priorities."
    : primary
      ? "Under pressure, consider whether emotional compartmentalization supports clear decisions or limits attention to interpersonal consequences."
      : undefined;

  const integrated =
    convergence ??
    tension ??
    regulation ??
    (!primary && !secondary
      ? "In the Primary vs. Secondary Psychopathy inventory, neither core trait dimension reaches the moderate expression threshold."
      : emotional);

  return {
    profile,
    convergence,
    tension,
    regulation,
    emotional,
    stress,
    integrated,
  };
}
