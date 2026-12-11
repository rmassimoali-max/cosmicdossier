export type LocationChoice = "W" | "D" | "Dd" | "S";
export type DeterminantChoice = "F" | "M" | "C" | "T";

export type PlateResponse = {
  plate: number;
  location: LocationChoice;
  determinant: DeterminantChoice;
};

export type InkLayer = {
  path: string;
  fill: string;
  opacity?: number;
};

export type InkblotPlate = {
  id: number;
  chromatic: boolean;
  layers: InkLayer[];
};

const charcoal = "#1F2421";
const gray = "#4A524D";
const light = "#7A827D";
const red = "#B8332A";
const teal = "#2A6F68";
const ochre = "#D49A2A";
const rose = "#C25959";
const blue = "#3B5B8C";

export const INKBLOT_PLATES: InkblotPlate[] = [
  {
    id: 1,
    chromatic: false,
    layers: [
      {
        path: "M200 65 C181 38 158 53 150 83 C119 63 80 83 88 112 C47 108 40 148 76 163 C58 191 98 219 128 194 C137 237 175 248 200 219 Z",
        fill: charcoal,
      },
      {
        path: "M184 91 C147 76 110 114 121 145 C143 154 158 185 181 174 Z",
        fill: gray,
      },
      {
        path: "M167 112 Q139 122 149 151 Q179 144 167 112 Z",
        fill: light,
        opacity: 0.65,
      },
    ],
  },
  {
    id: 2,
    chromatic: true,
    layers: [
      {
        path: "M200 85 C177 47 141 68 146 104 C101 84 72 109 95 141 C52 171 88 212 132 190 C149 228 184 214 200 192 Z",
        fill: charcoal,
      },
      {
        path: "M148 57 C117 25 89 53 111 79 Q137 93 148 57 Z",
        fill: red,
      },
      {
        path: "M180 195 C147 184 125 227 154 250 Q183 252 180 195 Z",
        fill: red,
        opacity: 0.85,
      },
    ],
  },
  {
    id: 3,
    chromatic: true,
    layers: [
      {
        path: "M200 112 C177 92 167 47 138 56 C108 65 128 107 105 123 C76 144 88 177 120 166 C111 209 151 236 173 198 L200 169 Z",
        fill: charcoal,
      },
      {
        path: "M116 85 Q72 53 65 93 Q81 122 116 85 Z",
        fill: red,
      },
      {
        path: "M167 134 C147 116 128 139 144 159 Q164 170 167 134 Z",
        fill: red,
        opacity: 0.8,
      },
    ],
  },
  {
    id: 4,
    chromatic: false,
    layers: [
      {
        path: "M200 42 C175 29 149 54 158 85 C111 63 85 91 103 125 C68 142 77 179 113 183 C90 219 128 251 163 227 L200 257 Z",
        fill: charcoal,
      },
      {
        path: "M183 75 C146 91 124 130 143 165 C117 195 151 224 183 207 Z",
        fill: gray,
      },
      {
        path: "M166 104 Q135 147 165 184 Q185 141 166 104 Z",
        fill: light,
        opacity: 0.45,
      },
    ],
  },
  {
    id: 5,
    chromatic: false,
    layers: [
      {
        path: "M200 98 C175 88 151 44 121 49 C100 59 110 94 85 101 C48 89 34 124 64 147 C38 176 83 193 113 174 C133 217 171 209 200 181 Z",
        fill: charcoal,
      },
      {
        path: "M180 112 Q128 80 111 128 Q135 171 180 159 Z",
        fill: gray,
        opacity: 0.75,
      },
    ],
  },
  {
    id: 6,
    chromatic: false,
    layers: [
      {
        path: "M200 30 C172 43 165 74 179 100 C138 84 114 119 134 149 C93 172 108 213 149 214 C142 245 171 271 200 258 Z",
        fill: charcoal,
      },
      {
        path: "M185 61 C161 103 178 128 151 159 C127 193 162 234 185 230 Z",
        fill: gray,
      },
      {
        path: "M174 141 Q143 175 174 209 Q187 172 174 141 Z",
        fill: light,
        opacity: 0.7,
      },
    ],
  },
  {
    id: 7,
    chromatic: false,
    layers: [
      {
        path: "M200 191 C175 172 155 205 132 183 C98 185 78 151 106 129 C73 104 97 63 132 81 C146 38 182 57 176 99 C147 117 164 149 200 159 Z",
        fill: charcoal,
      },
      {
        path: "M130 101 Q94 133 130 156 Q157 132 130 101 Z",
        fill: gray,
      },
      {
        path: "M151 167 Q125 177 145 193 Q166 185 151 167 Z",
        fill: light,
      },
    ],
  },
  {
    id: 8,
    chromatic: true,
    layers: [
      {
        path: "M200 73 C166 38 133 71 145 111 C101 98 83 135 113 160 L200 191 Z",
        fill: teal,
        opacity: 0.85,
      },
      {
        path: "M130 96 C83 68 51 116 76 150 C51 184 91 210 128 183 Z",
        fill: rose,
        opacity: 0.8,
      },
      {
        path: "M200 164 C162 145 121 190 147 228 Q174 255 200 219 Z",
        fill: ochre,
        opacity: 0.8,
      },
      {
        path: "M176 107 Q137 126 160 164 L200 146 Z",
        fill: blue,
        opacity: 0.65,
      },
    ],
  },
  {
    id: 9,
    chromatic: true,
    layers: [
      {
        path: "M200 57 C171 32 118 54 135 98 C85 89 63 132 101 158 L200 181 Z",
        fill: ochre,
        opacity: 0.75,
      },
      {
        path: "M200 108 C159 80 106 118 132 157 C85 179 116 222 156 208 L200 231 Z",
        fill: teal,
        opacity: 0.7,
      },
      {
        path: "M180 165 C139 150 99 196 133 231 Q160 264 200 241 Z",
        fill: rose,
        opacity: 0.7,
      },
      {
        path: "M175 87 Q142 67 154 112 Q177 130 175 87 Z",
        fill: blue,
        opacity: 0.65,
      },
    ],
  },
  {
    id: 10,
    chromatic: true,
    layers: [
      {
        path: "M200 105 C174 65 142 81 151 119 Q174 148 200 136 Z",
        fill: teal,
      },
      {
        path: "M126 54 C86 29 62 66 89 94 Q127 106 126 54 Z",
        fill: blue,
        opacity: 0.85,
      },
      {
        path: "M119 116 C72 96 41 134 75 164 Q115 177 119 116 Z",
        fill: rose,
        opacity: 0.85,
      },
      {
        path: "M177 160 C139 130 112 170 140 196 Q168 212 200 187 Z",
        fill: ochre,
      },
      {
        path: "M105 196 C68 179 56 218 89 238 Q122 237 105 196 Z",
        fill: teal,
        opacity: 0.7,
      },
      {
        path: "M200 215 C173 195 151 226 170 252 L200 263 Z",
        fill: blue,
        opacity: 0.75,
      },
    ],
  },
];

