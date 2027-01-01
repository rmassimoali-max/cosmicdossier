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

export const NEGATIVE_SPACE_LABEL = "N/A (Negative-Space Dominant)";

export const NEGATIVE_SPACE_REFLECTION =
  "Because your attention went overwhelmingly to negative space rather than inked figures, a whole-vs-detail ratio is not scored; your primary habit in this inventory is scanning background context and what is missing.";

export function perceptualUnavailableLabel(
  scores: Record<string, number>,
  dimension: string,
): string | undefined {
  const coverage = perceptualCoverage(scores, dimension);

  if (dimension === "holistic") {
    if (coverage !== undefined && coverage < 3) {
      return NEGATIVE_SPACE_LABEL;
    }
    if (coverage === undefined) {
      return "N/A (Coverage Unavailable)";
    }
  }

  if (dimension === "structural") {
    if (coverage === 0 || scores["structuralUnobserved"] === 1) {
      return "N/A (Insufficient Responses)";
    }
  }

  return undefined;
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
    return "Individual selections are unavailable in this earlier saved result. Qualifying response coverage cannot be reconstructed.";
  }

  const coverage = perceptualCoverage(scores, dimension)!;

  if (dimension === "holistic" && coverage < 3) {
    return NEGATIVE_SPACE_REFLECTION;
  }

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

function archetypeInterpretation(name: string, scores: Record<string, number>): string {
  const profile = perceptualProfile(scores);

  if (!profile) {
    return `${name} is the descriptive archetype recorded for this earlier result. Its individual contributing selections are unavailable.`;
  }

  const components = [
    [
      { count: profile.W, label: "whole-image compositions" },
      { count: profile.M, label: "imagined movement" },
    ],
    [
      { count: profile.D, label: "prominent details" },
      { count: profile.F, label: "recognizable form" },
    ],
    [
      { count: profile.C, label: "color and atmosphere" },
      { count: profile.T, label: "texture and depth" },
    ],
    [
      { count: profile.Dd, label: "fine details" },
      { count: profile.S, label: "negative space" },
    ],
  ];

  const index = PERCEPTUAL_ARCHETYPES.findIndex((archetype) => archetype.name === name);

  const contributing = components[index]
    ?.filter((item) => item.count > 0)
    .sort((a, b) => b.count - a.count);

  if (!contributing?.length) {
    return `${name} received no contributing selections in this session.`;
  }

  const evidence = contributing.map((item) => `${item.label} (${item.count}/10)`).join(" and ");

  const contribution = `${name} reflects your selections of ${evidence}.`;

  if (index !== 1) return contribution;

  const attention = [
    { count: profile.W, label: "the overall composition" },
    { count: profile.D, label: "prominent visual details" },
    { count: profile.Dd, label: "fine visual details" },
    { count: profile.S, label: "negative space surrounding visible forms" },
  ];

  const highest = Math.max(...attention.map((item) => item.count));

  const dominant = attention.filter((item) => item.count === highest).map((item) => item.label);

  return "Your attention gravitates toward " + dominant.join(" and ") + ". " + contribution;
}

