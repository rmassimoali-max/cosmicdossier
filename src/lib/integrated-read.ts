import { machiavellianStrategyIntegratedRead } from "./machiavellian-strategy-lens";
import { schemaModesIntegratedRead } from "./schema-modes-lens";
import { psy5Reflection } from "./psy5-reflection";
import { experientialReflection } from "./experiential-reflection";
import { agencyReflection } from "./agency-reflection";
import { psychopathyReflection } from "./psychopathy-reflection";
import { emotionalIdentityFluxFromScores } from "./tests/emotional-identity-flux";
import { narcissisticDynamicsFromScores } from "./tests/narcissistic-dynamics";
import { relationalReflection } from "./relational-reflection";
import { symbolicReflection } from "./symbolic-reflection";
import { dimensionalPersonalityProfile } from "./tests/dimensional-personality-style";
import { hasPerceptualCoverage, perceptualProfile } from "./tests/perceptual-inkblot";
import { perfectionismReflection } from "./tests/perfectionism";
import {
  leadingCognitiveComparisons,
  cognitiveFunctionReflection,
} from "./cognitive-function-reflection";
import { isBand, isL, type Profile } from "./profile";

const boundary =
  "Read this synthesis as an interpretive map across self-report and symbolic frameworks rather than a fixed verdict or clinical diagnosis.";