export const LOCATION_CHOICES = [
  { value: "W", text: "The entire silhouette as one unified shape" },
  { value: "D", text: "A prominent central or large symmetrical section" },
  { value: "Dd", text: "A small peripheral hook, texture, or subtle contour" },
  { value: "S", text: "The white background gaps enclosed inside the ink" },
] as const;

export const DETERMINANT_CHOICES = [
  { value: "F", text: "A well-defined, realistic object, creature, or mask" },
  { value: "M", text: "Figures or forces actively moving, reaching, or interacting" },
  { value: "C", text: "The mood, contrast, or emotional energy of the ink or colors" },
  { value: "T", text: "Softness, shadow gradients, reflections, or tactile surfaces" },
] as const;

export const INKBLOT_DISCLAIMER =
  "Educational & Self-Reflection Tool Only: Visual associations reflect reported perceptual preferences and creative imagery, not clinical pathology. This original assessment has not been psychometrically validated and cannot diagnose mental health conditions.";

export const PERCEPTUAL_ARCHETYPES = [
  {
    name: "The Systems Synthesizer",
    tagline: "Finding meaning in the relationships between things.",
    interpretation:
      "The Systems Synthesizer represents a perceptual lens organized around the larger picture and its unfolding possibilities. If this preference extends beyond visual imagery, you may find yourself looking for the underlying theme of an experience before examining its individual components. A conversation, unfamiliar environment, or complicated problem may become more meaningful once you can see how its pieces relate.",
    reflection:
      "Consider whether understanding the overall direction of a situation helps you tolerate uncertainty about its details. An initial impression can provide a useful framework, provided it remains open to revision.",
    ambiguity:
      "When entering an unclear situation, you may begin by asking what everything adds up to. Rather than treating each observation independently, you might explore connections, anticipate possible developments, or construct a working explanation that gives the experience coherence.",
    strengths: [
      "Connecting seemingly unrelated observations into a meaningful working picture.",
      "Exploring multiple possibilities when a situation has no obvious solution.",
      "Communicating the broader purpose behind complicated ideas or projects.",
    ],
    blindSpots: [
      "Settling on an appealing explanation before checking whether every important detail supports it.",
      "Overlooking practical information that initially seems unrelated to the larger pattern.",
      "Treating an imagined development as more likely than the available evidence warrants.",
    ],
  },
  {
    name: "The Grounded Observer",
    tagline: "Finding something definite within the undefined.",
    interpretation:
      "The Grounded Observer represents a perceptual lens centered on recognizable features and clearly defined structures. If this preference appears in everyday life, you may appreciate knowing what is actually present before deciding what it means. Ambiguity becomes easier to explore when there is something concrete from which to begin.",
    reflection:
      "Consider whether specific examples, direct explanations, and observable information help you feel oriented. A preference for clarity can be useful without requiring every experience to have an immediate or definitive answer.",
    ambiguity:
      "In an unfamiliar situation, you may initially look for reliable reference points: what has been said, what can be observed, and which details are already established. You might prefer to build an interpretation gradually rather than committing to an explanation based primarily on atmosphere or possibility.",
    strengths: [
      "Keeping discussions anchored in observable information and specific examples.",
      "Breaking complicated problems into manageable, recognizable components.",
      "Checking whether an interpretation is supported by the available details.",
    ],
    blindSpots: [
      "Giving less attention to contextual or emotional information that is difficult to define.",
      "Waiting for greater clarity when a provisional interpretation would be sufficient.",
      "Favoring familiar explanations before exploring less obvious alternatives.",
    ],
  },
  {
    name: "The Nuanced Empath",
    tagline: "Experiencing the atmosphere before defining the object.",
    interpretation:
      "The Nuanced Empath represents a perceptual lens in which atmosphere, texture, contrast, and sensory character contribute strongly to the experience of an image. If this preference extends into everyday situations, you may find that the character of an environment matters alongside its literal contents. The tone of a conversation or the atmosphere of a room might be as interesting to explore as its more obvious features.",
    reflection:
      "Consider how strongly the experiential qualities of a situation influence your first impression. Noticing an atmosphere and accurately understanding its source are different things. Despite its reflective name, this archetype does not measure interpersonal empathy.",
    ambiguity:
      "When something is difficult to define, you may enjoy attending to its overall character before assigning it a precise meaning. A change in tone, an unexpected contrast, or a subtle sensory detail might become a starting point for reflection. The useful question is whether these impressions remain flexible as more information becomes available.",
    strengths: [
      "Exploring subtle differences in atmosphere, presentation, and sensory experience.",
      "Bringing experiential richness to creative projects, descriptions, and aesthetic decisions.",
      "Making room for contextual impressions that a purely literal interpretation might overlook.",
    ],
    blindSpots: [
      "Giving an initial atmosphere more weight than subsequent concrete information.",
      "Confusing the feeling an experience evokes with an established explanation of its meaning.",
      "Finding it difficult to articulate an impression before identifying the details behind it.",
    ],
  },
  {
    name: "The Lateral Investigator",
    tagline: "Looking beyond what immediately presents itself.",
    interpretation:
      "The Lateral Investigator represents a perceptual lens drawn toward overlooked contours, unusual details, and the spaces between visible forms. If this preference carries into everyday experience, you may enjoy examining situations from angles that are not immediately obvious. What is missing, understated, or arranged differently can become an interesting part of the larger picture.",
    reflection:
      "Consider whether alternative viewpoints help you discover possibilities that a first impression leaves unexplored. An overlooked detail can be meaningful, but its unusualness alone does not establish its importance.",
    ambiguity:
      "In an unclear situation, you may be interested in what the most obvious interpretation leaves unanswered. Rather than accepting the foreground as the entire story, you might explore surrounding context, missing information, or alternative explanations. This can be useful when balanced with a willingness to accept straightforward answers.",
    strengths: [
      "Generating alternative interpretations when the obvious explanation feels incomplete.",
      "Exploring overlooked details that could contribute to a more complete understanding.",
      "Approaching creative or analytical problems from unconventional perspectives.",
    ],
    blindSpots: [
      "Assigning unnecessary significance to omissions or unusual details.",
      "Continuing to investigate alternatives after sufficient information is available.",
      "Overcomplicating a situation whose most straightforward explanation is adequate.",
    ],
  },
] as const;

