import { isBand, isL, type Profile } from "./profile";
import { TESTS } from "./tests";
import { bandFor } from "./tests/types";

const boundary =
  "Read this synthesis as an interpretive map across self-report and symbolic frameworks rather than a fixed verdict or clinical diagnosis.";

export function integratedRead(p: Profile): string {
  const core: string[] = [];
  const dynamics: string[] = [];
  const closing: string[] = [];
  const results = p.assessmentResults ?? {};
  const iu = results["intolerance-of-uncertainty"];
  const high = (v: number | undefined) => typeof v === "number" && v >= 66;
  const low = (v: number | undefined) => typeof v === "number" && v <= 35;

  if (!p.psychometricDomainCount) {
    return p.chart
      ? `This dossier currently contains a symbolic natal-chart interpretation for ${p.name}, not a psychological personality profile. The ${p.chart.sun} Sun, ${p.chart.moon} Moon and ${p.chart.rising} Rising offer imagery for reflection.\n\n${boundary}`
      : `No assessment evidence is available yet for ${p.name}. Complete an assessment to begin building an individual interpretation.\n\n${boundary}`;
  }

  if (p.mbti && p.ennea) {
    core.push(
      `Your ${p.mbti.type} preferences and Enneagram ${p.ennea.type}${p.wing ? `w${p.wing}` : ""} connect your preferred way of processing experience with a motivational theme: ${p.ennea.coreDesire.toLowerCase().replace(/\.$/, "")}.`,
    );
  } else if (p.mbti) {
    core.push(
      `Your ${p.mbti.type} preferences describe an orientation toward ${isL(p, "I") ? "private reflection" : "outward engagement"} and ${isL(p, "N") ? "patterns and possibilities" : "concrete experience"}.`,
    );
  } else if (p.ennea) {
    core.push(
      `Your Enneagram ${p.ennea.type}${p.wing ? `w${p.wing}` : ""} offers a motivational lens centered on ${p.ennea.coreDesire.toLowerCase().replace(/\.$/, "")}.`,
    );
  }
  if (isBand(p, "Openness", "high")) {
    core.push(
      high(p.hexaco?.["O"])
        ? "Elevated Openness in both trait frameworks gives intellectual exploration a prominent place in your reported preferences."
        : "High Big Five Openness adds an appetite for exploration and unfamiliar ideas.",
    );
  } else if (p.bands.Openness) {
    core.push(
      `Your ${p.bands.Openness} Big Five Openness describes your reported appetite for novelty and exploration.`,
    );
  }
  if (p.bands.Extraversion) {
    const b = p.bands.Extraversion;
    const x = p.hexaco?.["X"];
    core.push(
      (b === "low" && high(x)) || (b === "high" && low(x))
        ? "Big Five and HEXACO Extraversion point in different directions, leaving the balance between social engagement and private recovery open to context."
        : `Your ${b} Big Five Extraversion adds context about social engagement and recovery.`,
    );
  }
  if (p.chart) {
    core.push(
      `Separately, the ${p.chart.sun} Sun, ${p.chart.moon} Moon and ${p.chart.rising} Rising supply symbolic imagery, not independent evidence of those traits.`,
    );
  }
  if (p.bands.Conscientiousness) {
    const b = p.bands.Conscientiousness;
    const structure = isL(p, "J") || high(iu?.["predictability"]) || p.ennea?.type === 1;
    dynamics.push(
      structure && b === "low"
        ? "A preference for certainty or settled plans sits beside low Big Five Conscientiousness: wanting structure and sustaining it are distinct capacities."
        : `Your ${b} Big Five Conscientiousness describes reported organization and follow-through, distinct from the standards you set for yourself.`,
    );
  }
  if (p.attachment) {
    const style = p.attachment.style;
    dynamics.push(
      style === "Fearful-Avoidant"
        ? "Fearful-avoidant attachment brings closeness and self-protection into the same relational picture."
        : `Your ${style.toLowerCase()} attachment result adds a relational lens on closeness and independence.`,
    );
  }
  if (iu) {
    const parts = [
      typeof iu["predictability"] === "number"
        ? `${high(iu["predictability"]) ? "elevated" : low(iu["predictability"]) ? "low" : "moderate"} Desire for Predictability`
        : "",
      typeof iu["paralysis"] === "number"
        ? `${high(iu["paralysis"]) ? "elevated" : low(iu["paralysis"]) ? "low" : "moderate"} Uncertainty Paralysis`
        : "",
    ].filter(Boolean);
    if (parts.length)
      dynamics.push(
        `Your uncertainty reflection reports ${parts.join(" and ")}, distinguishing the wish for answers from difficulty acting without them.`,
      );
  }
  if (p.bands.Neuroticism) {
    dynamics.push(
      isBand(p, "Neuroticism", "high") && high(iu?.["predictability"])
        ? "Elevated Neuroticism gives the desire for predictability an emotional context: uncertainty and reported strain deserve consideration together."
        : `Your ${p.bands.Neuroticism} Neuroticism adds context about reported emotional strain.`,
    );
  }
  if (typeof p.hsp === "number")
    dynamics.push(
      `Your ${high(p.hsp) ? "higher" : low(p.hsp) ? "lower" : "moderate"} sensitivity result adds context about responsiveness to stimulation.`,
    );
  const handled = new Set([
    "mbti",
    "enneagram",
    "big-five",
    "attachment-style",
    "highly-sensitive-person",
    "intolerance-of-uncertainty",
  ]);
  if (p.hexaco) {
    const c = p.hexaco["C"];
    if (typeof c === "number")
      dynamics.push(
        `HEXACO Conscientiousness is ${high(c) ? "higher" : low(c) ? "lower" : "moderate"}, a separate perspective on organization.`,
      );
    if (high(p.hexaco["E"]))
      dynamics.push("Higher HEXACO Emotionality adds a perspective on emotional responsiveness.");
  }
  handled.add("hexaco");
  for (const test of TESTS) {
    const values = results[test.slug];
    if (!values || handled.has(test.slug)) continue;
    const available = test.dimensions.filter((d) => typeof values[d.key] === "number");
    const first = available.find((d) => d.key === "managing") ?? available[0];
    if (!first) continue;
    const band = bandFor(first, values[first.key]!);
    if (test.slug === "emotional-intelligence") {
      dynamics.push(
        high(values["managing"]) && isBand(p, "Neuroticism", "high")
          ? "Strong reported emotional management alongside elevated emotional strain distinguishes regulation skills from the intensity of feelings."
          : `Your Emotional Intelligence reflection adds ${band.label.toLowerCase()} ${first.label.toLowerCase()}, a perspective on how emotions are handled.`,
      );
    } else {
      closing.push(
        `Your ${test.name} reflection adds ${band.label.toLowerCase()} ${first.label.toLowerCase()} to the picture.`,
      );
    }
  }
  if (p.mbti && p.ennea?.type === 5 && isL(p, "N")) {
    core.push(
      "Pattern-oriented thinking and the Investigator's emphasis on understanding make reflection a natural meeting point between these lenses.",
    );
  }
  if (p.attachment && high(iu?.["predictability"])) {
    dynamics.push(
      "In relationships, the distinction between a need for clarity and the availability of clear answers is especially worth exploring.",
    );
  }
  if (!core.length)
    core.push(
      "Your completed reflections provide a starting point for understanding how you experience everyday demands.",
    );
  if (!dynamics.length)
    dynamics.push(
      "The available results describe a limited set of preferences; their relationship to daily habits and interpersonal experiences remains open.",
    );
  if (high(iu?.["paralysis"]))
    closing.push(
      "A useful practical question is how to translate reflection into manageable action without waiting for complete certainty.",
    );
  else
    closing.push(
      "The practical value of these findings lies in noticing where reported preferences support everyday choices and where context calls for a different approach.",
    );
  return [core.join(" "), dynamics.join(" "), [...closing, boundary].join(" ")].join("\n\n");
}
