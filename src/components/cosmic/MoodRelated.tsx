import { moodGuides, moodTopics, type MoodSlug } from "@/lib/mood-disorders";

const links: Record<string, Record<string, readonly MoodSlug[]>> = {
  "anxiety": {
    "generalized-anxiety-disorder": [
      "mixed-features",
      "emotional-dysregulation-vs-mood-episodes"
    ],
    "panic-disorder": [
      "mixed-features"
    ],
    "social-anxiety-disorder": [
      "unipolar-vs-bipolar-depression"
    ]
  },
  "trauma": {
    "complex-ptsd": [
      "emotional-dysregulation-vs-mood-episodes",
      "anhedonia-and-emotional-blunting"
    ],
    "post-traumatic-stress-disorder": [
      "anhedonia-and-emotional-blunting"
    ],
    "dissociation-and-dissociative-responses": [
      "anhedonia-and-emotional-blunting"
    ],
    "attachment-trauma": [
      "emotional-dysregulation-vs-mood-episodes"
    ]
  },
  "neurodevelopmental": {
    "adhd": [
      "hypomania-vs-mania",
      "emotional-dysregulation-vs-mood-episodes"
    ],
    "audhd-co-occurring-autism-and-adhd": [
      "emotional-dysregulation-vs-mood-episodes"
    ]
  },
  "personality": {
    "borderline": [
      "emotional-dysregulation-vs-mood-episodes",
      "mixed-features"
    ],
    "avoidant": [
      "unipolar-vs-bipolar-depression",
      "anhedonia-and-emotional-blunting"
    ],
    "schizoid": [
      "anhedonia-and-emotional-blunting"
    ]
  },
  "therapy": {
    "interpersonal-therapy-ipt": [
      "major-depressive-disorder",
      "unipolar-vs-bipolar-depression"
    ],
    "cognitive-behavioral-therapy-cbt": [
      "seasonal-affective-disorder",
      "major-depressive-disorder"
    ],
    "acceptance-and-commitment-therapy-act": [
      "anhedonia-and-emotional-blunting",
      "major-depressive-disorder"
    ],
    "psychodynamic-therapy": [
      "emotional-dysregulation-vs-mood-episodes",
      "major-depressive-disorder"
    ]
  }
};

export function MoodRelated({ group, slug }: { group: string; slug?: string }) {
  const selected = slug ? links[group]?.[slug] : [];
  if (!selected) return null;
  const topics = moodTopics.filter((topic) => selected.includes(topic.slug) && moodGuides[topic.slug]);
  return (
    <section className="panel mt-8 p-6 sm:p-8">
      <h2 className="font-display text-xl text-gold">Explore mood and affective disorders</h2>
      <p className="mt-3 text-sm leading-7 text-muted-foreground">
        Mood symptoms can overlap with other clinical experiences. These educational comparisons do not establish a diagnosis or recommend an individual treatment.
      </p>
      <ul className="mt-4 space-y-2 text-sm">
        <li><a href="/mood-disorders" className="text-primary underline">Mood &amp; Affective Disorders →</a></li>
        {topics.map((topic) => (
          <li key={topic.slug}><a href={"/mood-disorders/" + topic.slug} className="text-primary underline">{topic.name} →</a></li>
        ))}
      </ul>
    </section>
  );
}
