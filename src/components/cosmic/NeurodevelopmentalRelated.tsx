const links: Record<string, [string, string][]> = {
  "social-anxiety-disorder": [
    [
      "autism-spectrum-disorder",
      "Autism: developmental social communication differences are distinct from fear of negative evaluation.",
    ],
  ],
  "selective-mutism": [
    [
      "communication-and-motor-disorders",
      "Communication disorders require separate assessment from situation-specific inability to speak.",
    ],
  ],
  "obsessive-compulsive-disorder": [
    [
      "tic-disorders-and-tourette-syndrome",
      "Tics and compulsions can overlap but differ in their clinical context.",
    ],
    ["autism-spectrum-disorder", "Autistic routines are not automatically OCD compulsions."],
  ],
  "complex-ptsd": [
    [
      "autism-spectrum-disorder",
      "Developmental history and trauma-specific symptoms help distinguish overlapping experiences.",
    ],
    [
      "sensory-processing-and-executive-functioning",
      "Sensory and executive difficulties can occur across developmental and trauma-related conditions.",
    ],
  ],
  "attachment-trauma": [
    [
      "autism-spectrum-disorder",
      "Attachment-related adaptations and developmental communication differences require distinct assessment.",
    ],
  ],
  "dissociation-and-dissociative-responses": [
    [
      "sensory-processing-and-executive-functioning",
      "Sensory and attention changes are not specific to dissociation.",
    ],
  ],
  schizoid: [
    [
      "autism-spectrum-disorder",
      "Social communication differences do not establish schizoid personality pathology.",
    ],
  ],
  avoidant: [
    [
      "autism-spectrum-disorder",
      "Developmental social communication differences are distinct from pervasive fear of rejection.",
    ],
  ],
  borderline: [
    [
      "adhd",
      "Impulsivity and emotional regulation difficulties require assessment of developmental history and broader clinical patterns.",
    ],
  ],
  "obsessive-compulsive": [
    [
      "autism-spectrum-disorder",
      "Autistic preferences for predictability do not establish obsessive-compulsive personality disorder.",
    ],
  ],
};

export function NeurodevelopmentalRelated({ slug }: { slug: string }) {
  const entries = links[slug];
  if (!entries) return null;
  return (
    <section className="panel mt-6 p-6 sm:p-8">
      <h2 className="font-display text-xl text-gold">Neurodevelopmental distinctions</h2>
      <p className="mt-3 text-sm text-muted-foreground">
        Similar experiences do not establish a shared diagnosis. Conditions may coexist.
      </p>
      <ul className="mt-4 space-y-3 text-sm">
        {entries.map(([target, context]) => (
          <li key={target}>
            <a className="text-primary underline" href={"/neurodevelopmental/" + target}>
              {context} Read guide →
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
