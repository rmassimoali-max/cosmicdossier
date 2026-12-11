import type { TestDef } from "./types";
import {
  INKBLOT_PLATES,
  INKBLOT_DISCLAIMER,
  LOCATION_CHOICES,
  DETERMINANT_CHOICES,
  PERCEPTUAL_ARCHETYPES,
  scoreInkblots,
  type PlateResponse,
} from "@/data/assessments/perceptualInkblot10";

export function inkblotResponsesToAnswers(responses: PlateResponse[]) {
  const answers: Record<string, number> = {};

  for (const response of responses) {
    answers[`ink-${response.plate}-location`] =
      LOCATION_CHOICES.findIndex((c) => c.value === response.location) + 1;

    answers[`ink-${response.plate}-determinant`] =
      DETERMINANT_CHOICES.findIndex((c) => c.value === response.determinant) + 1;
  }

  return answers;
}

export function inkblotAnswersToResponses(answers: Record<string, number>): PlateResponse[] {
  return INKBLOT_PLATES.map((plate) => {
    const location = LOCATION_CHOICES[(answers[`ink-${plate.id}-location`] ?? 0) - 1];

    const determinant = DETERMINANT_CHOICES[(answers[`ink-${plate.id}-determinant`] ?? 0) - 1];

    if (!location || !determinant) {
      throw new Error("Incomplete inkblot responses.");
    }

    return {
      plate: plate.id,
      location: location.value,
      determinant: determinant.value,
    };
  });
}

const dimensions = [
  [
    "holistic",
    "Holistic Synthesis",
    "Preference for unified silhouettes over prominent or fine details.",
  ],
  [
    "structural",
    "Structural Control",
    "Preference for recognizable form relative to color and atmosphere.",
  ],
  [
    "imaginative",
    "Imaginative Ideation",
    "Frequency of imagined movement and dynamic associations.",
  ],
  [
    "flexibility",
    "Perspective Flexibility",
    "Frequency of negative-space and texture-focused selections.",
  ],
] as const;

export function perceptualProfile(scores: Record<string, number>) {
  try {
    const responses = inkblotAnswersToResponses(scores);

    const count = (choice: string) =>
      responses.filter((r) => r.location === choice || r.determinant === choice).length;

    const W = count("W");
    const D = count("D");
    const Dd = count("Dd");
    const S = count("S");
    const F = count("F");
    const M = count("M");
    const C = count("C");
    const T = count("T");

    const ranked = [W + M, D + F, C + T, Dd + S]
      .map((score, index) => ({
        score,
        name: PERCEPTUAL_ARCHETYPES[index]!.name,
      }))
      .sort((a, b) => b.score - a.score);

    const locationLabels = {
      W: "whole-image configurations",
      D: "prominent details",
      Dd: "fine details",
      S: "negative space",
    };

    const determinantLabels = {
      F: "recognizable form",
      M: "imagined movement",
      C: "color or atmosphere",
      T: "texture or depth",
    };

    const pairs = LOCATION_CHOICES.flatMap((location) =>
      DETERMINANT_CHOICES.map((determinant) => ({
        location: locationLabels[location.value],
        determinant: determinantLabels[determinant.value],
        count: responses.filter(
          (r) => r.location === location.value && r.determinant === determinant.value,
        ).length,
      })),
    ).sort((a, b) => b.count - a.count);

    return {
      responses,
      W,
      D,
      Dd,
      S,
      F,
      M,
      C,
      T,
      ranked,
      pairs,
    };
  } catch {
    return undefined;
  }
}

export function perceptualCoverage(
  scores: Record<string, number>,
  dimension: string,
): number | undefined {
  const profile = perceptualProfile(scores);
  if (!profile) return undefined;

  if (dimension === "holistic") {
    return profile.W + profile.D + profile.Dd;
  }

  if (dimension === "structural") {
    return profile.F + profile.C;
  }

  return 10;
}

export function hasPerceptualCoverage(
  scores: Record<string, number> | undefined,
  dimension: string,
): boolean {
  if (!scores) return false;
  const coverage = perceptualCoverage(scores, dimension);
  return coverage !== undefined && coverage >= 5;
}

