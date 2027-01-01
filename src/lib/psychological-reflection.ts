import { experientialReflection } from "./experiential-reflection";
import { agencyReflection } from "./agency-reflection";
import { psychopathyReflection } from "./psychopathy-reflection";
import { emotionalIdentityFluxFromScores } from "./tests/emotional-identity-flux";
import { narcissisticDynamicsFromScores } from "./tests/narcissistic-dynamics";
import { dimensionalPersonalityProfile } from "./tests/dimensional-personality-style";
import type { Profile } from "./profile";
import { perceptualProfile, hasPerceptualCoverage } from "./tests/perceptual-inkblot";

export function psychologicalReflection(p: Profile) {
  const results = p.assessmentResults ?? {};
  const alex = results["alexithymia"];
  const compassion = results["self-compassion"];
  const social = results["social-anxiety-traits"];
  const flexibility = results["psychological-flexibility"];
  const schemas = results["maladaptive-schemas"];
  const resilience = results["resilience"];
  const ink = results["perceptual-inkblot"];
  const visual = ink ? perceptualProfile(ink) : undefined;

  const high = (v: number | undefined) => typeof v === "number" && v >= 66;
  const low = (v: number | undefined) => typeof v === "number" && v <= 35;

  const cognitive: string[] = [];
  const emotional: string[] = [];
  const motivation: string[] = [];
  const stress: string[] = [];
  const strengths: string[] = [];
  const blind: string[] = [];
  const career: string[] = [];
  const growth: string[] = [];
  const connections: string[] = [];

  const agency = agencyReflection(p);
  if (agency) {
    motivation.push(agency.motivation);
    strengths.push(agency.orientation.strength);
    blind.push(agency.orientation.blindSpot);
    growth.push(agency.orientation.leverage);
    connections.push(...agency.connections);
  }

  const experiential = experientialReflection(p);
  if (experiential.dissociation) {
    emotional.push(experiential.dissociation.takeaways.emotional);
    growth.push(...experiential.dissociation.profile.prompts.map((prompt) => prompt.text));
  }
  if (experiential.codependency) {
    emotional.push(experiential.codependency.takeaways.emotional);
    growth.push(...experiential.codependency.profile.prompts.map((prompt) => prompt.text));
  }
  connections.push(...experiential.connections);

  const psychopathy = psychopathyReflection(p);

  if (psychopathy) {
    emotional.push(psychopathy.emotional);
    if (psychopathy.stress) stress.push(psychopathy.stress);
  }

  if (visual && visual.S >= 8) {
    cognitive.push(
      "Your visual attention concentrates on negative space and surrounding context rather than the most obvious foreground features.",
    );
    strengths.push("Attention to overlooked context and alternative visual perspectives.");
    career.push(
      "Tasks involving visual analysis or identifying overlooked information offer a way to explore this perceptual preference.",
    );
  }

  if (ink && hasPerceptualCoverage(ink, "structural")) {
    if (high(ink["structural"])) {
      cognitive.push("Recognizable form anchors your interpretation of ambiguous images.");
      strengths.push("Form-oriented organization of ambiguous visual information");
      career.push(
        "Clear specifications and observable evidence offer useful conditions for exploring your form-oriented approach.",
      );
    } else if (low(ink["structural"])) {
      cognitive.push(
        "Atmosphere and sensory character take precedence over recognizable form in your qualifying visual selections.",
      );
      career.push(
        "Explore tasks that make use of sensitivity to visual atmosphere and presentation.",
      );
    }
  }

  if (ink && hasPerceptualCoverage(ink, "holistic")) {
    if (high(ink["holistic"])) strengths.push("Attention to unified visual compositions.");
    else if (low(ink["holistic"])) strengths.push("Attention to individual visual details.");
  }

  if (low(alex?.["identifying"])) {
    emotional.push(
      "Recognizing your own emotional states is a relative strength in your self-report.",
    );
    strengths.push("Reported ease in identifying emotions.");
  } else if (high(alex?.["identifying"])) {
    emotional.push("Identifying what you are feeling presents a recurring difficulty.");
    growth.push(
      "Practice distinguishing bodily sensations, emotions and interpretations before responding.",
    );
  }

  if (low(alex?.["describing"]))
    emotional.push("You report relatively little difficulty putting feelings into words.");
  else if (high(alex?.["describing"]))
    emotional.push("Translating emotional experience into language requires additional effort.");

  if (high(compassion?.["overidentification"])) {
    emotional.push(
      "Distressing experiences can occupy a disproportionate share of your attention.",
    );
    blind.push("Overidentification with distress");
    growth.push(
      "Practice observing difficult feelings without allowing them to define the entire situation.",
    );
  }

  if (low(compassion?.["mindfulness"]))
    emotional.push(
      "Maintaining a balanced perspective during personal difficulty is less accessible than emotional recognition alone.",
    );

  if (high(compassion?.["mindfulness"]))
    strengths.push("Reported ability to maintain perspective during distress.");

  if (high(compassion?.["judgment"])) {
    stress.push("Under strain, self-judgment adds an internal burden to the original difficulty.");
    blind.push("Self-critical responses to personal setbacks");
  }

  if (high(compassion?.["isolation"]))
    stress.push(
      "Personal difficulty is accompanied by a stronger sense of being alone in the experience.",
    );

  if (low(resilience?.["resilience"])) {
    stress.push(
      "Recovery after setbacks is a reported challenge, making sustainable demands and recovery time particularly important.",
    );
    career.push(
      "Consider workload predictability, recovery time and manageable demands when evaluating work environments.",
    );
  } else if (high(resilience?.["resilience"])) {
    stress.push("Your reported resilience provides a resource for recovering from setbacks.");
    strengths.push("Reported capacity to recover after adversity.");
  }

  if (high(social?.["avoidance"])) {
    stress.push(
      "Avoiding socially demanding situations is a prominent response to interpersonal discomfort.",
    );
    blind.push("Avoidance of potentially corrective interpersonal experiences");
    career.push(
      "Evaluate the amount of public performance, spontaneous interaction and interpersonal evaluation a role requires.",
    );
  }

  if (high(social?.["evaluation"]))
    stress.push("Concern about how others evaluate you adds pressure to interpersonal situations.");

  if (high(schemas?.["inhibition"])) {
    emotional.push(
      "Emotional inhibition is prominent in your endorsed schema patterns, distinguishing private emotional experience from outward expression.",
    );
    blind.push("Restricted emotional expression");
  }

  if (high(schemas?.["isolation"])) blind.push("Expectations of social disconnection");

  if (high(schemas?.["negativity"]))
    stress.push(
      "Anticipation of unfavorable outcomes adds another layer to your experience of uncertainty.",
    );

  if (high(flexibility?.["values"])) {
    motivation.push(
      "Personal values provide a clear reference point for deciding what matters and which directions deserve your effort.",
    );
    strengths.push("Clarity of personal values");
    career.push(
      "Prioritize work whose purpose and everyday responsibilities align with your personal values.",
    );
  }

  if (high(flexibility?.["action"]))
    motivation.push("You report a capacity to translate personal values into committed action.");
  else if (low(flexibility?.["action"]))
    growth.push(
      "Translate important values into small, concrete commitments rather than waiting for ideal conditions.",
    );

  if (
    high(flexibility?.["values"]) &&
    !high(flexibility?.["action"]) &&
    typeof flexibility?.["action"] === "number"
  )
    motivation.push(
      "Your clarity about what matters exceeds your reported consistency in acting on those priorities.",
    );

  if (low(flexibility?.["acceptance"]))
    growth.push(
      "Make room for uncomfortable experiences while continuing to pursue meaningful activities.",
    );

  if (low(alex?.["identifying"]) && high(compassion?.["overidentification"]))
    connections.push(
      "Emotional awareness and emotional regulation diverge in your results: recognizing feelings comes more readily than maintaining distance from distress.",
    );

  if (low(alex?.["describing"]) && high(schemas?.["inhibition"]))
    connections.push(
      "Ease in describing emotions coexists with emotional inhibition. Knowing how to express a feeling and choosing to reveal it are distinct processes.",
    );

  if (high(social?.["avoidance"]) && high(schemas?.["isolation"]))
    connections.push(
      "Social avoidance and expectations of disconnection converge around interpersonal participation. Avoidance can limit opportunities for experiences that challenge those expectations.",
    );

  if (low(resilience?.["resilience"]) && high(compassion?.["judgment"]))
    connections.push(
      "Lower reported resilience and elevated self-judgment place both recovery and the internal response to setbacks among your important growth priorities.",
    );

  if (high(flexibility?.["values"]) && high(social?.["avoidance"]))
    connections.push(
      "Strong values clarity coexists with social avoidance, highlighting the distinction between knowing which experiences matter and feeling comfortable pursuing them.",
    );

  const fluxScores = results["emotional-identity-flux"];

  if (fluxScores) {
    let flux: ReturnType<typeof emotionalIdentityFluxFromScores> | undefined;

    try {
      flux = emotionalIdentityFluxFromScores(fluxScores);
    } catch {
      // Ignore incompatible historical snapshots.
    }

    if (flux) {
      const elevated = (key: string) =>
        flux.dimensions.some((dimension) => dimension.key === key && dimension.mean >= 3.25);

      if (elevated("affective")) {
        emotional.push(
          "Your responses indicate elevated emotional intensity and fluctuations in emotional experience.",
        );
        growth.push("Distinguish emotional intensity from the urgency of responding to it.");
      }

      if (elevated("identity")) {
        motivation.push(
          "Your reported sense of identity and personal direction may fluctuate across emotional and interpersonal contexts.",
        );
        growth.push(
          "Identify personal values and commitments that remain meaningful across changing emotional states.",
        );
      }

      if (elevated("splitting")) {
        blind.push(
          "All-or-nothing interpersonal evaluations during emotionally charged experiences.",
        );
        growth.push(
          "Practice holding positive and negative qualities of the same person in awareness simultaneously.",
        );
      }

      if (elevated("abandonment")) {
        stress.push(
          "Perceived threats to interpersonal connection are a prominent source of reported emotional strain.",
        );
        growth.push(
          "Distinguish observable relationship changes from anticipated rejection or abandonment.",
        );
      }

      if (flux.isPervasive) {
        emotional.push(
          "Elevated flux spans several dimensions of your self-report rather than remaining confined to one area.",
        );
      }

      if (elevated("affective") && high(compassion?.["overidentification"])) {
        connections.push(
          "Affective flux and overidentification with distress converge around emotional intensity and difficulty maintaining perspective during distress.",
        );
      }

      if (elevated("abandonment") && high(results["rejection-sensitivity"]?.["overall"])) {
        connections.push(
          "Abandonment sensitivity and rejection sensitivity offer related perspectives on anticipated threats to interpersonal connection.",
        );
      }

      if (elevated("abandonment") && p.attachment) {
        connections.push(
          "Abandonment sensitivity and your attachment result offer distinct perspectives on perceived relational security.",
        );
      }

      if (elevated("splitting") && results["defense-mechanisms"]) {
        connections.push(
          "Relational polarization and your defense mechanism results provide separate perspectives on responses to interpersonal distress.",
        );
      }
    }
  }

  const narcissisticScores = results["narcissistic-dynamics"];

  if (narcissisticScores) {
    let narcissistic: ReturnType<typeof narcissisticDynamicsFromScores> | undefined;

    try {
      narcissistic = narcissisticDynamicsFromScores(narcissisticScores);
    } catch {
      // Ignore incompatible historical snapshots.
    }

    if (narcissistic) {
      const elevated = (key: string) =>
        narcissistic.subtypes.some((subtype) => subtype.key === key && subtype.mean >= 3.25);

      const dark = results["dark-triad"];
      const defenses = results["defense-mechanisms"];

      if (elevated("grandiose")) {
        motivation.push(
          "Recognition and personal distinction occupy a prominent position in your reported self-esteem regulation.",
        );
        growth.push(
          "Examine which sources of personal worth remain meaningful without external recognition.",
        );
      }

      if (elevated("vulnerable")) {
        emotional.push(
          "Your responses place sensitivity to evaluation and protection of personal worth among your prominent emotional themes.",
        );
        growth.push(
          "Distinguish criticism of a particular action from a judgment of your overall worth.",
        );
      }

      if (elevated("communal")) {
        motivation.push(
          "Recognition for helpfulness and moral contribution features prominently in your reported motivation.",
        );
        growth.push(
          "Reflect on the distinction between freely chosen generosity and helping that depends on acknowledgment.",
        );
      }

      if (narcissistic.isMixed) {
        emotional.push(
          "Multiple self-esteem regulation pathways are co-elevated in your responses, rather than forming a single dominant pattern.",
        );
      }

      if (
        (elevated("grandiose") || elevated("vulnerable")) &&
        typeof dark?.["narcissism"] === "number"
      ) {
        connections.push(
          high(dark["narcissism"])
            ? "Dark Triad narcissism and elevated narcissistic dynamics provide overlapping perspectives on self-enhancement and personal significance."
            : "Your subtype elevations and less pronounced Dark Triad narcissism distinguish self-esteem regulation from broader narcissistic trait endorsement.",
        );
      }

      if (elevated("vulnerable") && p.attachment) {
        connections.push(
          "Read your vulnerable narcissistic dynamics alongside your attachment result to distinguish sensitivity to personal evaluation from expectations of relational security.",
        );
      }

      if (elevated("vulnerable") && high(defenses?.["immature"])) {
        connections.push(
          "Elevated vulnerable dynamics and endorsement of immature defenses invite reflection on how self-image is protected during emotional strain. These inventories do not establish a shared cause.",
        );
      }

      if (elevated("communal") && p.attachment) {
        connections.push(
          "Your communal dynamics and attachment result offer distinct perspectives on recognition through contribution and the maintenance of interpersonal connection.",
        );
      }
    }
  }

  const dimensionalScores = results["dimensional-personality-style"];

  if (dimensionalScores) {
    let dimensional: ReturnType<typeof dimensionalPersonalityProfile> | undefined;

    try {
      dimensional = dimensionalPersonalityProfile(dimensionalScores);
    } catch {
      // Ignore incompatible historical snapshots.
    }

    if (dimensional) {
      const mean = (key: string) => dimensional.domains.find((domain) => domain.key === key)?.mean;

      const elevated = (key: string) => (mean(key) ?? -1) >= 1.5;
      const baseline = (key: string) => {
        const value = mean(key);
        return value !== undefined && value < 0.8;
      };

      if (narcissisticScores) {
        try {
          const profile = narcissisticDynamicsFromScores(narcissisticScores);
          const subtypeElevated = (key: string) =>
            profile.subtypes.some((entry) => entry.key === key && entry.mean >= 3.25);

          if (subtypeElevated("vulnerable") && elevated("negativeAffectivity")) {
            connections.push(
              "Vulnerable narcissistic dynamics and dimensional negative affectivity distinguish sensitivity to personal evaluation from broader emotional reactivity.",
            );
          }

          if (subtypeElevated("grandiose") && elevated("antagonism")) {
            connections.push(
              "Grandiose self-esteem regulation and dimensional antagonism offer complementary perspectives on personal distinction, interpersonal influence and reciprocity.",
            );
          }

          if (subtypeElevated("vulnerable") && elevated("detachment")) {
            connections.push(
              "Vulnerable dynamics coexist with dimensional detachment, inviting reflection on the distinction between recognition needs and interpersonal distance.",
            );
          }
        } catch {
          // Ignore incompatible historical snapshots.
        }
      }

      if (elevated("negativeAffectivity")) {
        emotional.push(
          "Your dimensional responses indicate elevated negative emotional reactivity and sensitivity to distress.",
        );
        growth.push(
          "Distinguish the intensity of an emotional response from the urgency of acting on it.",
        );
      }

      if (elevated("detachment")) {
        emotional.push(
          "Your dimensional responses indicate a pronounced preference for interpersonal distance and reduced emotional engagement.",
        );
        growth.push(
          "Distinguish restorative solitude from withdrawal that limits personally meaningful relationships.",
        );
      }

      if (elevated("antagonism")) {
        blind.push("Elevated antagonistic tendencies in your dimensional self-report.");
        growth.push(
          "Examine how personal goals interact with reciprocity and the perspectives of others.",
        );
      }

      if (elevated("disinhibition")) {
        stress.push(
          "Your dimensional responses indicate difficulty maintaining behavioral restraint and consistent follow-through.",
        );
        growth.push(
          "Use structured routines and deliberate decision points to support longer-term intentions.",
        );
      }

      if (baseline("disinhibition")) {
        strengths.push("Low endorsement of disinhibited personality tendencies.");
      }

      if (baseline("antagonism")) {
        strengths.push("Low endorsement of antagonistic personality tendencies.");
      }

      if (elevated("psychoticism")) {
        cognitive.push(
          "Your dimensional responses indicate elevated endorsement of unusual beliefs, experiences or perceptual tendencies.",
        );
      }

      if (elevated("detachment") && (high(social?.["avoidance"]) || high(schemas?.["isolation"]))) {
        connections.push(
          "Dimensional detachment converges with reported social avoidance or expectations of isolation, highlighting interpersonal distance across related but distinct constructs.",
        );
      }

      if (elevated("negativeAffectivity") && high(compassion?.["overidentification"])) {
        connections.push(
          "Elevated negative affectivity and overidentification with distress converge around the intensity and persistence of difficult emotional experiences.",
        );
      }

      if (elevated("negativeAffectivity") && elevated("detachment")) {
        connections.push(
          "Elevated negative affectivity coexists with detachment, distinguishing the intensity of private emotional experience from interpersonal engagement.",
        );
      }

      if (elevated("negativeAffectivity") && baseline("disinhibition")) {
        connections.push(
          "Elevated emotional reactivity coexists with low disinhibition. Emotional intensity and behavioral restraint emerge as distinct aspects of your reported personality.",
        );
      }
    }
  }

  return {
    cognitive,
    emotional,
    motivation,
    stress,
    strengths,
    blind,
    career,
    growth,
    connections,
  };
}
