// Educational associations, not disorder-specific treatment recommendations.
export const therapyDisorderLinks: Record<string, string[]> = {
  paranoid: ["cognitive-behavioral-therapy-cbt", "psychodynamic-therapy"],
  schizoid: ["psychodynamic-therapy", "person-centered-therapy-rogerian"],
  schizotypal: ["cognitive-behavioral-therapy-cbt"],
  antisocial: ["cognitive-behavioral-therapy-cbt"],
  borderline: [
    "mentalization-based-treatment-mbt",
    "transference-focused-psychotherapy-tfp",
    "schema-therapy",
    "dialectical-behavior-therapy-dbt",
    "psychodynamic-therapy",
    "family-systems-therapy",
  ],
  histrionic: ["psychodynamic-therapy", "cognitive-behavioral-therapy-cbt"],
  narcissistic: [
    "transference-focused-psychotherapy-tfp",
    "psychodynamic-therapy",
    "cognitive-behavioral-therapy-cbt",
    "schema-therapy",
  ],
  avoidant: [
    "schema-therapy",
    "cognitive-behavioral-therapy-cbt",
    "exposure-therapy",
    "acceptance-and-commitment-therapy-act",
  ],
  dependent: [
    "schema-therapy",
    "cognitive-behavioral-therapy-cbt",
    "psychodynamic-therapy",
    "family-systems-therapy",
  ],
  "obsessive-compulsive": [
    "schema-therapy",
    "cognitive-behavioral-therapy-cbt",
    "acceptance-and-commitment-therapy-act",
    "exposure-therapy",
    "psychodynamic-therapy",
  ],
};