export function perceptualCoverageReflection(
  scores: Record<string, number>,
  dimension: string,
): string | undefined {
  if (dimension !== "holistic" && dimension !== "structural") {
    return undefined;
  }

  const profile = perceptualProfile(scores);

  if (!profile) {
    return "This earlier saved result does not retain individual selections, so the number of qualifying responses cannot be established. Interpret this relative score cautiously.";
  }

  const coverage = perceptualCoverage(scores, dimension)!;

  if (coverage === 0) {
    return "No selections qualified for this comparison. A relative preference cannot be estimated.";
  }

  if (coverage >= 5) return undefined;

  if (dimension === "holistic") {
    return `Limited response coverage: only ${coverage} of 10 selections qualified for the whole-image versus detail comparison. Whole image was selected ${profile.W} times, details ${profile.D + profile.Dd} times, and negative space ${profile.S} times. The relative score describes only qualifying selections and should not be interpreted as a consistent overall preference.`;
  }

  return `Limited response coverage: only ${coverage} of 10 selections qualified for the form versus atmosphere comparison. Recognizable form was selected ${profile.F} times, atmosphere ${profile.C} times, movement ${profile.M} times, and texture ${profile.T} times. The relative score describes only qualifying selections and should not be interpreted as a consistent overall preference.`;
}

function leadingArchetypes(scores: Record<string, number>) {
  const profile = perceptualProfile(scores);

  if (profile) {
    const highest = profile.ranked[0]!.score;

    return PERCEPTUAL_ARCHETYPES.filter((archetype) =>
      profile.ranked.some((rank) => rank.name === archetype.name && rank.score === highest),
    );
  }

  const saved = PERCEPTUAL_ARCHETYPES[scores["archetype"] ?? -1];

  return saved ? [saved] : [];
}

function perceptualNarrative(scores: Record<string, number>) {
  const profile = perceptualProfile(scores);

  if (!profile) {
    return "Your saved scores provide a starting point for exploring your perceptual preferences. The archetype and dimension reflections below remain available, although this earlier result does not contain the individual plate selections needed to reconstruct your complete perceptual fingerprint.";
  }

  const { W, D, Dd, S, F, M, C, T, ranked, pairs } = profile;

  const attention =
    W + D + Dd > 0 && W + D + Dd < 5
      ? perceptualCoverageReflection(scores, "holistic")!
      : W + D + Dd === 0
        ? "Negative space was your consistent starting point. Rather than beginning with the visible inked forms, you noticed the spaces surrounding them. Consider whether you also enjoy looking beyond the obvious features of an unfamiliar situation."
        : W > D + Dd
          ? "Your attention favored the complete composition. If this preference carries into everyday life, you may enjoy establishing an overall impression before examining the individual pieces."
          : W < D + Dd
            ? "Individual features provided your starting point more often than the complete image. You might recognize a similar preference for gathering specific observations before deciding what a situation means."
            : "Whole-image and detail-focused selections occurred equally often. Your responses suggest that both broad impressions and specific observations can provide useful starting points.";

  const association =
    F + C > 0 && F + C < 5
      ? perceptualCoverageReflection(scores, "structural")!
      : F + C === 0
        ? M > T
          ? "Imagined movement was your dominant associative preference, rather than recognizable structure or atmosphere."
          : T > M
            ? "Texture and depth were your dominant associative preference, rather than recognizable structure or atmosphere."
            : "Movement and texture shared your attention; neither recognizable form nor atmosphere was selected."
        : F > C
          ? "Recognizable structures provided stronger visual anchors than atmosphere. Consider whether clear information and identifiable features also help you navigate unfamiliar situations."
          : C > F
            ? "Atmosphere mattered more than recognizable structure in your qualifying selections. You may enjoy exploring the character of an environment before settling on a precise interpretation."
            : "Recognizable form and atmosphere received equal emphasis. Both definition and sensory character contributed to your experience of these images.";

  const movement =
    M >= 5
      ? "These static images frequently invited you to imagine action or interaction. Consider whether you also enjoy exploring how situations might unfold rather than focusing exclusively on their present state."
      : M > 0
        ? "Some images invited imagined action, while others encouraged observation of their appearance. Your responses offer a starting point for exploring when you prefer storytelling and when you prefer stillness."
        : "Your selections emphasized qualities other than imagined movement. You may recognize an appreciation for observing what is present before imagining what could happen next. This is not evidence of limited imagination.";

  const alternative =
    S + T === 0
      ? "Neither negative space nor texture was selected. Other visual features provided your preferred starting points, suggesting a more foreground-oriented reading of these particular images."
      : S > T
        ? "The spaces between visible forms contributed more to your alternative-perspective score than texture. Consider whether overlooked context or missing information also interests you in everyday situations."
        : T > S
          ? "Texture and depth contributed more to your alternative-perspective score than negative space. You might enjoy exploring the subtle sensory qualities that give an experience its distinctive character."
          : "Negative space and texture contributed equally. Both overlooked spatial relationships and subtle surface qualities offered alternative ways of experiencing these images.";

  const highest = ranked[0]!.score;
  const leaders = ranked.filter((r) => r.score === highest);

  const archetypes =
    leaders.length > 1
      ? "Your responses bring together more than one perceptual lens: " +
        leaders.map((r) => r.name).join(" and ") +
        ". Neither style outranks the other in this session. Explore the descriptions together rather than treating either as a complete account of your preferences."
      : ranked[0]!.name +
        " is your leading perceptual style. Think of this archetype as a starting point for understanding what attracted your attention when the images offered no single obvious interpretation.";

  const secondaryStyles =
    leaders.length === 1
      ? ranked.filter((r) => r.score > 0 && r.score < highest && highest - r.score <= 2)
      : [];

  const secondaryReflection = secondaryStyles.length
    ? "Your responses also closely reflect " +
      secondaryStyles.map((r) => r.name + " (" + r.score + "/20)").join(" and ") +
      ". The leading composite was " +
      highest +
      "/20. These closely ranked styles suggest that more than one perceptual lens contributed to your selections. Consider their descriptions together rather than treating the leading label as definitive. " +
      secondaryStyles
        .map((r) => PERCEPTUAL_ARCHETYPES.find((a) => a.name === r.name)?.interpretation ?? "")
        .join(" ")
    : "";

  const pairMax = pairs[0]!.count;
  const strongestPairs = pairs.filter((p) => p.count === pairMax);

  const paired =
    pairMax >= 2
      ? "Your most recurrent paired associations were " +
        strongestPairs.map((p) => p.location + " with " + p.determinant).join("; ") +
        (strongestPairs.length === 1
          ? " (on " + pairMax + " of 10 plates)."
          : " (" + pairMax + " plates each).")
      : "No individual location-quality combination repeated, indicating a varied set of paired selections in this session.";

  return [
    archetypes,
    secondaryReflection,
    attention + " " + association,
    movement + " " + alternative,
    paired,
    "Your profile describes how you reported experiencing these ten images. It is a starting point for reflection, not a validated prediction of behavior or personality.",
  ]
    .filter(Boolean)
    .join("\n\n");
}

