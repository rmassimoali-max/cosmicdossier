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
      strengths.push("A form-oriented approach to organizing ambiguous visual information.");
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
    blind.push(
      "Overidentification with distress can narrow attention to the immediate emotional experience.",
    );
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
    blind.push("A strongly self-critical response to personal setbacks.");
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
    blind.push(
      "Avoidance can restrict opportunities to test expectations against actual interpersonal experiences.",
    );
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
    blind.push("Restricting emotional expression even when feelings are understood.");
  }

  if (high(schemas?.["isolation"]))
    blind.push("Recurring expectations of social disconnection or not belonging.");

  if (high(schemas?.["negativity"]))
    stress.push(
      "Anticipation of unfavorable outcomes adds another layer to your experience of uncertainty.",
    );

  if (high(flexibility?.["values"])) {
    motivation.push(
      "Personal values provide a clear reference point for deciding what matters and which directions deserve your effort.",
    );
    strengths.push("Strong reported clarity about personal values.");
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