export function integratedRead(p: Profile): string {
  const schemaModesRead = schemaModesIntegratedRead(p);
  const strategyRead = machiavellianStrategyIntegratedRead(p);
  const psy5Read = psy5Reflection(p)?.integrated;
  const core: string[] = [];
  const dynamics: string[] = [];
  const closing: string[] = [];
  const results = p.assessmentResults ?? {};
  const relational = relationalReflection(p);
  const symbolic = symbolicReflection(p);
  const psychopathyRead = psychopathyReflection(p)?.integrated;
  const agency = agencyReflection(p);
  const experiential = experientialReflection(p);
  const experientialReads = [
    experiential.dissociation?.takeaways.integrated,
    experiential.codependency?.takeaways.integrated,
  ].filter((value): value is string => Boolean(value));

  const narcissistic = (() => {
    const scores = results["narcissistic-dynamics"];
    if (!scores) return undefined;
    try {
      return narcissisticDynamicsFromScores(scores);
    } catch {
      return undefined;
    }
  })();

  const dimensionalRead = (profile: ReturnType<typeof dimensionalPersonalityProfile>): string => {
    const elevated = (key: string) =>
      profile.domains.some((domain) => domain.key === key && domain.mean >= 1.5);

    const themes: string[] = [];

    if (elevated("detachment") && elevated("negativeAffectivity")) {
      themes.push(
        "Elevated Detachment and Negative Affectivity suggest that heightened private emotional sensitivity can coexist with reduced outward engagement.",
      );
    } else if (elevated("detachment")) {
      themes.push(
        "Elevated Detachment invites reflection on the distinction between restorative solitude and interpersonal withdrawal.",
      );
    } else if (elevated("negativeAffectivity")) {
      themes.push(
        "Elevated Negative Affectivity highlights the distinction between experiencing emotional distress and responding to it.",
      );
    }

    if (elevated("antagonism")) {
      themes.push(
        "Personal priorities and interpersonal reciprocity warrant consideration together.",
      );
    }

    if (elevated("disinhibition")) {
      themes.push(
        "Maintaining behavioral restraint and consistent follow-through may benefit from deliberate structure.",
      );
    }

    if (elevated("psychoticism")) {
      themes.push(
        "Unconventional beliefs and perceptual experiences add another perspective to your interpretation of experience.",
      );
    }

    return (
      themes.join(" ") ||
      "Your dimensional responses show no pronounced domain elevations, offering context for the broader personality patterns described here."
    );
  };

  const narcissisticRead = narcissistic
    ? narcissistic.isMixed
      ? "Your self-esteem regulation profile contains multiple co-elevated pathways to personal validation. Their coexistence describes the structure of your responses, not behavioral changes over time."
      : narcissistic.subtypes.every((entry) => entry.mean < 2.25)
        ? "Your narcissistic dynamics responses place relatively little emphasis on exceptional standing, shame-sensitive recognition or moral distinction as sources of personal worth."
        : `Your ${narcissistic.profileLabel.toLowerCase()} self-esteem regulation pattern invites reflection on how personal worth and recognition interact with your emotional responses and interpersonal preferences.`
    : undefined;

  const iu = results["intolerance-of-uncertainty"];
  const rs = results["rejection-sensitivity"];

  const fluxRead = (() => {
    const scores = results["emotional-identity-flux"];
    if (!scores) return undefined;

    try {
      const flux = emotionalIdentityFluxFromScores(scores);
      const elevated = (key: string) =>
        flux.dimensions.some((entry) => entry.key === key && entry.mean >= 3.25);

      const parts: string[] = [];

      const vulnerable = narcissistic?.subtypes.some(
        (entry) => entry.key === "vulnerable" && entry.mean >= 3.25,
      );

      if (elevated("splitting") && vulnerable) {
        parts.push(
          "Sensitivity to personal evaluation and polarized relational judgments under stress make steady interpersonal pacing especially worth exploring.",
        );
      } else if (elevated("splitting")) {
        parts.push(
          "Holding positive and negative impressions of others simultaneously may help maintain relational perspective during emotional strain.",
        );
      }

      if (elevated("affective")) {
        parts.push(
          "Fluctuations in emotional intensity make it useful to distinguish immediate feelings from longer-term intentions.",
        );
      }

      if (elevated("identity")) {
        parts.push(
          "Maintaining a connection to personal values across changing emotional states may support a more consistent sense of direction.",
        );
      }

      if (elevated("abandonment")) {
        parts.push(
          "Perceived threats to connection add an interpersonal dimension to emotional regulation.",
        );
      }

      if (!parts.length) {
        parts.push(
          "Your responses show no pronounced elevations in emotional and identity flux, providing context for the other emotional patterns in your dossier.",
        );
      }

      if (elevated("abandonment") && (rs?.["overall"] ?? 0) >= 66) {
        parts.push(
          "Abandonment sensitivity and rejection sensitivity converge around the emotional significance of perceived interpersonal threat.",
        );
      }

      if (elevated("abandonment") && p.attachment) {
        parts.push(
          "Read your attachment profile alongside abandonment sensitivity to distinguish broader relationship expectations from the intensity of your reported response to threatened connection.",
        );
      }

      if (elevated("splitting") && results["defense-mechanisms"]) {
        parts.push(
          "Relational polarization adds a perspective on how interpersonal evaluations interact with your reported defensive strategies.",
        );
      }

      if (elevated("affective") && results["dimensional-personality-style"]) {
        parts.push(
          "Affective reactivity adds a focused perspective on emotional intensity alongside your broader dimensional personality profile.",
        );
      }

      return parts.join(" ");
    } catch {
      return undefined;
    }
  })();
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
  const inkblot = results["perceptual-inkblot"];

  if (inkblot) {
    const holistic = inkblot["holistic"];
    const structural = inkblot["structural"];
    const imaginative = inkblot["imaginative"];
    const flexibility = inkblot["flexibility"];

    const holisticObserved = hasPerceptualCoverage(inkblot, "holistic");
    const structuralObserved = hasPerceptualCoverage(inkblot, "structural");

    const reflections: string[] = [];

    if (holisticObserved && high(holistic)) {
      reflections.push(
        isL(p, "N")
          ? "Your preference for complete visual compositions offers an interesting parallel with your reported interest in patterns and possibilities, although these frameworks measure different things."
          : "Your inkblot selections favored complete compositions, inviting reflection on when an overall impression helps you understand unfamiliar information.",
      );
    } else if (holisticObserved && low(holistic)) {
      reflections.push(
        "Your inkblot selections favored individual details. Consider when examining specific evidence helps you build a broader understanding.",
      );
    }

    if (structuralObserved && high(structural)) {
      reflections.push(
        high(iu?.["predictability"])
          ? "Recognizable visual structures and your reported desire for predictability offer a useful comparison between perceptual clarity and everyday uncertainty, without establishing a shared cause."
          : "Recognizable visual structures provided a preferred anchor when interpreting ambiguous images.",
      );
    } else if (structuralObserved && low(structural)) {
      reflections.push(
        "Atmosphere outweighed recognizable form in your qualifying visual selections, offering a reflection on how sensory character contributes to your impressions.",
      );
    }

    if (high(imaginative)) {
      reflections.push(
        isBand(p, "Openness", "high")
          ? "Frequent imagined movement and higher reported Openness offer distinct perspectives on exploring possibilities."
          : "Imagined movement featured prominently in your visual associations, inviting reflection on your enjoyment of narrative and possibility.",
      );
    } else if (low(imaginative) && isBand(p, "Openness", "high")) {
      reflections.push(
        "Higher reported Openness alongside infrequent imagined movement illustrates that intellectual curiosity and visual storytelling are distinct preferences.",
      );
    }

    if (high(flexibility)) {
      reflections.push(
        "Negative space and texture frequently attracted your attention, offering a reflection on the value of looking beyond immediately recognizable forms.",
      );
    }

    core.push(
      "Perceptual reflection: " +
        (reflections[0] ??
          "Your visual associations provide an additional lens for exploring how you approach ambiguous images."),
    );

    if (reflections.length > 1) dynamics.push(reflections[1]!);
  }

  const cognitive = cognitiveFunctionReflection(results["cognitive-functions"], p.mbti?.type);
  if (cognitive) {
    const comparisons = leadingCognitiveComparisons(results["cognitive-functions"]);
    const candidates = comparisons.map((candidate) => candidate.type);
    core.unshift(
      candidates.length
        ? `${cognitive} An illustrative ordering heuristic suggests exploring ${candidates.join(", ")} as theoretical comparisons, not assigned types.`
        : cognitive,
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
        : `${b === "low" ? "Private reflection and recovery take precedence over sustained social stimulation" : b === "high" ? "Outward engagement is a prominent source of stimulation" : "Social engagement and private recovery share space in your profile"}.`,
    );
  }
  if (p.chart) {
    core.push(
      `Separately, the ${p.chart.sun} Sun, ${p.chart.moon} Moon and ${p.chart.rising} Rising supply symbolic imagery, not independent evidence of those traits.`,
    );
  }
  if (typeof rs?.["concern"] === "number" && typeof rs["expectancy"] === "number") {
    const concern = rs["concern"];
    const expectancy = rs["expectancy"];
    dynamics.push(
      high(concern) && high(expectancy)
        ? "Your rejection reflection combines elevated concern with anticipated rejection, making ambiguous interpersonal signals a useful focus for reflection."
        : high(expectancy) && low(concern)
          ? "Anticipated rejection alongside lower reported concern distinguishes interpersonal expectations from emotional distress."
          : high(concern) && low(expectancy)
            ? "Elevated concern alongside lower rejection expectancy distinguishes the emotional importance of acceptance from expecting rejection."
            : "Your rejection reflection distinguishes emotional concern from the expectation of rejection.",
    );
    if (high(expectancy) && high(iu?.["predictability"]))
      dynamics.push(
        "Alongside the desire for predictability, anticipated rejection invites reflection on how you interpret unclear interpersonal outcomes.",
      );
    if (high(concern) && p.attachment?.style === "Fearful-Avoidant")
      dynamics.push(
        "Consider how concern about rejection relates to the reported tension between closeness and personal space, without assuming one causes the other.",
      );
  }
  const perfectionism = results["perfectionism"];
  if (perfectionism) {
    dynamics.unshift(perfectionismReflection(perfectionism));
    if (high(perfectionism["doubts"]) && high(iu?.["paralysis"]))
      dynamics.push(
        "Reported doubts about completed work and uncertainty paralysis invite reflection on when further checking helps and when it delays action.",
      );
  }
  if (p.bands.Conscientiousness) {
    const b = p.bands.Conscientiousness;
    const structure = isL(p, "J") || high(iu?.["predictability"]) || p.ennea?.type === 1;
    dynamics.push(
      structure && b === "low"
        ? "A preference for certainty or settled plans sits beside low Big Five Conscientiousness: wanting structure and sustaining it are distinct capacities."
        : `${b === "high" ? "Reported organization and follow-through give your preferences a practical foundation" : b === "low" ? "Flexible routines and inconsistent follow-through deserve attention when translating intentions into action" : "Your reported approach to organization balances structure with flexibility"}.`,
    );
  }
  if (p.attachment) {
    const style = p.attachment.style;
    dynamics.push(
      style === "Fearful-Avoidant"
        ? "Fearful-avoidant attachment places the desire for meaningful connection in tension with the need to protect personal space."
        : `Your ${style.toLowerCase()} attachment result frames how you negotiate closeness, reassurance and independence.`,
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
        : `${isBand(p, "Neuroticism", "high") ? "Elevated Neuroticism gives emotional strain a prominent role in this profile" : isBand(p, "Neuroticism", "low") ? "Lower Neuroticism suggests a relatively steady emotional baseline" : "Moderate Neuroticism reflects a balance between emotional responsiveness and steadiness"}.`,
    );
  }
  const ei = results["emotional-intelligence"];
  const love = results["love-styles"];
  const dark = results["dark-triad"];
  const aq = results["autism-quotient"];
  const adhd = results["adhd-traits"];
  const resilience = results["resilience"];
  if (high(p.hsp) || high(p.hexaco?.["E"])) {
    dynamics.push(
      high(p.hsp) && high(p.hexaco?.["E"])
        ? "Elevated sensitivity and HEXACO Emotionality bring responsiveness to stimulation and emotional investment together."
        : high(p.hsp)
          ? "Elevated sensitivity makes the demands of stimulating environments an important consideration."
          : "Higher HEXACO Emotionality emphasizes emotional investment and concern.",
    );
  } else if (typeof p.hsp === "number") {
    dynamics.push(
      low(p.hsp)
        ? "Lower reported sensitivity suggests less susceptibility to environmental stimulation."
        : "Moderate sensitivity places environmental demands in a contextual rather than dominant role.",
    );
  }
  if (ei && typeof ei["managing"] === "number") {
    dynamics.push(
      high(ei["understanding"]) && !high(ei["managing"])
        ? "Strong reported emotional understanding alongside less pronounced emotional management distinguishes interpreting feelings from regulating them."
        : high(ei["managing"])
          ? "Strong perceived emotional management offers a resource for navigating emotional demands."
          : "Reported emotional management identifies regulation as a useful area for reflection.",
    );
  }
  if (love) {
    const labels: Record<string, string> = {
      words: "affirmation",
      time: "focused attention",
      gifts: "thoughtful gifts",
      service: "practical help",
      touch: "physical affection",
    };
    const preferred = Object.keys(labels)
      .filter((k) => high(love[k]))
      .map((k) => labels[k]);
    if (preferred.length)
      dynamics.push(
        `Your preference for ${preferred.join(", ")}${low(love["touch"]) ? ", rather than physical affection," : ""} gives connection a more specific interpersonal meaning.`,
      );
    else if (low(love["touch"]))
      dynamics.push(
        "Lower preference for physical affection distinguishes connection from physical proximity.",
      );
    else
      dynamics.push(
        "Your love-style results invite attention to how affection is communicated rather than assuming one universal expression of care.",
      );
  }
  if (dark && typeof dark["machiavellianism"] === "number") {
    closing.push(
      high(dark["machiavellianism"]) &&
        (high(p.hexaco?.["H"]) || isBand(p, "Agreeableness", "high"))
        ? "Elevated Machiavellianism alongside cooperative or fairness-oriented traits highlights a tension between interpersonal strategy and stated values."
        : high(dark["machiavellianism"])
          ? "Elevated Machiavellianism makes the use of interpersonal strategy and its consequences for trust worth examining."
          : "Your Dark Triad results provide a lens on interpersonal strategy without defining your motives or character.",
    );
  }
  if (aq && typeof aq["overall"] === "number") {
    closing.push(
      low(aq["overall"]) && high(aq["social"])
        ? "Reported social difficulty despite fewer overall autism-related traits distinguishes social effort from a broad trait pattern."
        : high(aq["overall"])
          ? "Elevated autism-related traits invite reflection on social and sensory demands without establishing a clinical explanation."
          : "Your autism-related trait results provide context for everyday social and cognitive preferences.",
    );
  }
  if (adhd && typeof adhd["inattention"] === "number") {
    closing.push(
      low(adhd["inattention"]) && isBand(p, "Conscientiousness", "high")
        ? "Lower reported inattention complements the emphasis on follow-through."
        : high(adhd["inattention"])
          ? "Reported attention difficulties make manageable steps and realistic task demands especially relevant."
          : "Reported attention patterns offer a practical lens on task demands.",
    );
  }
  if (resilience && typeof resilience["resilience"] === "number") {
    closing.push(
      high(resilience["resilience"])
        ? "Reported resilience offers a resource for adapting when circumstances change."
        : "Your resilience result makes recovery resources and sustainable demands worth prioritizing.",
    );
  }
  if (p.hexaco && typeof p.hexaco["C"] === "number" && !p.bands.Conscientiousness)
    dynamics.push(
      high(p.hexaco["C"])
        ? "Higher HEXACO Conscientiousness emphasizes careful follow-through."
        : "HEXACO Conscientiousness provides a lens on everyday organization.",
    );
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
  // Prioritize paired observations, but retain standalone reflections when no pair is available.
  const wave: string[] = [];
  const social = results["social-anxiety-traits"];
  const compassion = results["self-compassion"];
  const alex = results["alexithymia"];
  const flexibility = results["psychological-flexibility"];
  const schemas = results["maladaptive-schemas"];
  const defenses = results["defense-mechanisms"];
  if (high(social?.["overall"]) && low(alex?.["overall"]) && low(compassion?.["overall"]))
    wave.push(
      "Reported ease with recognizing and describing emotions coexists with social apprehension and lower self-compassion. Emotional awareness, comfort with interpersonal evaluation and kindness toward oneself are distinct capacities; understanding a feeling does not necessarily make it easier to tolerate.",
    );
  if (high(social?.["evaluation"]) && high(rs?.["expectancy"]))
    wave.push(
      "Concern about social evaluation and anticipated rejection overlap in their focus on interpersonal outcomes; they are not independent confirmation of a disorder.",
    );
  else if (high(social?.["overall"]) && isBand(p, "Extraversion", "low"))
    wave.push(
      "Reported social anxiety and low Extraversion distinguish apprehension about evaluation from a preference for less social stimulation.",
    );
  if (high(compassion?.["judgment"]) && high(perfectionism?.["doubts"]))
    wave.push(
      "Self-judgment alongside doubts about completed work invites reflection on whether demanding standards leave room for mistakes and repair.",
    );
  if (high(alex?.["identifying"]) && high(ei?.["managing"]))
    wave.push(
      "Difficulty identifying feelings alongside strong perceived emotional management distinguishes recognizing an emotion from responding to it.",
    );
  if (high(iu?.["paralysis"]) && high(flexibility?.["action"]))
    wave.push(
      "Uncertainty-related hesitation alongside reported values-guided action suggests exploring when meaningful action remains possible despite unresolved questions.",
    );
  else if (high(iu?.["paralysis"]) && low(flexibility?.["action"]))
    wave.push(
      "Uncertainty-related hesitation and lower reported values-guided action make small, meaningful steps under incomplete certainty worth exploring.",
    );
  if (high(schemas?.["abandonment"]) && p.attachment?.style === "Fearful-Avoidant")
    wave.push(
      "Expectations of relationship instability sit alongside the reported tension between closeness and distance; neither establishes the origin of the other.",
    );
  if (high(schemas?.["mistrust"]) && high(defenses?.["isolation_affect"]))
    wave.push(
      "Reported mistrust and separation of emotional experience from factual recollection invite reflection on interpersonal safety and emotional processing without inferring unconscious motives.",
    );
  if (high(schemas?.["standards"]) && high(compassion?.["kindness"]))
    wave.push(
      "Demanding standards and reported self-kindness can coexist; consider when ambition remains supportive rather than costly.",
    );
  const standalone: string[] = [];
  if (typeof social?.["overall"] === "number")
    standalone.push(
      high(social["overall"])
        ? "Reported social apprehension makes the distinction between desired connection and feared evaluation worth exploring."
        : "Your social anxiety reflection describes reported apprehension across social situations, separately from social preference.",
    );
  if (typeof compassion?.["overall"] === "number")
    standalone.push(
      high(compassion["overall"])
        ? "Reported self-compassion offers a potential resource when responding to mistakes and distress."
        : "Your self-compassion reflection invites attention to how you respond to personal difficulty.",
    );
  if (typeof alex?.["overall"] === "number")
    standalone.push(
      high(alex["overall"])
        ? "Reported difficulty identifying or describing emotions makes emotional clarity worth exploring, without implying reduced empathy."
        : "Your alexithymia reflection describes emotional recognition and expression preferences, not empathy or character.",
    );
  if (typeof flexibility?.["overall"] === "number")
    standalone.push(
      high(flexibility["overall"])
        ? "Reported psychological flexibility highlights openness to experience and action guided by personal values."
        : "Your flexibility reflection invites attention to the relationship between difficult experiences and chosen action.",
    );
  if (schemas && Object.values(schemas).some(Number.isFinite))
    standalone.push(
      "Your schema reflection offers a lens on recurring expectations, without establishing their developmental origins.",
    );
  if (defenses && Object.values(defenses).some(Number.isFinite))
    standalone.push(
      "Your defense reflection describes endorsed protective patterns, not verified unconscious processes.",
    );

  const dimensionalScores = results["dimensional-personality-style"];

  if (dimensionalScores) {
    const profile = dimensionalPersonalityProfile(dimensionalScores);

    core.push(dimensionalRead(profile));

    const elevated = (key: string) =>
      profile.domains.some((domain) => domain.key === key && domain.mean >= 1.5);

    if (elevated("negativeAffectivity") && isBand(p, "Neuroticism", "high"))
      wave.unshift(
        "Negative Affectivity and higher Big Five Neuroticism converge around reported emotional sensitivity and distress reactivity. These overlapping constructs describe related tendencies rather than independent clinical findings.",
      );

    if (elevated("detachment") && isBand(p, "Extraversion", "low"))
      wave.unshift(
        "Elevated Detachment alongside lower Extraversion highlights the distinction between ordinary introversion and reported interpersonal withdrawal or reduced enjoyment.",
      );

    if (elevated("detachment") && high(schemas?.["isolation"]))
      wave.unshift(
        "Detachment and social isolation schemas converge around interpersonal distance and expectations of disconnection. These results distinguish behavioral withdrawal from beliefs about belonging.",
      );

    if (elevated("antagonism") && isBand(p, "Agreeableness", "low"))
      wave.unshift(
        "Elevated Antagonism alongside lower Agreeableness provides two perspectives on interpersonal friction, distinguishing ordinary differences in cooperation from more maladaptive interpersonal tendencies.",
      );

    if (elevated("disinhibition") && isBand(p, "Conscientiousness", "low"))
      wave.unshift(
        "Disinhibition and lower Conscientiousness converge around reported difficulties with planning, impulse regulation and consistent follow-through.",
      );
  }

  const selectedWave = [...wave, ...standalone].slice(0, 2);
  if (selectedWave.length) {
    dynamics.unshift(selectedWave[0]!);
    if (selectedWave.length > 1) closing.unshift(selectedWave[1]!);
  }
  const evolutionary = p.person.evolutionary;
  if (evolutionary) {
    const elevated = (id: string) => (evolutionary.personality[id] ?? 0) >= 60;
    const observations: string[] = [];
    if (elevated("aloof") && elevated("reticent"))
      observations.push(
        "Detachment and apprehension invite distinguishing preferred solitude from feared evaluation" +
          (isBand(p, "Extraversion", "low") ? ", alongside low reported Extraversion" : "") +
          (p.attachment?.style === "Fearful-Avoidant"
            ? " and the reported tension between closeness and distance"
            : "") +
          ".",
      );
    if (elevated("aloof") && isBand(p, "Extraversion", "high"))
      observations.push(
        "Detachment alongside high Extraversion invites distinguishing social activity from emotional closeness.",
      );
    if (elevated("reticent") && (high(social?.["overall"]) || high(rs?.["expectancy"])))
      observations.push(
        "Apprehension and reported social or rejection concerns overlap without establishing a disorder.",
      );
    if (elevated("vigilant") && high(iu?.["predictability"]))
      observations.push(
        "Guardedness and desire for predictability invite reflection on expectations of safety under uncertainty.",
      );
    if (
      elevated("conscientious") &&
      (high(perfectionism?.["doubts"]) || isBand(p, "Conscientiousness", "low"))
    )
      observations.push(
        "Order-driven tendencies alongside doubts or lower follow-through distinguish wanting structure from sustaining it.",
      );
    if (
      (elevated("self_sacrificing") || elevated("accommodating")) &&
      (low(compassion?.["overall"]) || isBand(p, "Agreeableness", "high"))
    )
      observations.push(
        "Accommodation or self-sacrifice alongside reported cooperation or lower self-compassion invites reflection on reciprocity and boundaries.",
      );
    if (elevated("volatile") && (high(ei?.["understanding"]) || high(flexibility?.["action"])))
      observations.push(
        "Reported emotional reactivity can coexist with emotional understanding or values-guided action.",
      );
    if (elevated("expressive") && elevated("reticent"))
      observations.push(
        "Approval-seeking and apprehension can coexist; wanting recognition differs from feeling comfortable receiving attention.",
      );
    if (elevated("autonomous") && elevated("accommodating"))
      observations.push(
        "Autonomy and accommodation invite exploring when independence or cooperation takes priority.",
      );
    if (elevated("dominant") && elevated("oppositional"))
      observations.push(
        "Combative and resentful tendencies invite distinguishing direct disagreement from indirect expressions of frustration.",
      );
    if (elevated("pessimistic") && elevated("ebullient"))
      observations.push("Anticipation of setbacks and high drive can coexist across situations.");
    if (elevated("self_assured") && elevated("self_sacrificing"))
      observations.push(
        "Status-focused and self-sacrificing tendencies invite reflection on recognition and reciprocity.",
      );
    if (elevated("unconventional") && isBand(p, "Openness", "high"))
      observations.push(
        "Unconventional perspectives and reported Openness overlap in exploration of unfamiliar ideas.",
      );
    core.unshift(
      evolutionary.flagged
        ? "Evolutionary inventory response-quality indicators warrant caution; its patterns are not used for cross-assessment conclusions. Its reference scores are hypothetical, not population norms."
        : "Evolutionary reflection: " +
            (observations[0] ?? "Personality styles offer an additional exploratory lens.") +
            " Its reference scores are hypothetical, not population norms.",
    );
    if (!evolutionary.flagged) {
      const axisLabels: Record<string, [string, string]> = {
        pleasure_pain: ["pain avoidance", "pleasure seeking"],
        active_passive: ["passive orientation", "active orientation"],
        self_other: ["other orientation", "self orientation"],
      };
      const axes = Object.entries(evolutionary.polarities)
        .filter(([id, v]) => Object.hasOwn(axisLabels, id) && Number.isFinite(v))
        .sort((a, b) => Math.abs(b[1]) - Math.abs(a[1]));
      const axis = axes[0];
      const labels = axis && axisLabels[axis[0]];
      const polarity =
        axis && labels && Math.abs(axis[1]) >= 5
          ? "The largest exploratory polarity contrast favors " +
            labels[axis[1] > 0 ? 1 : 0] +
            "; this is a relative comparison, not a validated classification."
          : "Small polarity contrasts do not establish psychological flexibility.";
      dynamics.unshift([observations[1], polarity].filter(Boolean).join(" "));
      if (Object.values(evolutionary.distress).some((v) => v >= 60))
        closing.unshift(
          "Recent relative distress in the evolutionary inventory describes the past two weeks at assessment completion, not enduring personality or a diagnosis.",
        );
    }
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
      "A useful direction is to translate reflection into action, making room for flexibility rather than treating every preference as a requirement.",
    );
  const reflectionDomains = [
    "perceptual-inkblot",
    "alexithymia",
    "self-compassion",
    "social-anxiety-traits",
    "psychological-flexibility",
    "maladaptive-schemas",
    "resilience",
    "locus-of-control-agency",
  ].filter((slug) => Boolean(results[slug])).length;

  if (reflectionDomains >= 3 && !evolutionary) {
    const visual = inkblot ? perceptualProfile(inkblot) : undefined;
    const alex = results["alexithymia"];
    const compassion = results["self-compassion"];
    const social = results["social-anxiety-traits"];
    const schemas = results["maladaptive-schemas"];
    const flexibility = results["psychological-flexibility"];
    const resilience = results["resilience"];

    const perception: string[] = [];
    const emotion: string[] = [];
    const direction: string[] = [];

    if (visual && visual.S >= 8) {
      perception.push(
        "In ambiguous images, you look beyond the obvious foreground, giving the surrounding context an important role in how an impression takes shape.",
      );
    } else if (inkblot && hasPerceptualCoverage(inkblot, "holistic")) {
      if (high(inkblot["holistic"])) {
        perception.push(
          "Your visual responses favor an organizing overview, bringing separate elements into a larger frame of reference.",
        );
      } else if (low(inkblot["holistic"])) {
        perception.push(
          "Your visual responses favor specific observations as the building blocks of a broader interpretation.",
        );
      }
    }

    if (inkblot && hasPerceptualCoverage(inkblot, "structural")) {
      if (high(inkblot["structural"])) {
        perception.push(
          "Concrete visual anchors give that exploration a defined point of reference.",
        );
      } else if (low(inkblot["structural"])) {
        perception.push(
          "Sensory character provides an organizing context beyond literal identification.",
        );
      }
    }

    if (!perception.length && p.mbti) {
      perception.push(
        isL(p, "N")
          ? "Your reported cognitive preferences place emphasis on possibilities and the relationships between ideas."
          : "Your reported cognitive preferences place emphasis on concrete experience and directly available information.",
      );
    }

    if (!perception.length) {
      perception.push(
        "The available assessments offer a clearer picture of your emotional and behavioral responses than of your perceptual preferences.",
      );
    }

    if (low(alex?.["identifying"]) && high(compassion?.["overidentification"])) {
      emotion.push(
        "A central tension in your profile lies between emotional insight and emotional regulation. Understanding an experience does not necessarily make it easier to maintain perspective while living through it.",
      );
    } else if (low(alex?.["identifying"])) {
      emotion.push(
        "Access to your emotional experience provides a useful foundation for understanding your reactions and communicating your needs.",
      );
    } else if (high(alex?.["identifying"])) {
      emotion.push(
        "Emotional understanding begins with making sense of experiences that are not always easy to identify or name.",
      );
    }

    if (high(schemas?.["inhibition"]) || high(social?.["avoidance"])) {
      emotion.push(
        "Protective responses can create distance between what you experience privately and what you feel comfortable sharing or pursuing.",
      );
    } else if (high(compassion?.["judgment"])) {
      emotion.push(
        "The way you respond to your own difficulties deserves as much attention as the difficulties themselves.",
      );
    }

    if (!emotion.length && high(resilience?.["resilience"])) {
      emotion.push(
        "Your reported recovery resources offer a foundation for navigating setbacks without allowing them to define the larger experience.",
      );
    }

    if (!emotion.length) {
      emotion.push(
        "The emotional findings are best understood together, with attention to how different situations influence the responses you report.",
      );
    }

    if (high(flexibility?.["values"])) {
      direction.push(
        "Your personal values offer a compass for choosing which experiences and commitments deserve your energy.",
      );

      if (high(flexibility?.["action"])) {
        direction.push(
          "Continue strengthening the connection between those priorities and the actions that already express them.",
        );
      } else if (typeof flexibility?.["action"] === "number") {
        direction.push(
          "The next opportunity is to turn that direction into manageable commitments, allowing meaningful progress without requiring ideal conditions.",
        );
      }
    } else {
      direction.push(
        "Use these findings to identify a personally meaningful direction and translate it into small, observable changes in everyday life.",
      );
    }

    if (low(resilience?.["resilience"])) {
      direction.push(
        "Build in room for recovery so that progress remains sustainable rather than becoming another source of pressure.",
      );
    }

    if (dimensionalScores) {
      const profile = dimensionalPersonalityProfile(dimensionalScores);
      emotion.push(dimensionalRead(profile));

      const detachment = profile.domains.find((domain) => domain.key === "detachment");

      const negativeAffectivity = profile.domains.find(
        (domain) => domain.key === "negativeAffectivity",
      );

      if (
        detachment &&
        detachment.mean >= 1.5 &&
        (high(social?.["avoidance"]) || high(schemas?.["isolation"]))
      ) {
        emotion.push(
          "Elevated Detachment converges with your reported social avoidance or expectations of disconnection, distinguishing interpersonal withdrawal from ordinary introversion.",
        );
      } else if (
        negativeAffectivity &&
        negativeAffectivity.mean >= 1.5 &&
        high(compassion?.["overidentification"])
      ) {
        emotion.push(
          "Elevated Negative Affectivity and overidentification with distress converge around emotional intensity and difficulty maintaining perspective.",
        );
      }
    }

    // Separate supplemental emotional and relational lenses from the
    // core emotion paragraph without changing their wording or order.
    const lenses: string[] = [];
    if (narcissisticRead) lenses.push(narcissisticRead);
    if (fluxRead) lenses.push(fluxRead);
    if (schemaModesRead) lenses.push(schemaModesRead);
    lenses.push(...experientialReads);
    if (psy5Read) lenses.push(psy5Read);
    if (psychopathyRead) lenses.push(psychopathyRead);
    if (strategyRead) lenses.push(strategyRead);
    if (relational) lenses.push(relational);
    if (symbolic) perception.push(symbolic);
    if (agency) direction.push(agency.motivation, ...agency.connections.slice(0, 2));

    const groups =
      lenses.length > 1
        ? [perception, emotion, lenses, direction]
        : [perception, [...emotion, ...lenses], direction];
    return groups.map((paragraph) => paragraph.join(" ")).join("\n\n");
  }

  // Retain the existing selective narrative for smaller profiles.
  const paragraphs = [core, dynamics, closing];
  const count = () => [...paragraphs.flat(), boundary].join(" ").split(/\s+/).length;
  while (count() > 280) {
    const longest = paragraphs.reduce((a, b) => (a.length > b.length ? a : b));
    if (longest.length <= 1) break;
    const protectedFirst =
      (longest === core && Boolean(evolutionary)) ||
      (longest === closing && Boolean(evolutionary)) ||
      (longest === dynamics &&
        (selectedWave.length > 0 || Boolean(evolutionary && !evolutionary.flagged))) ||
      (longest === closing && selectedWave.length > 1);
    const index = longest.length - 2;
    if (protectedFirst && index === 0) longest.splice(1, 1);
    else longest.splice(index, 1);
  }
  const lenses: string[] = [];
  if (narcissisticRead) lenses.push(narcissisticRead);
  if (fluxRead) lenses.push(fluxRead);
  if (schemaModesRead) lenses.push(schemaModesRead);
  lenses.push(...experientialReads);
  if (psy5Read) lenses.push(psy5Read);
  if (psychopathyRead) lenses.push(psychopathyRead);
  if (strategyRead) lenses.push(strategyRead);
  if (relational) lenses.push(relational);
  if (symbolic) lenses.push(symbolic);
  if (agency) lenses.push(agency.motivation, ...agency.connections.slice(0, 2));

  // Keep sparse profiles at three paragraphs. Richer profiles get a
  // fourth for supplemental lenses; the original sentences stay in order.
  const groups =
    lenses.length > 1
      ? [core, dynamics, lenses, [...closing, boundary]]
      : [core, [...dynamics, ...lenses], [...closing, boundary]];
  return groups.map((paragraph) => paragraph.join(" ")).join("\n\n");
}