export function chromaticReflection(scores: Record<string, number>): string {
  const mono = scores["achromaticAtmosphere"];
  const color = scores["chromaticAtmosphere"];

  if (typeof mono !== "number" || typeof color !== "number") {
    return "A chromatic comparison is not available for this result.";
  }

  const difference = color - mono;

  const interpretation =
    difference >= 40
      ? "Atmosphere became considerably more prominent in your selections on colored compositions. Consider whether richer sensory environments also change what attracts your attention in everyday experiences, such as artwork, interior spaces, or visual communication."
      : difference > 0
        ? "Colored compositions invited somewhat more atmospheric associations. This offers a starting point for exploring how color and sensory character influence your initial impressions."
        : difference <= -40
          ? "Atmosphere was considerably more prominent in your selections on monochromatic compositions. Contrast, simplicity, or shading may have been more compelling than the additional visual information in the colored images."
          : difference < 0
            ? "Atmospheric associations appeared somewhat more often on monochromatic compositions. Consider whether restrained visual environments sometimes make subtle impressions easier to notice."
            : mono === 0
              ? "Atmosphere was not your dominant selection on either group of plates. Other visual qualities consistently took precedence."
              : "Atmospheric associations occurred equally often across both groups. Your selection frequency remained consistent despite the different visual presentations.";

  return (
    "Atmospheric selections: " +
    mono +
    "% monochromatic; " +
    color +
    "% colored. " +
    interpretation +
    " Color, composition and presentation order differ between these groups, so this comparison cannot isolate emotional responsiveness."
  );
}