function perceptualNarrative(scores: Record<string, number>) {
  const profile = perceptualProfile(scores);

  if (!profile) {
    return "Your saved scores provide a starting point for exploring your perceptual preferences. The archetype and dimension reflections below remain available, although this earlier result does not contain the individual plate selections needed to reconstruct your complete perceptual fingerprint.";
  }

  const { W, D, Dd, S, F, M, C, T, ranked, pairs } = profile;

  const attention =
    W + D + Dd < 5
      ? perceptualCoverageReflection(scores, "holistic")!
      : W > D + Dd
        ? "Your attention favored the complete composition. You approached visual ambiguity through an organizing overview, establishing the relationship between elements before isolating individual features."
        : W < D + Dd
          ? "Individual features provided your starting point more often than the complete image. Your perceptual approach builds understanding from specific observations rather than beginning with a unified interpretation."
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
          ? "Recognizable structures provided stronger visual anchors than atmosphere. Within ambiguous compositions, identifiable form supplied the reference points around which you organized your interpretations."
          : C > F
            ? "Atmosphere mattered more than recognizable structure in your qualifying selections. Sensory character and the overall visual experience took precedence over precise identification."
            : "Recognizable form and atmosphere received equal emphasis. Both definition and sensory character contributed to your experience of these images.";

  const movement =
    M >= 5
      ? "These static images frequently prompted associations involving action or interaction. Your responses introduced movement and developing relationships into otherwise stationary compositions."
      : M > 0
        ? "Some images invited imagined action, while others encouraged observation of their appearance. Your responses offer a starting point for exploring when you prefer storytelling and when you prefer stillness."
        : "Your selections emphasized present visual qualities rather than imagined action. Your associations were anchored in the composition itself, prioritizing observation over narrative movement.";

  const alternative =
    S + T === 0
      ? "Neither negative space nor texture was selected. Other visual features provided your preferred starting points, suggesting a more foreground-oriented reading of these particular images."
      : S > T
        ? "The spaces between visible forms contributed more to your alternative-perspective score than texture. Your attention extended beyond foreground objects to the spatial relationships surrounding them."
        : T > S
          ? "Texture and depth contributed more to your alternative-perspective score than negative space. Surface qualities and spatial depth supplied additional layers of information within the compositions."
          : "Negative space and texture contributed equally. Both overlooked spatial relationships and subtle surface qualities offered alternative ways of experiencing these images.";

  const highest = ranked[0]!.score;
  const leaders = ranked.filter((r) => r.score === highest);

  const archetypes =
    leaders.length > 1
      ? "Your responses bring together more than one perceptual lens: " +
        leaders.map((r) => r.name).join(" and ") +
        ". Neither style outranks the other in this session. Explore the descriptions together rather than treating either as a complete account of your preferences."
      : ranked[0]!.name +
        " is your leading perceptual style, reflecting the combination of visual features and associative qualities that received the greatest emphasis across your responses.";

  const secondaryStyles =
    leaders.length === 1
      ? ranked.filter((r) => r.score > 0 && r.score < highest && highest - r.score <= 2)
      : [];

  const secondaryReflection = secondaryStyles.length
    ? "Your responses also closely reflect " +
      secondaryStyles.map((r) => r.name + " (" + r.score + "/20)").join(" and ") +
      ". The leading composite was " +
      highest +
      "/20. These closely ranked styles reveal a blended perceptual profile. The secondary style adds context to the dominant pattern rather than replacing it. " +
      secondaryStyles
        .map((r) => {
          const index = PERCEPTUAL_ARCHETYPES.findIndex((a) => a.name === r.name);
          const contributions = [
            [
              [W, "whole-image selections"],
              [M, "movement selections"],
            ],
            [
              [D, "prominent-detail selections"],
              [F, "form selections"],
            ],
            [
              [C, "atmosphere selections"],
              [T, "texture selections"],
            ],
            [
              [Dd, "fine-detail selections"],
              [S, "negative-space selections"],
            ],
          ] as const;
          const evidence = contributions[index]
            ?.filter(([count]) => count > 0)
            .map(([count, label]) => `${count} ${count === 1 ? label.slice(0, -1) : label}`)
            .join(" and ");
          return evidence ? `${r.name} draws its score from ${evidence}.` : "";
        })
        .filter(Boolean)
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
    "Atmospheric selections: " + mono + "% monochromatic; " + color + "% colored. " + interpretation
  );
}

const dimensionInterpretations = {
  holistic: [
    "Your qualifying selections emphasize individual features over unified compositions. This detail-oriented perceptual approach builds an interpretation from its constituent elements. Its complementary exercise is stepping back to examine how those elements form a coherent whole.",
    "Your qualifying selections distribute attention between complete compositions and individual features. Both broad impressions and specific observations contribute to your visual interpretation.",
    "Your qualifying selections emphasize unified compositions. You organize visual information around the relationship between elements and the overall configuration. Examining individual details provides a complementary way to evaluate that initial impression.",
  ],
  structural: [
    "Atmosphere takes precedence over recognizable form in your qualifying selections. Sensory character provides the primary organizing context for your visual impressions, with precise identification playing a secondary role.",
    "Recognizable form and atmosphere both contribute to your visual interpretations. Concrete definition and sensory character operate as complementary sources of perceptual information.",
    "Recognizable form anchors your interpretation of ambiguity. You organize qualifying visual impressions around identifiable structures and observable features. Exploring atmosphere offers a complementary perspective beyond literal definition.",
  ],
  imaginative: [
    "Your associations emphasize existing visual qualities rather than imagined movement. Observation takes precedence over narrative development within these compositions.",
    "Imagined movement contributes selectively to your associations. Your responses alternate between observing existing visual qualities and introducing action or interaction.",
    "Imagined movement occupies a prominent role in your associations. You introduce action, interaction and developing relationships into stationary compositions, adding a dynamic dimension to visual experience.",
  ],
  flexibility: [
    "Your selections prioritize visual qualities other than negative space and texture. Immediately presented features provide the principal reference points for your interpretations.",
    "Negative space and texture contribute selectively to your interpretations. Your attention incorporates both directly presented features and subtler contextual information.",
    "Negative space and texture occupy a prominent place in your visual associations. Your attention incorporates surrounding context, spatial relationships and subtle surface qualities beyond the most obvious foreground features.",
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
          text: archetypeInterpretation(archetype.name, scores),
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
          (perceptualUnavailableLabel(scores, "holistic")
            ? "Holistic Synthesis is not scored when qualifying response coverage is insufficient or unavailable. "
            : "") +
          (scores["structuralUnobserved"]
            ? "Structural Control is not scored because no selections qualified for the form-versus-atmosphere comparison. "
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
