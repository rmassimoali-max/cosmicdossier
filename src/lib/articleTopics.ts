import { dossierArticles } from "@/lib/articles";
import { SOCIAL_MECHANICS_CATEGORY } from "@/lib/socialMechanicsArticles";
import { PSYCHOLOGICAL_PHENOMENA_CATEGORY } from "@/lib/psychologicalPhenomenaArticles";
import { publishedAnxietySlugs } from "@/lib/anxiety-disorders";
import { traumaTopics } from "@/lib/trauma";
import { PERSONALITY_DISORDERS } from "@/lib/personality-disorders";
import { neurodevelopmentalTopics } from "@/lib/neurodevelopmental";

export const topics = [
  {
    id: "attachment-relationships",
    label: "Attachment & Relationships",
    guide: "Attachment Theory",
    href: "/attachment",
    description:
      "Explore attachment styles, emotional intimacy and recurring relationship patterns. Learn how connection, avoidance and insecurity shape the way we relate.",
  },
  {
    id: "personality-types-traits",
    label: "Personality Types & Traits",
    guide: "MBTI Types",
    href: "/mbti",
    description:
      "Explore personality models, psychological traits and the theories behind individual differences. Learn how temperament, cognition and behavior intersect.",
  },
  {
    id: "clinical-personality-disorders",
    label: "Clinical & Personality Disorders",
    guide: "Personality Disorders",
    href: "/personality-disorders",
    description:
      "Explore personality disorders and the distinction between everyday traits and clinical patterns. Learn about diagnostic concepts without using them to label yourself or others.",
  },
  {
    id: "astrology-symbolic-systems",
    label: "Astrology & Synastry",
    guide: "How Natal Charts & Synastry Work: Reading Symbolic Architecture Without Fluff",
    href: "/guides/astrology-and-synastry",
    description:
      "Explore zodiac signs, natal charts and synastry as symbolic frameworks for reflection. Learn how astrology can provide optional context rather than scientific diagnosis.",
  },
  {
    id: "therapy-treatment-approaches",
    label: "Therapy & Treatment Approaches",
    guide: "Therapy & Treatment Approaches",
    href: "/therapy",
    description:
      "Explore evidence-based and depth-oriented therapy modalities—from CBT and DBT to IFS, EMDR, and psychodynamic therapy—and how they apply to personality patterns.",
  },
  {
    id: "personality-development-psychodynamic-theory",
    label: "Personality Development & Psychodynamic Theory",
    guide: "The Complete Guide to Personality Development: Stages, Structures & Adaptations",
    href: "/guides/personality-development",
    description:
      "Explore how personality takes shape, how psychological defenses develop, and how identity, relationships, and self-awareness evolve throughout life.",
  },
  {
    id: "anxiety-disorders",
    label: "Anxiety & Anxiety Disorders",
    guide: "Understanding Anxiety Disorders",
    href: "/anxiety-disorders",
    description:
      "Explore anxiety, panic, avoidance, and clinical anxiety disorders, with evidence-based treatment information and historical context for OCD and PTSD.",
  },
  {
    id: "trauma-and-stressor-disorders",
    label: "Trauma, Stressor-Related & Dissociative Disorders",
    guide: "Understanding Trauma, Stressor-Related & Dissociative Patterns",
    href: "/trauma",
    description:
      "Explore PTSD, complex PTSD, dissociation, DID, DPDR, developmental trauma, and protective adaptations through clinically grounded guides.",
  },
  {
    id: "neurodevelopmental-conditions",
    label: "Neurodevelopmental Conditions & Traits",
    guide: "Neurodevelopmental Conditions & Traits",
    href: "/neurodevelopmental",
    description:
      "Explore ADHD, autism, learning, communication, motor and tic disorders, alongside overlapping neurodivergent experiences.",
  },
  {
    id: "social-mechanics-and-influence",
    label: SOCIAL_MECHANICS_CATEGORY,
    guide: SOCIAL_MECHANICS_CATEGORY,
    href: "/guides/social-mechanics-and-influence",
    description:
      "Explore the psychology of power, language, perception, status, and social influence through evidence-based behavioral literacy.",
  },
  {
    id: "psychological-phenomena",
    label: PSYCHOLOGICAL_PHENOMENA_CATEGORY,
    guide: PSYCHOLOGICAL_PHENOMENA_CATEGORY,
    href: "/guides/psychological-phenomena",
    description:
      "Explore the psychology of everyday phenomena, including cognition, perception, memory, emotion, evolutionary hypotheses, and the behavioral mechanisms behind surprising human experiences.",
  },
] as const;

const allArticles = dossierArticles;

function topicFor(article: (typeof allArticles)[number]) {
  if (article.category === PSYCHOLOGICAL_PHENOMENA_CATEGORY) return "psychological-phenomena";
  if (article.category === SOCIAL_MECHANICS_CATEGORY) return "social-mechanics-and-influence";
  if (article.category === "Anxiety & Anxiety Disorders") return topics[6].id;
  if (article.category === "Personality Development & Psychodynamic Theory") return topics[5].id;
  if (article.category === "Therapy & Treatment Approaches") return topics[4].id;
  if (
    [
      "personality-traits-vs-personality-disorders",
      "psychopathy-vs-sociopathy-vs-antisocial-personality-disorder",
      "understanding-the-dark-triad",
    ].includes(article.slug)
  )
    return topics[2].id;
  if (/attachment|relationships/i.test(article.category)) return topics[0].id;
  if (/astrology|zodiac/i.test(article.category)) return topics[3].id;
  return topics[1].id;
}

export const searchIndex = allArticles.map((article, index) => ({
  article,
  index,
  topic: topicFor(article),
  text: [article.title, article.category, article.excerpt, ...article.content]
    .join(" ")
    .toLowerCase(),
}));

type Topic = (typeof topics)[number];

// Clinical hubs include the core overview and their published spokes, not just article case files.
const spokeCounts: Partial<Record<Topic["id"], number>> = {
  "clinical-personality-disorders": PERSONALITY_DISORDERS.length,
  "anxiety-disorders": publishedAnxietySlugs.length,
  "trauma-and-stressor-disorders": traumaTopics.length,
  "neurodevelopmental-conditions": neurodevelopmentalTopics.length,
};

export function topicLibraryHref(topic: Topic): string {
  return topic.id in spokeCounts ||
    topic.id === "therapy-treatment-approaches" ||
    topic.id === "social-mechanics-and-influence" ||
    topic.id === "psychological-phenomena"
    ? topic.href
    : "/articles/" + topic.id;
}

export function topicLibraryCount(topic: Topic): number {
  return (
    1 +
    (spokeCounts[topic.id] ?? 0) +
    searchIndex.filter((entry) => entry.topic === topic.id).length
  );
}