const dimensionInterpretations = {
  holistic: [
    "Your qualifying selections favored individual features over the complete composition. In everyday life, a similar preference might appear as wanting specific examples, checking details, or gathering evidence before deciding what a situation means. This bottom-up approach can help keep conclusions grounded, although it may be useful to occasionally step back and consider how the pieces fit together.",
    "Neither the complete image nor its individual components consistently dominated your qualifying selections. You may recognize a contextual approach in which some situations invite an immediate overall impression while others require closer examination. Consider what determines when you trust the larger picture and when you prefer to investigate its details.",
    "Your qualifying selections favored the complete composition. If this preference carries into everyday experience, you may enjoy identifying the overall theme, mood, or direction of a situation before examining its individual elements. This can provide a useful organizing framework, particularly when information is complicated. The complementary habit is checking whether the details support your initial impression.",
  ],
  structural: [
    "Atmosphere received greater emphasis than recognizable form in your qualifying selections. A comparable everyday preference might involve noticing the character of a room, the tone of an exchange, or the sensory qualities of an experience before settling on a literal explanation. Such impressions can enrich understanding, provided they remain distinguishable from verified facts.",
    "Recognizable form and atmosphere shared meaningful roles in your qualifying selections. You may recognize situations in which concrete information provides orientation while sensory or contextual impressions add another layer of meaning. Consider how these two sources of information complement each other when an experience is difficult to interpret.",
    "Recognizable form provided a stronger anchor than atmosphere in your qualifying selections. In everyday situations, this might correspond to appreciating clear explanations, observable evidence, or well-defined expectations when circumstances are ambiguous. Concrete reference points can support understanding, while less easily defined contextual information may still deserve consideration.",
  ],
  imaginative: [
    "Imagined movement played a relatively small role in your selections. Your visual experience was organized more around other qualities than around unfolding action. If this resembles your everyday preferences, you may appreciate observing a situation as it currently exists before imagining where it might lead. This score does not indicate limited creativity or imagination.",
    "Imagined movement appeared selectively in your responses. Some compositions invited a developing story, while others were experienced primarily through their appearance. Consider whether your everyday thinking similarly alternates between observing present circumstances and exploring what could happen next.",
    "Imagined movement featured prominently in your selections. A comparable everyday preference might involve exploring possible developments, constructing narratives, or considering how different elements could interact over time. This can be an engaging way to explore uncertainty, provided imagined possibilities remain distinguishable from established outcomes.",
  ],
  flexibility: [
    "Negative space and texture received relatively little combined emphasis. Your selections favored other visual features, which may resemble an everyday preference for addressing what is directly presented before exploring less obvious context. This is not evidence of psychological inflexibility. It describes which visual features were most salient during this inventory.",
    "Negative space and texture contributed selectively to your visual experience. You may recognize a balance between attending to immediately visible information and exploring subtler contextual features. Consider whether alternative perspectives become especially interesting when an initial explanation feels incomplete.",
    "Negative space and texture received substantial combined emphasis. If this preference extends beyond the inventory, you might enjoy exploring what an explanation leaves out, examining alternative viewpoints, or attending to subtle experiential details. The useful distinction is between noticing a possible alternative and establishing that it is more accurate.",
  ],
} as const;