export function scoreInkblots(responses: PlateResponse[]) {
  if (
    responses.length !== 10 ||
    new Set(responses.map((r) => r.plate)).size !== 10 ||
    responses.some(
      (r) =>
        !INKBLOT_PLATES.some((p) => p.id === r.plate) ||
        !LOCATION_CHOICES.some((c) => c.value === r.location) ||
        !DETERMINANT_CHOICES.some((c) => c.value === r.determinant),
    )
  ) {
    throw new Error("Ten complete, unique plate responses are required.");
  }

  const count = (choice: LocationChoice | DeterminantChoice) =>
    responses.filter((r) => r.location === choice || r.determinant === choice).length;

  const W = count("W");
  const D = count("D");
  const Dd = count("Dd");
  const S = count("S");
  const F = count("F");
  const M = count("M");
  const C = count("C");
  const T = count("T");

  const ratio = (numerator: number, denominator: number) =>
    denominator === 0 ? 50 : Math.round((numerator / denominator) * 100);

  const dimensions = {
    holistic: ratio(W, W + D + Dd),
    structural: ratio(F, F + C),
    imaginative: M * 10,
    flexibility: (S + T) * 5,
  };

  const composites = [W + M, D + F, C + T, Dd + S];
  const highest = Math.max(...composites);
  const leading = composites.flatMap((score, index) => (score === highest ? [index] : []));

  const archetypeIndex = leading[0] ?? 0;

  const achromatic = responses.filter(
    (r) => !INKBLOT_PLATES.find((p) => p.id === r.plate)?.chromatic,
  );
  const chromatic = responses.filter(
    (r) => INKBLOT_PLATES.find((p) => p.id === r.plate)?.chromatic,
  );

  const atmosphereRate = (group: PlateResponse[]) =>
    group.filter((r) => r.determinant === "C").length * 20;

  return {
    dimensions,
    archetypeIndex,
    archetype: PERCEPTUAL_ARCHETYPES[archetypeIndex]!,
    tiedArchetypes: leading.map((i) => PERCEPTUAL_ARCHETYPES[i]!.name),
    holisticUnobserved: W + D + Dd === 0,
    structuralUnobserved: F + C === 0,
    achromaticAtmosphere: atmosphereRate(achromatic),
    chromaticAtmosphere: atmosphereRate(chromatic),
    responses: [...responses].sort((a, b) => a.plate - b.plate),
  };
}