export const PERCEPTUAL_INKBLOT_TEST: TestDef = {
  slug: "perceptual-inkblot",
  name: "Bilateral Perceptual & Associative Style Inventory",
  category: "Projective, State & Perceptual Assessments",
  tagline: "Ten ambiguous images. Explore how your attention organizes them.",
  whatItMeasures:
    "Reported visual preferences across ten original symmetrical inkblots, including form, detail, movement, atmosphere, texture and negative space.",
  metaDescription:
    "Explore visual perception and associative preferences with 10 original symmetrical inkblots, four descriptive scores and a reflective perceptual archetype.",
  background:
    "Inspired by early twentieth-century projective perceptual psychology, this original inventory uses structured choices rather than clinical interpretation. It is not a standardized projective instrument.",
  minutes: "~3–5 minutes",
  disclaimer: INKBLOT_DISCLAIMER,
  scale: {
    min: 1,
    max: 4,
    labels: ["First", "Second", "Third", "Fourth"],
  },
  answerMode: "choice",

  items: INKBLOT_PLATES.flatMap((plate) => [
    {
      id: `ink-${plate.id}-location`,
      dimension: "location",
      text: "Where did your eyes go first?",
      choices: LOCATION_CHOICES.map((choice) => ({ ...choice })),
    },
    {
      id: `ink-${plate.id}-determinant`,
      dimension: "determinant",
      text: "What quality stands out most in what you see?",
      choices: DETERMINANT_CHOICES.map((choice) => ({ ...choice })),
    },
  ]),

  dimensions: dimensions.map(([key, label, blurb]) => ({
    key,
    label,
    blurb,
    bands: [
      {
        min: 0,
        max: 35,
        label: "Lower relative preference",
        text: dimensionInterpretations[key][0],
      },
      {
        min: 36,
        max: 65,
        label: "Intermediate score",
        text: dimensionInterpretations[key][1],
      },
      {
        min: 66,
        max: 100,
        label: "Higher relative preference",
        text: dimensionInterpretations[key][2],
      },
    ],
  })),

  scoreAnswers: (answers) => {
    try {
      const result = scoreInkblots(inkblotAnswersToResponses(answers));

      return {
        ...result.dimensions,
        ...inkblotResponsesToAnswers(result.responses),
        archetype: result.archetypeIndex,
        achromaticAtmosphere: result.achromaticAtmosphere,
        chromaticAtmosphere: result.chromaticAtmosphere,
        holisticUnobserved: Number(result.holisticUnobserved),
        structuralUnobserved: Number(result.structuralUnobserved),
        archetypeTie: Number(result.tiedArchetypes.length > 1),
      };
    } catch {
      return {};
    }
  },

  resultLabel: (scores) => {
    const leaders = leadingArchetypes(scores);

    return leaders.length
      ? leaders.map((archetype) => archetype.name).join(" / ")
      : "Perceptual Reflection";
  },

  resultSummary: perceptualNarrative,

  resultDetails: (scores) => {
    const profile = perceptualProfile(scores);

    const details: { label: string; text: string }[] = [];

    const leaders = leadingArchetypes(scores);

    for (const archetype of leaders) {
      const suffix = leaders.length > 1 ? `: ${archetype.name}` : "";

      details.push(
        {
          label: "Archetype Read" + suffix,
          text: archetype.interpretation,
        },
        {
          label: "How You Process Ambiguity" + suffix,
          text: archetype.ambiguity,
        },
        ...archetype.strengths.map((text, index) => ({
          label: `Potential Strength ${index + 1}` + suffix,
          text,
        })),
        ...archetype.blindSpots.map((text, index) => ({
          label: `Potential Blind Spot ${index + 1}` + suffix,
          text,
        })),
        {
          label: "Personal Reflection" + suffix,
          text: archetype.reflection,
        },
      );
    }

    details.push({
      label: "Chromatic vs. Achromatic Shift",
      text: chromaticReflection(scores),
    });

    if (profile) {
      const { W, D, Dd, S, F, M, C, T, ranked } = profile;

      details.push(
        {
          label: "Visual Attention Fingerprint",
          text: `Whole image: ${W}/10. Prominent detail: ${D}/10. Fine detail: ${Dd}/10. Negative space: ${S}/10.`,
        },
        {
          label: "Associative Fingerprint",
          text: `Recognizable form: ${F}/10. Movement: ${M}/10. Atmosphere: ${C}/10. Texture: ${T}/10.`,
        },
        {
          label: "Archetype Composition",
          text:
            ranked.map((r) => `${r.name}: ${r.score}/20`).join(". ") +
            ". These are descriptive composite counts, not probabilities or population percentiles.",
        },
      );

      const least = [
        { name: "whole-image configurations", count: W },
        { name: "prominent details", count: D },
        { name: "fine details", count: Dd },
        { name: "negative space", count: S },
      ].sort((a, b) => a.count - b.count);

      const leastCount = least[0]!.count;

      details.push({
        label: "Reflective Exploration",
        text:
          "Revisit an image and deliberately focus on " +
          least
            .filter((r) => r.count === leastCount)
            .map((r) => r.name)
            .join(" or ") +
          ". These were your least selected attention categories. Notice whether changing your focus produces a different association. Less frequent selections are not deficits.",
      });
    }

    return [
      ...details,
      {
        label: "Understanding Your Scores",
        text:
          (scores["holisticUnobserved"]
            ? "Holistic synthesis uses a neutral placeholder because no qualifying selections occurred. "
            : "") +
          (scores["structuralUnobserved"]
            ? "Structural control uses a neutral placeholder because no qualifying selections occurred. "
            : "") +
          (scores["archetypeTie"]
            ? "Multiple archetypes tied. Complete response records allow all leading styles to be identified; older summary-only records retain their original label. "
            : "") +
          "These scores are descriptive, not population percentiles or measures of psychological ability.",
      },
    ];
  },

  archetypeNote: () => ({
    slugs: [],
    text: "Treat this perceptual archetype as an exploratory reflection rather than a fixed personality classification.",
  }),

  dossierPatch: (scores) => ({
    assessmentResults: {
      "perceptual-inkblot": scores,
    },
  }),
};
