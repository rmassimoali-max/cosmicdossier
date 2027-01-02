import { MachiavellianStrategyResults } from "@/components/assessments/MachiavellianStrategyResults";
import {
  MACHIAVELLIAN_STRATEGY_SLUG,
  MACHIAVELLIAN_STRATEGY_NAME,
  machiavellianStrategyFaq,
} from "@/lib/tests/machiavellian-strategy";
import { SchemaModesResults } from "@/components/assessments/SchemaModesResults";
import { SCHEMA_MODES_SLUG, schemaModesFaq } from "@/lib/tests/schema-modes";
import {
  createAssessmentCompletion,
  readAssessmentCompletion,
  sameAssessmentScores,
  assessmentStorageKey,
  writeAssessmentCompletion,
  type AssessmentCompletion,
  usesAssessmentCompletion,
} from "@/lib/assessment-completion";
import { useDossierSync } from "@/lib/dossier-sync-context";
import { dossierSnapshot, hydrateSavedResults } from "@/lib/dossier-state";
import { ExperientialInventoryEducation } from "@/components/assessments/ExperientialInventoryEducation";
import {
  CODEPENDENCY_SLUG,
  DISSOCIATION_SLUG,
  experientialInventory,
} from "@/lib/tests/experiential-inventories";
import { ArchetypeEmblem } from "@/components/cosmic/ArchetypeEmblem";
import { PsychopathyTraitsResults } from "@/components/assessments/PsychopathyTraitsResults";
import { SymbolicMetaphorAssessment } from "@/components/assessments/SymbolicMetaphorAssessment";
import { SymbolicMetaphorResults } from "@/components/assessments/SymbolicMetaphorResults";
import {
  narcissisticDynamicsFromScores,
  narcissisticTier,
} from "@/lib/tests/narcissistic-dynamics";
import { emotionalIdentityFluxFromScores } from "@/lib/tests/emotional-identity-flux";
import { RelationalApperceptionResults } from "@/components/assessments/RelationalApperceptionResults";
import { dimensionalPersonalityProfile } from "@/lib/tests/dimensional-personality-style";
import {
  perceptualProfile,
  perceptualCoverage,
  perceptualCoverageReflection,
  perceptualUnavailableLabel,
} from "@/lib/tests/perceptual-inkblot";
import { createFileRoute, Link, notFound, useNavigate } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { evolutionaryAvailability } from "@/lib/assessments/evolutionary/assessment.functions";
import { getCurrentAccount } from "@/lib/auth.functions";
import { saveAssessment } from "@/lib/saved-assessments.functions";
import { StarField } from "@/components/cosmic/StarField";
import { PerceptualInkblotAssessment } from "@/components/assessments/PerceptualInkblotAssessment";
import { RelationalApperceptionAssessment } from "@/components/assessments/RelationalApperceptionAssessment";
import { inkblotResponsesToAnswers } from "@/lib/tests/perceptual-inkblot";
import { Bar, CButton, SectionTitle } from "@/components/cosmic/ui";
import { Button } from "@/components/ui/button";
import {
  leadingCognitiveComparisons,
  cognitiveFunctionReflection,
} from "@/lib/cognitive-function-reflection";
import { ARCHETYPES } from "@/lib/archetypes";
import { articleBySlug } from "@/lib/articles";
import { depthGuideAssessments } from "@/lib/depthGuides";
import { canGenerateDossier, getSession, setSession, useSession } from "@/lib/session";
import { TESTS, testBySlug } from "@/lib/tests";
import { LEGACY_MBTI_TEST } from "@/lib/tests/mbti";
import { LEGACY_ENNEAGRAM_TEST } from "@/lib/tests/enneagram";
import { attachmentQuadrant, LEGACY_ATTACHMENT_TEST } from "@/lib/tests/attachment-style";
import { bandFor, decodeAnswers, encodeAnswers, scoreTest, type TestDef } from "@/lib/tests/types";

const narcissisticUrl = "https://www.cosmicdossier.com/tests/narcissistic-dynamics";

const narcissisticTitle = "Free Narcissism Test: Grandiose, Vulnerable & Communal | Cosmic Dossier";

const narcissisticDescription =
  "Explore grandiose, vulnerable, and communal narcissistic dynamics with a free 24-item self-report inventory and detailed self-esteem regulation profile.";

const narcissisticFaq = [
  {
    question: "What are the three types of narcissism measured here?",
    answer:
      "The inventory explores grandiose, vulnerable, and communal narcissistic dynamics. These describe overlapping strategies for regulating self-esteem, recognition, and personal significance.",
  },
  {
    question: "What is the difference between grandiose and vulnerable narcissism?",
    answer:
      "Grandiose narcissism emphasizes exceptional status, admiration, and interpersonal influence. Vulnerable narcissism emphasizes sensitivity to evaluation, shame, and protection of personal worth.",
  },
  {
    question: "What is communal narcissism?",
    answer:
      "Communal narcissism describes self-enhancement through perceived generosity, helpfulness, moral distinction, or exceptional contributions to others. Generosity alone does not indicate narcissism.",
  },
  {
    question: "Can someone express more than one narcissistic pattern?",
    answer:
      "Yes. Grandiose, vulnerable, and communal tendencies are overlapping dimensions rather than mutually exclusive categories.",
  },
  {
    question: "How is this narcissism test scored?",
    answer:
      "The inventory contains 24 statements, with eight items per subtype rated from one to five. Results include three subtype means, descriptive expression tiers, and an overall expression index. Percentages are normalized scores, not population percentiles.",
  },
  {
    question: "Can this test diagnose narcissistic personality disorder?",
    answer:
      "No. This is an original educational self-report inventory without established clinical validation. It does not diagnose narcissistic personality disorder.",
  },
  {
    question: "Is the Narcissistic Dynamics and Subtypes Inventory free?",
    answer:
      "Yes. The inventory is free, takes approximately four minutes, and results can be saved to your account and included in your Cosmic Dossier and PDF.",
  },
];

const narcissisticSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": narcissisticUrl + "#webpage",
      url: narcissisticUrl,
      name: narcissisticTitle,
      description: narcissisticDescription,
      inLanguage: "en",
      mainEntity: { "@id": narcissisticUrl + "#quiz" },
    },
    {
      "@type": "Quiz",
      "@id": narcissisticUrl + "#quiz",
      name: "Narcissistic Dynamics & Subtypes Inventory",
      url: narcissisticUrl,
      description: narcissisticDescription,
      isAccessibleForFree: true,
      educationalUse: "Self-reflection",
      inLanguage: "en",
    },
    {
      "@type": "FAQPage",
      "@id": narcissisticUrl + "#faq",
      mainEntity: narcissisticFaq.map(({ question, answer }) => ({
        "@type": "Question",
        name: question,
        acceptedAnswer: {
          "@type": "Answer",
          text: answer,
        },
      })),
    },
  ],
};

const fluxUrl = "https://www.cosmicdossier.com/tests/emotional-identity-flux";

const fluxTitle = "Free Emotional & Identity Flux Inventory (24 Items) | Cosmic Dossier";

const fluxDescription =
  "Explore emotional intensity, identity continuity, relational splitting, and abandonment sensitivity with a free 24-item self-report inventory.";

const fluxFaq = [
  {
    question: "What does the Emotional & Identity Flux Inventory measure?",
    answer:
      "It explores four dimensions: affective intensity and lability, identity continuity, polarized interpersonal evaluations, and abandonment sensitivity.",
  },
  {
    question: "What is relational splitting?",
    answer:
      "Relational splitting describes a tendency toward polarized evaluations of other people, particularly when emotional or interpersonal distress makes it difficult to integrate positive and negative qualities.",
  },
  {
    question: "What is identity diffusion?",
    answer:
      "Identity diffusion describes difficulties maintaining a coherent and continuous sense of self across changing emotional states, relationships, and circumstances.",
  },
  {
    question: "How is the Overall Flux Index calculated?",
    answer:
      "The index is the mean of all 24 responses on a scale from 1 to 5. Each of the four dimensions contains six equally weighted items.",
  },
  {
    question: "Can this assessment diagnose a personality disorder?",
    answer:
      "No. This original educational inventory has not undergone formal psychometric validation and cannot establish a clinical diagnosis.",
  },
  {
    question: "Can I include my results in my Cosmic Dossier?",
    answer:
      "Yes. You can save your results to your account and add them to your personal dossier for integrated psychological reflection.",
  },
];

const fluxSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Quiz",
      "@id": fluxUrl + "#quiz",
      name: "Emotional & Identity Flux Inventory",
      url: fluxUrl,
      description: fluxDescription,
      isAccessibleForFree: true,
      educationalUse: "Self-reflection",
      inLanguage: "en",
    },
    {
      "@type": "FAQPage",
      "@id": fluxUrl + "#faq",
      mainEntity: fluxFaq.map(({ question, answer }) => ({
        "@type": "Question",
        name: question,
        acceptedAnswer: {
          "@type": "Answer",
          text: answer,
        },
      })),
    },
  ],
};

const symbolicUrl = "https://www.cosmicdossier.com/tests/symbolic-metaphor";

const symbolicTitle = "Free Symbolic Metaphor & Archetypal Projection Test | Cosmic Dossier";

const symbolicDescription =
  "Explore your archetypal signature through 12 symbolic choices. Discover your preferences for structure, meaning, connection and autonomy in this free assessment.";

const symbolicSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": symbolicUrl + "#webpage",
      url: symbolicUrl,
      name: symbolicTitle,
      description: symbolicDescription,
      inLanguage: "en",
      mainEntity: { "@id": symbolicUrl + "#quiz" },
    },
    {
      "@type": "Quiz",
      "@id": symbolicUrl + "#quiz",
      name: "Symbolic Metaphor & Archetypal Projection",
      url: symbolicUrl,
      description: symbolicDescription,
      isAccessibleForFree: true,
      educationalUse: "Self-reflection",
      inLanguage: "en",
    },
  ],
};

const relationalUrl = "https://www.cosmicdossier.com/tests/relational-apperception";

const relationalTitle = "Free Relational Apperception Inventory | Cosmic Dossier";

const relationalFaq = [
  {
    question: "What is relational apperception?",
    answer:
      "Relational apperception describes how existing expectations and personal meanings shape interpretations of ambiguous interpersonal situations.",
  },
  {
    question: "How does the Relational Apperception Inventory work?",
    answer:
      "The inventory presents eight original illustrated scenes. Each scene asks you to identify its central interpersonal tension and select an expected resolution, for sixteen responses in total.",
  },
  {
    question: "What are the four relational narrative lenses?",
    answer:
      "The four lenses are Hypervigilant / Abandonment, Autonomous / Self-Protective, Enmeshed / Caretaking and Grounded / Mutual Agency. Each response contributes one point to a single lens.",
  },
  {
    question: "What is the Narrative Agency Index?",
    answer:
      "The index represents the percentage of your eight selected resolutions that emphasize mutual agency, direct communication and reciprocal boundaries. It describes your selected endings rather than your overall relationship abilities.",
  },
  {
    question: "Is this the official Thematic Apperception Test?",
    answer:
      "No. This is an original structured educational inventory inspired by thematic apperception and object-relations theory. It is not the clinical TAT or a validated diagnostic instrument.",
  },
  {
    question: "How is this different from an attachment style test?",
    answer:
      "Attachment assessments explore reported expectations and behaviors in close relationships. This inventory explores selected interpretations and anticipated outcomes of ambiguous illustrated scenes.",
  },
  {
    question: "Can I save my results and include them in my Cosmic Dossier?",
    answer:
      "Yes. The inventory is free, takes approximately four minutes, and its results can be saved to your account and incorporated into your integrated dossier and PDF.",
  },
];

const relationalSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": relationalUrl + "#webpage",
      url: relationalUrl,
      name: relationalTitle,
      inLanguage: "en",
      mainEntity: { "@id": relationalUrl + "#quiz" },
    },
    {
      "@type": "Quiz",
      "@id": relationalUrl + "#quiz",
      name: "Relational Apperception Inventory",
      url: relationalUrl,
      description:
        "An original educational inventory with eight illustrated interpersonal scenes and sixteen structured narrative choices.",
      isAccessibleForFree: true,
      educationalUse: "Self-reflection",
      inLanguage: "en",
    },
    {
      "@type": "FAQPage",
      "@id": relationalUrl + "#faq",
      mainEntity: relationalFaq.map(({ question, answer }) => ({
        "@type": "Question",
        name: question,
        acceptedAnswer: {
          "@type": "Answer",
          text: answer,
        },
      })),
    },
  ],
};

const dimensionalUrl = "https://www.cosmicdossier.com/tests/dimensional-personality-style";

const dimensionalFaq = [
  {
    question: "What is dimensional personality assessment?",
    answer:
      "Dimensional assessment describes personality traits along continuous scales rather than assigning people to fixed diagnostic categories.",
  },
  {
    question: "What are the five maladaptive personality trait domains?",
    answer:
      "Negative Affectivity, Detachment, Antagonism, Disinhibition and Psychoticism are the five broad trait domains described in the DSM-5 Alternative Model for Personality Disorders.",
  },
  {
    question: "How is this assessment different from the Big Five?",
    answer:
      "The Big Five describes broad normal-range personality traits. This inventory focuses on maladaptive trait tendencies. The models overlap but are not interchangeable.",
  },
  {
    question: "Is this the official PID-5-BF?",
    answer:
      "No. This is an original Cosmic Dossier inventory inspired by the same dimensional personality framework, not the official PID-5-BF or a validated equivalent.",
  },
  {
    question: "Can this assessment diagnose a personality disorder?",
    answer:
      "No. Clinical diagnosis requires professional assessment of personality functioning, history, impairment and other relevant factors.",
  },
  {
    question: "How are personality trait elevations calculated?",
    answer:
      "Five items per domain are scored from zero to three and averaged. The overall index averages all 25 responses. Elevation bands are descriptive, not clinical cutoffs or population percentiles.",
  },
  {
    question: "Can I save my results and include them in my Cosmic Dossier?",
    answer:
      "Yes. The assessment is free, results can be saved to your account, and completed scores can contribute to your integrated dossier and PDF.",
  },
];

const dimensionalSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Quiz",
      "@id": dimensionalUrl + "#quiz",
      name: "Dimensional Personality Style Inventory",
      url: dimensionalUrl,
      description: "An original 25-item educational personality trait assessment.",
      isAccessibleForFree: true,
      educationalUse: "Self-reflection",
      inLanguage: "en",
    },
    {
      "@type": "FAQPage",
      "@id": dimensionalUrl + "#faq",
      mainEntity: dimensionalFaq.map(({ question, answer }) => ({
        "@type": "Question",
        name: question,
        acceptedAnswer: {
          "@type": "Answer",
          text: answer,
        },
      })),
    },
  ],
};

export const Route = createFileRoute("/tests/$slug")({
  validateSearch: (
    search: Record<string, unknown>,
  ): { r: string | undefined; person: 1 | 2 | undefined; retake?: boolean } => {
    const raw = search["r"];
    // Accept both the JSON-quoted form the app generates and a bare pasted value.
    const r = typeof raw === "string" ? raw : typeof raw === "number" ? String(raw) : undefined;
    const person = Number(search["person"]) === 2 ? (2 as const) : (1 as const);
    return {
      r,
      person: search["person"] == null ? undefined : person,
      ...(search["retake"] === true || search["retake"] === "true" ? { retake: true } : {}),
    };
  },
  loader: async ({ params }) => {
    // Only the slug crosses the SSR boundary — the TestDef itself contains
    // functions, which cannot be serialized through a loader.
    if (!testBySlug(params.slug)) throw notFound();
    const evolutionaryAvailable =
      params.slug === "dimensional-personality-style"
        ? (await evolutionaryAvailability()).available
        : false;
    return { slug: params.slug, evolutionaryAvailable };
  },
  head: ({ loaderData }) => {
    const test = loaderData ? testBySlug(loaderData.slug) : undefined;
    if (!test) {
      return { meta: [{ title: "Test not found — Cosmic Dossier" }] };
    }
    if (usesAssessmentCompletion(test.slug)) {
      const url = `https://www.cosmicdossier.com/tests/${test.slug}`;
      const title =
        test.slug === SCHEMA_MODES_SLUG
          ? "Free Schema Modes Inventory (36 Items) | Cosmic Dossier"
          : "Free Machiavellian Strategy Test (24 Items) | Cosmic Dossier";
      const faq = test.slug === SCHEMA_MODES_SLUG ? schemaModesFaq : machiavellianStrategyFaq;
      const description = test.metaDescription ?? test.tagline;
      return {
        meta: [
          { title },
          { name: "description", content: description },
          { property: "og:title", content: title },
          { property: "og:description", content: description },
          { property: "og:type", content: "website" },
          { name: "twitter:card", content: "summary_large_image" },
          { name: "twitter:title", content: title },
          { name: "twitter:description", content: description },
        ],
        scripts: [
          {
            type: "application/ld+json",
            children: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "Quiz",
                  "@id": url + "#quiz",
                  name: test.name,
                  url,
                  description,
                  educationalUse: "Self-reflection",
                  isAccessibleForFree: true,
                  inLanguage: "en",
                },
                {
                  "@type": "WebApplication",
                  "@id": url + "#app",
                  name: test.name,
                  url,
                  description,
                  applicationCategory: "EducationalApplication",
                  operatingSystem: "Any",
                  isAccessibleForFree: true,
                  offers: { "@type": "Offer", price: 0, priceCurrency: "USD" },
                },
                {
                  "@type": "FAQPage",
                  "@id": url + "#faq",
                  mainEntity: faq.map(({ question, answer }) => ({
                    "@type": "Question",
                    name: question,
                    acceptedAnswer: { "@type": "Answer", text: answer },
                  })),
                },
              ],
            }),
          },
        ],
      };
    }
    const inventory = experientialInventory(test.slug);
    if (inventory) {
      const url = `https://www.cosmicdossier.com/tests/${test.slug}`;
      const title = `Free ${test.name} (${test.items.length} Items) | Cosmic Dossier`;
      const description = test.metaDescription ?? test.tagline;
      return {
        meta: [
          { title },
          { name: "description", content: description },
          { property: "og:title", content: title },
          { property: "og:description", content: description },
          { property: "og:type", content: "website" },
          { name: "twitter:card", content: "summary_large_image" },
          { name: "twitter:title", content: title },
          { name: "twitter:description", content: description },
        ],
        scripts: [
          {
            type: "application/ld+json",
            children: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "WebPage",
                  "@id": url + "#webpage",
                  url,
                  name: title,
                  description,
                  inLanguage: "en",
                  mainEntity: { "@id": url + "#quiz" },
                },
                {
                  "@type": "Quiz",
                  "@id": url + "#quiz",
                  url,
                  name: test.name,
                  description,
                  educationalUse: "Self-reflection",
                  isAccessibleForFree: true,
                  inLanguage: "en",
                  about: test.dimensions.map((d) => d.label),
                },
                {
                  "@type": "FAQPage",
                  "@id": url + "#faq",
                  mainEntity: inventory.faq.map(({ question, answer }) => ({
                    "@type": "Question",
                    name: question,
                    acceptedAnswer: { "@type": "Answer", text: answer },
                  })),
                },
              ],
            }),
          },
        ],
      };
    }
    if (test.slug === "emotional-identity-flux") {
      return {
        scripts: [
          {
            type: "application/ld+json",
            children: JSON.stringify(fluxSchema),
          },
        ],
        meta: [
          { title: fluxTitle },
          { name: "description", content: fluxDescription },
          { property: "og:title", content: fluxTitle },
          { property: "og:description", content: fluxDescription },
          { property: "og:type", content: "website" },
          { name: "twitter:card", content: "summary_large_image" },
          { name: "twitter:title", content: fluxTitle },
          { name: "twitter:description", content: fluxDescription },
        ],
      };
    }

    if (test.slug === "symbolic-metaphor") {
      return {
        scripts: [
          {
            type: "application/ld+json",
            children: JSON.stringify(symbolicSchema),
          },
        ],
        meta: [
          { title: symbolicTitle },
          { name: "description", content: symbolicDescription },
          { property: "og:title", content: symbolicTitle },
          { property: "og:description", content: symbolicDescription },
          { property: "og:type", content: "website" },
          { name: "twitter:card", content: "summary_large_image" },
          { name: "twitter:title", content: symbolicTitle },
          { name: "twitter:description", content: symbolicDescription },
        ],
      };
    }

    if (test.slug === "narcissistic-dynamics") {
      return {
        scripts: [
          {
            type: "application/ld+json",
            children: JSON.stringify(narcissisticSchema),
          },
        ],
        meta: [
          { title: narcissisticTitle },
          { name: "description", content: narcissisticDescription },
          { property: "og:title", content: narcissisticTitle },
          { property: "og:description", content: narcissisticDescription },
          { property: "og:type", content: "website" },
          { name: "twitter:card", content: "summary_large_image" },
          { name: "twitter:title", content: narcissisticTitle },
          { name: "twitter:description", content: narcissisticDescription },
        ],
      };
    }

    return {
      scripts:
        test.slug === "locus-of-control-agency"
          ? [
              {
                type: "application/ld+json",
                children: JSON.stringify({
                  "@context": "https://schema.org",
                  "@graph": [
                    {
                      "@type": "WebApplication",
                      name: test.name,
                      url: "https://www.cosmicdossier.com/tests/locus-of-control-agency",
                      applicationCategory: "EducationalApplication",
                      operatingSystem: "Any",
                      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
                    },
                    {
                      "@type": "Quiz",
                      name: test.name,
                      educationalUse: "Non-diagnostic self-reflection",
                      about: test.dimensions.map((dimension) => dimension.label),
                      isAccessibleForFree: true,
                    },
                  ],
                }),
              },
            ]
          : test.slug === "relational-apperception"
            ? [{ type: "application/ld+json", children: JSON.stringify(relationalSchema) }]
            : test.slug === "dimensional-personality-style"
              ? [{ type: "application/ld+json", children: JSON.stringify(dimensionalSchema) }]
              : test.slug === "perceptual-inkblot"
                ? [{ type: "application/ld+json", children: JSON.stringify(inkblotFaqSchema) }]
                : test.slug === "attachment-style"
                  ? [{ type: "application/ld+json", children: JSON.stringify(attachmentFaqSchema) }]
                  : test.slug === "big-five"
                    ? [{ type: "application/ld+json", children: JSON.stringify(bigFiveFaqSchema) }]
                    : test.slug === "dark-triad"
                      ? [{ type: "application/ld+json", children: JSON.stringify(sd3Schema) }]
                      : [],
      meta: [
        {
          title:
            test.slug === "relational-apperception"
              ? relationalTitle
              : test.slug === "perceptual-inkblot"
                ? "Bilateral Perceptual & Associative Style Inventory | Cosmic Dossier"
                : test.slug === "intolerance-of-uncertainty"
                  ? "Intolerance of Uncertainty Test (IUS-12) | Cosmic Dossier"
                  : test.slug === "dark-triad"
                    ? "Free Dark Triad Test (27-Question SD3 Quiz) | Cosmic Dossier"
                    : test.slug === "big-five"
                      ? "Free Big Five Personality Test (OCEAN) | Cosmic Dossier"
                      : test.slug === "attachment-style"
                        ? "Free Adult Attachment Style Test | Cosmic Dossier"
                        : `Free ${test.name}${test.name.endsWith("Test") ? "" : " Test"} | Cosmic Dossier`,
        },
        { name: "description", content: test.metaDescription ?? test.tagline },
        {
          property: "og:title",
          content:
            test.slug === "relational-apperception"
              ? relationalTitle
              : `Free ${test.name}${test.name.endsWith("Test") ? "" : " Test"} (${test.items.length} Questions) | Cosmic Dossier`,
        },
        { property: "og:description", content: test.metaDescription ?? test.whatItMeasures },
        { property: "og:type", content: "website" },
        ...(test.slug === "relational-apperception"
          ? [
              { name: "twitter:title", content: relationalTitle },
              {
                name: "twitter:description",
                content: test.metaDescription ?? test.tagline,
              },
            ]
          : []),
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: TestPage,
});

type Phase = "intro" | "quiz" | "results";
const waveTwoPrivate = [
  "social-anxiety-traits",
  "self-compassion",
  "alexithymia",
  "psychological-flexibility",
  "defense-mechanisms",
  "maladaptive-schemas",
  SCHEMA_MODES_SLUG,
  MACHIAVELLIAN_STRATEGY_SLUG,
];

const waveReading: Record<string, [string, string][]> = {
  [MACHIAVELLIAN_STRATEGY_SLUG]: [
    ["/tests/dark-triad", "Dark Triad"],
    ["/tests/narcissistic-dynamics", "Narcissistic Dynamics & Subtypes"],
    ["/tests/psychopathy-traits", "Primary vs. Secondary Psychopathy Traits"],
    ["/articles/understanding-the-dark-triad", "Understanding the Dark Triad"],
    ["/tests/locus-of-control-agency", "Locus of Control & Agency"],
  ],
  "dark-triad": [[`/tests/${MACHIAVELLIAN_STRATEGY_SLUG}`, MACHIAVELLIAN_STRATEGY_NAME]],
  "narcissistic-dynamics": [[`/tests/${MACHIAVELLIAN_STRATEGY_SLUG}`, MACHIAVELLIAN_STRATEGY_NAME]],
  "psychopathy-traits": [[`/tests/${MACHIAVELLIAN_STRATEGY_SLUG}`, MACHIAVELLIAN_STRATEGY_NAME]],
  "locus-of-control-agency": [
    [
      "/articles/psychological-reactance-and-autonomy-threat",
      "The Psychology of Resistance: Autonomy Threat and Compliance",
    ],
    ["/articles/psychological-reactance", "Psychological Reactance"],
    ["/articles/what-resilience-really-means", "What Resilience Really Means"],
    ["/articles/why-some-people-overanalyze-everything", "Why Some People Overanalyze Everything"],
  ],
  "social-anxiety-traits": [
    ["/anxiety-disorders/social-anxiety-disorder", "Social anxiety disorder"],
    ["/articles/introversion-vs-social-anxiety", "Introversion versus social anxiety"],
    ["/tests/rejection-sensitivity", "Rejection sensitivity"],
  ],
  "self-compassion": [
    ["/articles/schema-therapy", "Schema therapy"],
    ["/tests/perfectionism", "Perfectionism"],
    ["/tests/resilience", "Resilience"],
  ],
  alexithymia: [
    [
      "/articles/emotional-intelligence-what-it-is-and-isnt",
      "Understanding emotional intelligence",
    ],
    ["/tests/emotional-intelligence", "Emotional intelligence"],
    ["/articles/psychodynamic-therapy", "Psychodynamic therapy"],
  ],
  "psychological-flexibility": [
    ["/articles/acceptance-and-commitment-therapy-act", "Acceptance and commitment therapy"],
    ["/tests/intolerance-of-uncertainty", "Intolerance of uncertainty"],
    ["/tests/resilience", "Resilience"],
  ],
  [SCHEMA_MODES_SLUG]: [
    ["/articles/schema-therapy", "Schema therapy"],
    ["/articles/defense-mechanisms-examples", "Defense mechanisms and examples"],
    ["/articles/what-actually-happens-during-an-attachment-trigger", "Attachment triggers"],
    ["/attachment", "Attachment theory"],
    ["/tests/maladaptive-schemas", "Maladaptive schemas"],
    ["/tests/defense-mechanisms", "Defense mechanisms"],
    ["/tests/emotional-identity-flux", "Emotional & Identity Flux"],
  ],
  "emotional-identity-flux": [["/tests/schema-modes", "Schema Modes Inventory"]],
  "defense-mechanisms": [
    ["/tests/schema-modes", "Schema Modes Inventory"],
    ["/articles/psychodynamic-therapy", "Psychodynamic therapy"],
    ["/guides/personality-development", "Personality development"],
    ["/tests/maladaptive-schemas", "Maladaptive schemas"],
  ],
  "maladaptive-schemas": [
    ["/tests/schema-modes", "Schema Modes Inventory"],
    ["/articles/schema-therapy", "Schema therapy"],
    ["/trauma/attachment-trauma", "Attachment and developmental trauma"],
    ["/tests/defense-mechanisms", "Defense mechanisms"],
  ],
};
const waveRelated: Record<string, string[]> = {
  [MACHIAVELLIAN_STRATEGY_SLUG]: [
    "dark-triad",
    "narcissistic-dynamics",
    "psychopathy-traits",
    "locus-of-control-agency",
  ],
  "dark-triad": [MACHIAVELLIAN_STRATEGY_SLUG, "narcissistic-dynamics", "psychopathy-traits"],
  "narcissistic-dynamics": [MACHIAVELLIAN_STRATEGY_SLUG, "dark-triad", "psychopathy-traits"],
  [SCHEMA_MODES_SLUG]: [
    "maladaptive-schemas",
    "defense-mechanisms",
    "emotional-identity-flux",
    "attachment-style",
  ],
  "emotional-identity-flux": [SCHEMA_MODES_SLUG, "attachment-style", "maladaptive-schemas"],
  [DISSOCIATION_SLUG]: ["alexithymia", "psychological-flexibility", "emotional-identity-flux"],
  [CODEPENDENCY_SLUG]: ["attachment-style", "rejection-sensitivity", "maladaptive-schemas"],
  "locus-of-control-agency": [
    "big-five",
    "psychological-flexibility",
    "intolerance-of-uncertainty",
    "defense-mechanisms",
  ],
  "psychopathy-traits": [
    MACHIAVELLIAN_STRATEGY_SLUG,
    "dark-triad",
    "narcissistic-dynamics",
    "emotional-identity-flux",
    "dimensional-personality-style",
  ],
  "relational-apperception": ["perceptual-inkblot", "attachment-style", "maladaptive-schemas"],
  "dimensional-personality-style": ["big-five", "attachment-style", "maladaptive-schemas"],
  "social-anxiety-traits": [
    "rejection-sensitivity",
    "attachment-style",
    "intolerance-of-uncertainty",
  ],
  "self-compassion": ["perfectionism", "resilience", "maladaptive-schemas"],
  alexithymia: ["emotional-intelligence", "defense-mechanisms", "psychological-flexibility"],
  "psychological-flexibility": ["intolerance-of-uncertainty", "self-compassion", "resilience"],
  "defense-mechanisms": [
    "maladaptive-schemas",
    SCHEMA_MODES_SLUG,
    "attachment-style",
    "alexithymia",
  ],
  "maladaptive-schemas": [
    "defense-mechanisms",
    SCHEMA_MODES_SLUG,
    "attachment-style",
    "self-compassion",
  ],
};

function TestPage() {
  const sync = useDossierSync();
  const { slug, evolutionaryAvailable } = Route.useLoaderData();
  const test = testBySlug(slug);
  if (!test) throw notFound();
  const { r, person, retake } = Route.useSearch();
  const legacyTest = [LEGACY_MBTI_TEST, LEGACY_ATTACHMENT_TEST, LEGACY_ENNEAGRAM_TEST].find(
    (candidate) => candidate.slug === slug,
  );
  const activeTest =
    legacyTest && r && decodeAnswers(legacyTest.items, r, legacyTest.scale) ? legacyTest : test;
  return (
    <TestFlow
      key={`${slug}:${r ?? ""}:${person ?? 1}:${retake ?? false}:${usesAssessmentCompletion(slug) ? (sync.accountId ?? "guest") : ""}`}
      test={activeTest}
      evolutionaryAvailable={evolutionaryAvailable}
      r={r}
      retake={retake ?? false}
      person={person ?? 1}
    />
  );
}

function TestFlow({
  test,
  evolutionaryAvailable,
  r,
  person,
  retake,
}: {
  test: TestDef;
  evolutionaryAvailable: boolean;
  r: string | undefined;
  person: 1 | 2;
  retake?: boolean;
}) {
  const navigate = useNavigate();
  const getAccount = useServerFn(getCurrentAccount);
  const save = useServerFn(saveAssessment);
  const sync = useDossierSync();
  const [saveStatus, setSaveStatus] = useState<"idle" | "saving" | "saved" | "error" | "sign-in">(
    "idle",
  );

  const saveToAccount = async () => {
    if (!scores || !test.dossierPatch || saveStatus === "saving") return;
    setSaveStatus("saving");
    try {
      const account = await getAccount();
      if (!account.email) {
        setSaveStatus("sign-in");
        return;
      }
      const saved = await save({
        data: {
          assessmentSlug: test.slug,
          displayLabel: test.slug === "dark-triad" ? "Dark Triad (SD3 · 27 items)" : test.name,
          scores,
        },
      });
      if (sync.status === "ready" && sync.accountId === account.accountId && person === 1) {
        setSession((current) => ({
          ...current,
          ...hydrateSavedResults(dossierSnapshot(current), [saved]),
        }));
      }
      setSaveStatus("saved");
    } catch {
      setSaveStatus("error");
    }
  };

  const automaticCompletion = usesAssessmentCompletion(test.slug);
  const completionReady = !automaticCompletion || sync.status === "ready";
  const autosave = waveTwoPrivate.includes(test.slug);
  const [completion, setCompletion] = useState<AssessmentCompletion | null>(null);
  const [retryCompletion, setRetryCompletion] = useState(0);
  const attempted = useRef<string | null>(null);
  const privateResult = [
    ...waveTwoPrivate,
    DISSOCIATION_SLUG,
    CODEPENDENCY_SLUG,
    "emotional-identity-flux",
    "narcissistic-dynamics",
    "psychopathy-traits",
    "dimensional-personality-style",
    "perceptual-inkblot",
    "relational-apperception",
    "symbolic-metaphor",
    "intolerance-of-uncertainty",
    "locus-of-control-agency",
    "rejection-sensitivity",
    "cognitive-functions",
    "perfectionism",
  ].includes(test.slug);
  const storageKey = automaticCompletion
    ? assessmentStorageKey(test.slug, sync.accountId, person)
    : test.slug === "intolerance-of-uncertainty"
      ? `cosmic-uncertainty-v1:${person}`
      : `cosmic-${test.slug}-v1:${person}`;
  const sharedAnswers = useMemo(
    () => (!privateResult && r ? decodeAnswers(test.items, r, test.scale) : null),
    [test, r, privateResult],
  );

  const [phase, setPhase] = useState<Phase>(sharedAnswers ? "results" : "intro");
  const [answers, setAnswers] = useState<Record<string, number>>(sharedAnswers ?? {});
  const [storageReady, setStorageReady] = useState(false);
  const [copied, setCopied] = useState(false);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    if (!completionReady) return;
    if (autosave) {
      try {
        if (retake) {
          window.localStorage.removeItem(storageKey);
          window.localStorage.setItem(storageKey + ":draft", "{}");
          setPhase("quiz");
          void navigate({
            to: "/tests/$slug",
            params: { slug: test.slug },
            search: { r: undefined, person },
            replace: true,
          });
        } else {
          const stored = window.localStorage.getItem(storageKey);
          const restored = stored ? decodeAnswers(test.items, stored, test.scale) : null;
          if (restored) {
            if (automaticCompletion) {
              const saved = readAssessmentCompletion(test.slug, storageKey);
              const restoredScores = scoreTest(test, restored);
              const receipt =
                saved && sameAssessmentScores(saved.scores, restoredScores)
                  ? saved
                  : createAssessmentCompletion(test.slug, restoredScores);
              writeAssessmentCompletion(storageKey, receipt);
              setCompletion(receipt);
            }
            setAnswers(restored);
            setPhase("results");
          } else {
            const raw: unknown = JSON.parse(
              window.localStorage.getItem(storageKey + ":draft") ?? "null",
            );
            if (raw && typeof raw === "object") {
              const draft = raw as Record<string, unknown>;
              const valid: Record<string, number> = {};
              for (const item of test.items) {
                const value = draft[item.id];
                if (
                  typeof value === "number" &&
                  Number.isInteger(value) &&
                  value >= test.scale.min &&
                  value <= test.scale.max
                )
                  valid[item.id] = value;
              }
              if (Object.keys(valid).length || Object.keys(draft).length === 0) {
                setAnswers(valid);
                setPhase("quiz");
              }
            }
          }
        }
      } catch {
        /* optional local storage */
      }
      setStorageReady(true);
      return;
    }
    if (!privateResult || retake) return;
    try {
      const stored = window.localStorage.getItem(storageKey);
      const restored = stored ? decodeAnswers(test.items, stored, test.scale) : null;
      if (restored) {
        setAnswers(restored);
        setPhase("results");
      }
    } catch {
      /* Results remain usable without storage. */
    }
  }, [
    privateResult,
    storageKey,
    test,
    retake,
    autosave,
    navigate,
    person,
    automaticCompletion,
    completionReady,
  ]);

  useEffect(() => {
    if (!autosave || !storageReady || phase !== "quiz") return;
    try {
      window.localStorage.setItem(storageKey + ":draft", JSON.stringify(answers));
    } catch {
      /* optional local storage */
    }
  }, [autosave, storageReady, phase, storageKey, answers]);

  const answered = test.items.filter((q) => answers[q.id] != null).length;
  const complete = answered === test.items.length;
  const scores = useMemo(
    () => (complete ? scoreTest(test, answers) : null),
    [test, answers, complete],
  );

  useEffect(() => {
    if (
      !automaticCompletion ||
      sync.status !== "ready" ||
      phase !== "results" ||
      !completion ||
      !scores
    )
      return;
    if (!sameAssessmentScores(completion.scores, scores)) return;
    if (completion.saved) {
      setSaveStatus("saved");
      setAdded(true);
      return;
    }
    const attempt = `${completion.id}:${retryCompletion}`;
    if (attempted.current === attempt) return;
    attempted.current = attempt;
    setSaveStatus("saving");
    const persist = async () => {
      try {
        // Account Saved Assessments are Person 1 only. Person 2 belongs to the
        // existing Dossier profile and must never overwrite Person 1.
        if (person === 2 && !getSession().p2) throw new Error("Person 2 profile unavailable.");
        if (sync.accountId && person === 1) {
          await save({
            data: {
              assessmentSlug: test.slug,
              displayLabel: test.name,
              scores,
              completionId: completion.id,
              expectedAccountId: sync.accountId,
            },
          });
        }
        setSession((current) => {
          const subject = person === 2 ? current.p2 : current.p1;
          if (!subject) return current;
          const next = {
            ...subject,
            assessmentResults: { ...subject.assessmentResults, [test.slug]: scores },
            assessmentSources: { ...subject.assessmentSources, [test.slug]: test.name },
          };
          return {
            ...current,
            ...(person === 2 ? { p2: next } : { p1: next }),
            dossier: undefined,
          };
        });
        const saved = { ...completion, saved: true };
        writeAssessmentCompletion(storageKey, saved);
        setCompletion(saved);
        setAdded(true);
        setSaveStatus("saved");
      } catch {
        setSaveStatus("error");
      }
    };
    void persist();
  }, [
    automaticCompletion,
    sync.status,
    sync.accountId,
    phase,
    completion,
    scores,
    retryCompletion,
    person,
    save,
    storageKey,
    test.name,
    test.slug,
  ]);

  const finish = () => {
    if (!complete || (automaticCompletion && (!scores || sync.status !== "ready"))) return;
    if (automaticCompletion && scores) {
      const next = createAssessmentCompletion(test.slug, scores);
      writeAssessmentCompletion(storageKey, next);
      setCompletion(next);
      setSaveStatus("idle");
    }
    const encoded = encodeAnswers(test.items, answers);
    if (privateResult) {
      try {
        window.localStorage.setItem(storageKey, encoded);
        if (autosave) window.localStorage.removeItem(storageKey + ":draft");
      } catch {
        /* optional storage */
      }
      setPhase("results");
      return;
    }
    void navigate({
      to: "/tests/$slug",
      params: { slug: test.slug },
      search: { r: encoded, person },
      replace: true,
    });
    setPhase("results");
  };

  const share = async () => {
    const url = window.location.href;
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  const addToDossier = () => {
    if (sync.status !== "ready") return;
    if (person === 2 && !getSession().p2) return;
    if (test.dossierPatch && scores) {
      const patch = test.dossierPatch(scores);
      const sourceName =
        test.slug === "big-five"
          ? "Mini-IPIP · 20 items"
          : test.slug === "resilience" && test.items.length === 12
            ? "Exploratory Resilience Reflection · v2 (12 original items)"
            : test.slug === "attachment-style"
              ? "Library Attachment · two dimensions"
              : test.slug === "dark-triad"
                ? "Short Dark Triad (SD3) · 27 items"
                : autosave
                  ? `${test.name} · ${test.items.length} original items`
                  : test.name;
      setSession((s) =>
        person === 2
          ? {
              ...s,
              p2: s.p2
                ? {
                    ...s.p2,
                    ...patch,
                    assessmentResults: {
                      ...s.p2.assessmentResults,
                      ...patch.assessmentResults,
                    },
                    assessmentSources: {
                      ...s.p2.assessmentSources,
                      [test.slug]: sourceName,
                    },
                  }
                : s.p2,
              dossier: undefined,
            }
          : {
              ...s,
              p1: {
                ...s.p1,
                ...patch,
                assessmentResults: {
                  ...s.p1.assessmentResults,
                  ...patch.assessmentResults,
                },
                assessmentSources: {
                  ...s.p1.assessmentSources,
                  [test.slug]: sourceName,
                },
              },
              dossier: undefined,
            },
      );
      setAdded(true);
    }
  };

  return (
    <main className="relative min-h-screen">
      <StarField count={40} />
      <div className="relative mx-auto max-w-3xl px-5 py-16">
        <Link to="/tests" className="text-xs text-muted-foreground hover:text-primary">
          ← Test Library
        </Link>

        {phase === "intro" ? (
          <Intro
            test={test}
            onStart={() => setPhase("quiz")}
            startDisabled={automaticCompletion && (!storageReady || sync.status !== "ready")}
          />
        ) : null}
        {automaticCompletion && sync.status !== "ready" && (
          <p className="mt-4 text-sm text-muted-foreground" role="status">
            {sync.status === "loading" ? (
              "Loading your profile…"
            ) : (
              <>
                Could not load your profile.{" "}
                <button className="text-primary underline" onClick={sync.retry}>
                  Retry
                </button>
              </>
            )}
          </p>
        )}

        {phase === "quiz" && test.slug === "perceptual-inkblot" ? (
          <div className="mt-8 space-y-6">
            <SectionTitle as="h1" kicker="10 original plates · 20 responses">
              {test.name}
            </SectionTitle>
            <PerceptualInkblotAssessment
              onComplete={(result) => {
                const nextAnswers = inkblotResponsesToAnswers(result.responses);
                setAnswers(nextAnswers);
                try {
                  window.localStorage.setItem(storageKey, encodeAnswers(test.items, nextAnswers));
                } catch {
                  /* Results remain usable without local storage. */
                }
                setPhase("results");
              }}
            />
          </div>
        ) : null}

        {phase === "quiz" && test.slug === "relational-apperception" ? (
          <div className="mt-8 space-y-6">
            <SectionTitle as="h1" kicker="8 original plates · 16 responses">
              {test.name}
            </SectionTitle>

            <RelationalApperceptionAssessment
              onComplete={(nextAnswers) => {
                setAnswers(nextAnswers);

                try {
                  window.localStorage.setItem(storageKey, encodeAnswers(test.items, nextAnswers));
                } catch {
                  /* Results remain usable without local storage. */
                }

                setPhase("results");
              }}
            />
          </div>
        ) : null}

        {phase === "quiz" && test.slug === "symbolic-metaphor" ? (
          <div className="mt-8 space-y-6">
            <SectionTitle as="h1" kicker="12 symbolic choices · ~3 minutes">
              {test.name}
            </SectionTitle>

            <SymbolicMetaphorAssessment
              onComplete={(nextAnswers) => {
                setAnswers(nextAnswers);

                try {
                  window.localStorage.setItem(storageKey, encodeAnswers(test.items, nextAnswers));
                } catch {
                  /* Results remain usable without local storage. */
                }

                setPhase("results");
              }}
            />
          </div>
        ) : null}

        {phase === "quiz" &&
        !["perceptual-inkblot", "relational-apperception", "symbolic-metaphor"].includes(
          test.slug,
        ) ? (
          <>
            <div className="mt-8">
              <SectionTitle as="h1" kicker={`${test.items.length} items · ${test.minutes}`}>
                {test.name}
              </SectionTitle>
              <p className="-mt-2 mb-8 text-sm text-muted-foreground">
                Answer as you actually are, not as you would like to be.
              </p>
            </div>

            <div className="sticky top-0 z-10 -mx-5 mb-6 bg-background/80 px-5 py-3 backdrop-blur">
              <Bar
                label="Progress"
                value={answered}
                max={test.items.length}
                caption={`${answered}/${test.items.length}`}
              />
            </div>

            <div className="space-y-4">
              {test.items.map((q, i) => (
                <div key={q.id} className="panel p-6">
                  <p className="font-display text-xl text-foreground">
                    <span className="mr-2 font-mono text-xs text-primary/70">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {q.text}
                  </p>
                  <div
                    className={
                      test.answerMode === "choice"
                        ? "mt-4 grid gap-2 sm:grid-cols-2"
                        : test.slug === "attachment-style"
                          ? "mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4 md:grid-cols-7"
                          : test.slug === "dimensional-personality-style"
                            ? "mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4"
                            : test.slug === "dark-triad"
                              ? "mt-4 grid grid-cols-2 gap-2 sm:grid-cols-5"
                              : "mt-4 flex flex-wrap gap-2"
                    }
                  >
                    {(test.answerMode === "choice"
                      ? (q.choices?.map((choice) => choice.text) ?? [])
                      : test.scale.labels
                    ).map((label, idx) => {
                      const value = test.scale.min + idx;
                      const active = answers[q.id] === value;
                      return (
                        <Button
                          variant="ghost"
                          aria-pressed={active}
                          key={label}
                          onClick={() => setAnswers((a) => ({ ...a, [q.id]: value }))}
                          className={`${test.answerMode === "choice" ? "h-auto min-h-12 justify-start whitespace-normal rounded-lg px-4 py-3 text-left text-sm" : test.slug === "attachment-style" ? "h-auto min-h-12 w-full whitespace-normal break-normal rounded-lg px-1.5 py-2 text-center text-[11px] leading-tight lg:px-2 lg:text-xs" : ["dark-triad", "dimensional-personality-style"].includes(test.slug) ? "h-auto min-h-12 w-full whitespace-normal rounded-lg px-2 py-2 text-center text-xs" : "h-auto rounded-full px-3.5 py-2 text-xs"} border font-normal transition-colors ${
                            active
                              ? "border-primary/70 bg-primary/10 text-foreground"
                              : "border-border bg-background/40 text-muted-foreground hover:border-primary/40"
                          }`}
                        >
                          {label}
                        </Button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <CButton disabled={!complete} onClick={finish}>
                See my results
              </CButton>
              {!complete ? (
                <span className="text-xs text-muted-foreground">
                  {test.items.length - answered} left
                </span>
              ) : null}
            </div>
          </>
        ) : null}

        {phase === "results" && scores ? (
          <Results
            test={test}
            scores={scores}
            answers={answers}
            person={person}
            copied={copied}
            added={added}
            onShare={() => void share()}
            onAdd={addToDossier}
            saveStatus={saveStatus}
            onSave={() =>
              automaticCompletion ? setRetryCompletion((value) => value + 1) : void saveToAccount()
            }
            onRetake={() => {
              if (privateResult) {
                try {
                  window.localStorage.removeItem(storageKey);
                  if (autosave) window.localStorage.removeItem(storageKey + ":draft");
                } catch {
                  /* optional storage */
                }
              }
              setSaveStatus("idle");
              setCompletion(null);
              setCopied(false);
              setAdded(false);
              setAnswers({});
              setPhase("quiz");
              void navigate({
                to: "/tests/$slug",
                params: { slug: test.slug },
                search: { r: undefined, person },
                replace: true,
              });
            }}
          />
        ) : null}
        {phase !== "quiz" && experientialInventory(test.slug) && (
          <ExperientialInventoryEducation slug={test.slug} showFaq={phase === "intro"} />
        )}
        <SampleItemsEducation test={test} />
        {test.slug === "love-styles" && (
          <section className="panel mt-8 space-y-3 p-6">
            <h2 className="font-display text-xl text-gold">Love styles in relationship research</h2>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Interpret your five scores as preferences, not fixed types or a compatibility
              prediction. Research does not establish that matching a primary love language reliably
              predicts relationship satisfaction.
            </p>
            <a href="/articles/the-five-love-languages" className="text-sm text-primary underline">
              Read the full research breakdown →
            </a>
          </section>
        )}
        {test.slug === "attachment-style" ? (
          <>
            <AttachmentEducation />
            <div className="panel mt-6 p-5 text-sm leading-7 text-muted-foreground">
              <p>
                Attachment scores describe relationship tendencies, not trauma exposure or
                psychiatric diagnoses. Explore how adversity and protective responses may influence
                relationships.
              </p>
              <div className="mt-3 flex flex-wrap gap-3">
                <a href="/trauma/attachment-trauma" className="text-primary underline">
                  Attachment trauma
                </a>
                <a
                  href="/trauma/nervous-system-and-trauma-responses"
                  className="text-primary underline"
                >
                  Fight, flight, freeze and fawn
                </a>
              </div>
            </div>
          </>
        ) : null}
        {waveReading[test.slug] ? (
          <section className="panel mt-8 space-y-3 p-6">
            <h2 className="font-display text-xl text-gold">Explore this reflection in context</h2>
            <p className="text-sm text-muted-foreground">
              These resources explore related concepts, not diagnoses or explanations of your
              individual scores.
            </p>
            <div className="flex flex-wrap gap-3 text-sm text-primary underline">
              {waveReading[test.slug]?.map(([href, label]) => (
                <a key={href} href={href}>
                  {label}
                </a>
              ))}
            </div>
          </section>
        ) : null}
        {test.slug === "intolerance-of-uncertainty" ? (
          <section className="panel mt-8 space-y-3 p-6">
            <h2 className="font-display text-xl text-gold">Explore uncertainty in context</h2>
            <p className="text-sm text-muted-foreground">
              Uncertainty sensitivity can occur with or without a clinical condition. These guides
              are educational, not explanations of your individual score.
            </p>
            <div className="flex flex-wrap gap-3 text-sm text-primary underline">
              <a href="/anxiety-disorders/generalized-anxiety-disorder">
                Generalized anxiety disorder
              </a>
              <a href="/anxiety-disorders/obsessive-compulsive-disorder">
                Obsessive-compulsive disorder
              </a>
              <a href="/neurodevelopmental/autism-spectrum-disorder">Autism spectrum disorder</a>
              <a href="/guides/personality-development">Personality development</a>
            </div>
            <p className="text-sm text-muted-foreground">
              If distress interferes with daily life, consider a qualified clinician. In the US,
              call or text{" "}
              <a className="text-primary underline" href="https://988lifeline.org/">
                988
              </a>{" "}
              for crisis support, text HOME to 741741 through{" "}
              <a className="text-primary underline" href="https://www.crisistextline.org/">
                Crisis Text Line
              </a>
              , or call 911 for immediate danger or a medical emergency.
            </p>
          </section>
        ) : null}
        {test.slug === "perfectionism" ? (
          <section className="space-y-3">
            <h2 className="font-display text-xl text-gold">Striving versus distress</h2>
            <p>
              Scores describe six separate tendencies, not a diagnosis or a population percentile.
              High standards and organization alone do not imply distress. Caregiver ratings reflect
              remembered experiences.
            </p>
            <p>
              Explore related but distinct constructs:{" "}
              <a className="text-primary underline" href="/tests/intolerance-of-uncertainty">
                Intolerance of uncertainty
              </a>
              ,{" "}
              <a
                className="text-primary underline"
                href="/anxiety-disorders/generalized-anxiety-disorder"
              >
                generalized anxiety
              </a>{" "}
              and{" "}
              <a
                className="text-primary underline"
                href="/anxiety-disorders/obsessive-compulsive-disorder"
              >
                OCD
              </a>
              . Perfectionism alone does not establish either disorder.
            </p>
          </section>
        ) : null}
        {test.slug === "rejection-sensitivity" ? (
          <section className="panel mt-8 space-y-3 p-6">
            <h2 className="font-display text-xl text-gold">Explore rejection in context</h2>
            <p className="text-sm text-muted-foreground">
              Rejection sensitivity is not a diagnosis. Actual exclusion, relationship context, and
              experiences of discrimination matter when interpreting these reflections.
            </p>
            <div className="flex flex-wrap gap-3 text-sm text-primary underline">
              <a href="/tests/attachment-style">Adult attachment style</a>
              <a href="/tests/intolerance-of-uncertainty">Intolerance of uncertainty</a>
              <a href="/anxiety-disorders/social-anxiety-disorder">Social anxiety</a>
              <a href="/trauma/attachment-trauma">Attachment trauma</a>
            </div>
          </section>
        ) : null}
        {test.slug === "cognitive-functions" ? (
          <section className="panel mt-8 space-y-3 p-6">
            <h2 className="font-display text-xl text-foreground">
              Understanding cognitive preferences
            </h2>
            <p className="text-sm text-muted-foreground">
              Eight independent scores describe your responses, not cognitive abilities or a fixed
              hierarchy. Reverse-keyed items are scored as six minus the response. Each function's
              eight adjusted responses are averaged and mapped to the possible 0–100 range.
            </p>
            <div className="flex flex-wrap gap-3 text-sm text-primary underline">
              <a href="/articles/cognitive-functions-explained">Cognitive functions explained</a>
              <a href="/articles/cognitive-function-stacks">Cognitive function stacks</a>
              <a href="/tests/mbti">MBTI questionnaire</a>
            </div>
          </section>
        ) : null}
        {test.slug === "perceptual-inkblot" ? <InkblotEducation /> : null}

        {test.slug === "symbolic-metaphor" ? (
          <section className="panel mt-8 space-y-5 p-6">
            <h2 className="font-display text-2xl text-gold">Understanding symbolic metaphor</h2>

            <p className="text-sm leading-relaxed text-muted-foreground">
              Symbols provide a language for exploring personal meaning through imagery, narrative
              and association. A fortress, a lantern or an open horizon can represent different
              priorities depending on the person and context. This inventory examines the recurring
              themes within your selected metaphors.
            </p>

            <h3 className="font-display text-xl text-gold">Jungian symbolism and archetypes</h3>

            <p className="text-sm leading-relaxed text-muted-foreground">
              Carl Jung explored archetypes as recurring patterns of symbolic experience. His
              approach emphasized the relationship between conscious identity, imagination and less
              acknowledged aspects of personality. The four orientations in this inventory are
              original descriptive constructs inspired by that tradition, rather than
              classifications established by Jung.
            </p>

            <h3 className="font-display text-xl text-gold">
              Implicit motives and symbolic preference
            </h3>

            <p className="text-sm leading-relaxed text-muted-foreground">
              Psychological research distinguishes implicit motives from consciously reported goals
              and values. Symbolic imagery offers an interesting context for reflecting on
              motivation, but selecting a metaphor does not establish the presence of an unconscious
              motive. These results describe your selected themes within this session.
            </p>

            <h3 className="font-display text-xl text-gold">
              Understanding your archetypal signature
            </h3>

            <p className="text-sm leading-relaxed text-muted-foreground">
              Each of your twelve choices contributes to one of four symbolic orientations. The
              distribution describes relative emphasis within your responses, not population
              percentiles. Closely ranked orientations reveal overlapping themes, while equally
              ranked orientations retain their shared position.
            </p>

            <h3 className="font-display text-xl text-gold">Explore related perspectives</h3>

            <div className="flex flex-wrap gap-3 text-sm text-primary underline">
              <a href="/tests/perceptual-inkblot">
                Bilateral Perceptual &amp; Associative Style Inventory
              </a>
              <a href="/tests/relational-apperception">Relational Apperception Inventory</a>
              <a href="/tests/cognitive-functions">Jungian Cognitive Functions</a>
              <a href="/tests/enneagram">Enneagram Assessment</a>
              <a href="/articles/personality-development-psychodynamic-theory">
                Personality Development &amp; Psychodynamic Theory
              </a>
              <a href="/guides/personality-development">Personality Development Guide</a>
              <a href="/guides/astrology-and-synastry">Astrology &amp; Synastry Guide</a>
            </div>

            <div className="space-y-3 border-t border-border pt-5">
              <h3 className="font-display text-lg text-gold">Theoretical foundations</h3>

              <p className="text-xs leading-relaxed text-muted-foreground">
                Jung, C. G., et al. (1964).
                <em> Man and His Symbols.</em>
              </p>

              <p className="text-xs leading-relaxed text-muted-foreground">
                McClelland, D. C., Koestner, R., &amp; Weinberger, J. (1989). How do self-attributed
                and implicit motives differ?
                <em> Psychological Review, 96</em>(4), 690–702.
              </p>

              <p className="text-xs text-muted-foreground">
                These publications provide theoretical background, not validation evidence for this
                original inventory.
              </p>
            </div>
          </section>
        ) : null}

        {test.slug === "relational-apperception" ? (
          <section className="panel mt-8 space-y-5 p-6">
            <h2 className="font-display text-2xl text-gold">Frequently Asked Questions</h2>
            {relationalFaq.map(({ question, answer }) => (
              <details key={question} className="border-b border-border pb-4">
                <summary className="cursor-pointer text-sm font-medium text-primary">
                  {question}
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{answer}</p>
              </details>
            ))}
          </section>
        ) : null}

        {test.slug === "relational-apperception" ? (
          <section className="panel mt-8 space-y-5 p-6">
            <h2 className="font-display text-2xl text-gold">
              Understanding relational apperception
            </h2>

            <p className="text-sm leading-relaxed text-muted-foreground">
              Apperception describes the interpretation of new experiences through existing
              knowledge, expectations and personal meaning. Ambiguous interpersonal scenes provide
              an opportunity to examine the narratives we construct when intentions and outcomes are
              not explicitly defined.
            </p>

            <h3 className="font-display text-xl text-gold">Thematic apperception</h3>

            <p className="text-sm leading-relaxed text-muted-foreground">
              Christiana Morgan and Henry Murray introduced the Thematic Apperception Test in 1935,
              using ambiguous illustrations to elicit imaginative stories. This inventory draws
              inspiration from that tradition but uses original illustrations and structured choices
              rather than open-ended clinical storytelling.
            </p>

            <h3 className="font-display text-xl text-gold">
              Object relations and interpersonal representation
            </h3>

            <p className="text-sm leading-relaxed text-muted-foreground">
              Object-relations approaches examine internal representations of ourselves, other
              people and relationships. These representations provide a theoretical framework for
              exploring expectations of rejection, autonomy, responsibility and reciprocal
              connection.
            </p>

            <h3 className="font-display text-xl text-gold">Interpretation versus resolution</h3>

            <p className="text-sm leading-relaxed text-muted-foreground">
              Recognizing interpersonal tension and imagining its resolution are distinct narrative
              processes. The two-step structure separates these processes, while the Narrative
              Agency Index describes the proportion of selected endings emphasizing mutual
              understanding and reciprocal boundaries.
            </p>

            <h3 className="font-display text-xl text-gold">Explore related perspectives</h3>

            <div className="flex flex-wrap gap-3 text-sm text-primary underline">
              <a href="/tests/perceptual-inkblot">
                Bilateral Perceptual &amp; Associative Style Inventory
              </a>
              <a href="/tests/attachment-style">Adult Attachment Style</a>
              <a href="/tests/maladaptive-schemas">Early Maladaptive Schemas</a>
              <a href="/articles/personality-development-psychodynamic-theory">
                Personality Development &amp; Psychodynamic Theory
              </a>
              <a href="/guides/personality-development">Personality Development Guide</a>
              <a href="/articles/attachment-relationships">Attachment &amp; Relationships</a>
            </div>

            <div className="space-y-3 border-t border-border pt-5">
              <h3 className="font-display text-lg text-gold">Theoretical foundations</h3>

              <p className="text-xs leading-relaxed text-muted-foreground">
                Morgan, C. D., &amp; Murray, H. A. (1935). A method of investigating fantasies: The
                Thematic Apperception Test. <em>Archives of Neurology &amp; Psychiatry, 34</em>(2),
                289–306.
              </p>

              <p className="text-xs leading-relaxed text-muted-foreground">
                Westen, D. (1991). Social cognition and object relations.
                <em> Psychological Bulletin, 109</em>(3), 429–455.
              </p>

              <p className="text-xs text-muted-foreground">
                These publications provide theoretical background, not validation evidence for this
                original inventory.
              </p>
            </div>
          </section>
        ) : null}

        {test.slug === "big-five" ? <BigFiveEducation /> : null}
        {test.slug === "big-five" ? (
          <p className="mt-6 text-sm text-muted-foreground">
            Explore a different approach to self-reflection with the{" "}
            <a href="/tests/perceptual-inkblot" className="text-primary hover:underline">
              Bilateral Perceptual &amp; Associative Style Inventory
            </a>
            .
          </p>
        ) : null}
        {test.slug === "dark-triad" ? <DarkTriadEducation /> : null}

        {automaticCompletion && phase !== "quiz" ? (
          <section className="panel mt-8 p-6 sm:p-8">
            <SectionTitle kicker="COMMON QUESTIONS">Frequently Asked Questions</SectionTitle>
            <div className="mt-5 divide-y divide-primary/15">
              {(test.slug === SCHEMA_MODES_SLUG ? schemaModesFaq : machiavellianStrategyFaq).map(
                ({ question, answer }) => (
                  <details key={question} className="py-4">
                    <summary className="cursor-pointer text-sm font-medium text-gold">
                      {question}
                    </summary>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{answer}</p>
                  </details>
                ),
              )}
            </div>
          </section>
        ) : null}
        {test.slug === "emotional-identity-flux" ? (
          <section className="panel mt-8 p-6 sm:p-8">
            <SectionTitle kicker="COMMON QUESTIONS">Frequently Asked Questions</SectionTitle>
            <div className="mt-5 divide-y divide-primary/15">
              {fluxFaq.map(({ question, answer }) => (
                <details key={question} className="py-4">
                  <summary className="cursor-pointer text-sm font-medium text-gold">
                    {question}
                  </summary>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{answer}</p>
                </details>
              ))}
            </div>
          </section>
        ) : null}

        {test.slug === "narcissistic-dynamics" ? (
          <section className="panel mt-8 p-6 sm:p-8">
            <SectionTitle kicker="COMMON QUESTIONS">Frequently Asked Questions</SectionTitle>
            <div className="mt-5 divide-y divide-primary/15">
              {narcissisticFaq.map(({ question, answer }) => (
                <details key={question} className="py-4">
                  <summary className="cursor-pointer text-sm font-medium text-gold">
                    {question}
                  </summary>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{answer}</p>
                </details>
              ))}
            </div>
          </section>
        ) : null}

        {test.slug === "narcissistic-dynamics" ? <NarcissisticDynamicsEducation /> : null}
        {test.slug === "dimensional-personality-style" ? (
          <section className="panel mt-8 space-y-4 p-6">
            <h2 className="font-display text-xl text-gold">Frequently Asked Questions</h2>
            {dimensionalFaq.map(({ question, answer }) => (
              <details key={question} className="border-b border-border pb-3">
                <summary className="cursor-pointer text-sm font-medium text-foreground">
                  {question}
                </summary>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{answer}</p>
              </details>
            ))}
          </section>
        ) : null}

        {test.slug === "dimensional-personality-style" ? (
          <section className="panel mt-8 space-y-4 p-6">
            <h2 className="font-display text-xl text-gold">
              Understanding dimensional personality
            </h2>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Categorical models organize personality disorders into distinct diagnostic categories.
              Dimensional models describe personality characteristics along continuous scales,
              recognizing that traits differ in intensity and configuration across individuals.
            </p>
            <p className="text-sm leading-relaxed text-muted-foreground">
              The DSM-5 Alternative Model considers both personality functioning and maladaptive
              personality traits. This inventory explores the five broad trait domains rather than
              assessing the full diagnostic model.
            </p>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Elevation bands describe your responses relative to the possible scoring range, not
              population percentiles or clinical cutoffs. Psychoticism describes endorsed unusual
              experiences and beliefs; it is distinct from a psychotic disorder.
            </p>
            <div className="flex flex-wrap gap-3 text-sm text-primary underline">
              <a href="/personality-disorders">Clinical personality disorders</a>
              {evolutionaryAvailable && (
                <a href="/assessments/evolutionary-personality-inventory">
                  Evolutionary Personality &amp; Clinical Distress Inventory
                </a>
              )}
              <a href="/articles/personality-traits-vs-personality-disorders">
                Personality traits versus personality disorders
              </a>
              <a href="/articles/personality-development-psychodynamic-theory">
                Personality development and psychodynamic theory
              </a>
              <a href="/personality-disorders/trait-specified">DSM-5 Alternative Model</a>
            </div>
          </section>
        ) : null}

        {test.slug === "adhd-traits" || test.slug === "autism-quotient" ? (
          <section className="panel mt-8 space-y-3 p-6">
            <h2 className="font-display text-xl text-gold">Understand the clinical context</h2>
            <p className="text-sm text-muted-foreground">
              This self-reflection assessment cannot establish or rule out a diagnosis. Professional
              assessment considers developmental history, functional impact, and alternative
              explanations.
            </p>
            <a
              className="text-primary underline"
              href={
                test.slug === "adhd-traits"
                  ? "/neurodevelopmental/adhd"
                  : "/neurodevelopmental/autism-spectrum-disorder"
              }
            >
              Read the clinical education guide →
            </a>
          </section>
        ) : null}
      </div>
    </main>
  );
}

const sampleEducation: Record<
  string,
  {
    ids: string[];
    low: string;
    high: string;
    companion?: [string, string];
  }
> = {
  "highly-sensitive-person": {
    ids: ["hs1", "hs2", "hs6"],
    low: "Lower scores suggest fewer endorsed sensitivity experiences, not reduced empathy or awareness.",
    high: "Higher scores suggest greater self-reported sensitivity to sensory or emotional stimulation. Context, stress and sensory needs matter; high sensitivity is not a disorder.",
    companion: ["/articles/what-high-sensitivity-actually-is", "What High Sensitivity Actually Is"],
  },
  resilience: {
    ids: ["rs2_1", "rs2_3", "rs2_10"],
    low: "Lower scores may reflect fewer accessible coping resources right now, including limited support or ongoing strain. They do not establish weakness.",
    high: "Higher scores suggest greater reported access to adaptation, recovery and support resources. They do not imply immunity to distress or fast recovery after every setback.",
    companion: ["/articles/what-resilience-really-means", "What Resilience Really Means"],
  },
  "dimensional-personality-style": {
    ids: ["dps-2", "dps-6", "dps-16"],
    low: "Lower scores in a domain indicate less endorsement of that set of tendencies; they do not establish the absence of distress or a clinical condition.",
    high: "Higher scores in a domain indicate stronger endorsement of its features. Read all five domains and their context together rather than equating any one elevation with a personality disorder.",
  },
};

function SampleItemsEducation({ test }: { test: TestDef }) {
  const education = sampleEducation[test.slug];
  if (!education) return null;
  const samples = test.items.filter((item) => education.ids.includes(item.id));
  return (
    <section className="panel mt-8 space-y-4 p-6 sm:p-8 text-sm leading-relaxed text-muted-foreground">
      <h2 className="font-display text-2xl text-gold">Sample Items &amp; What Scores Mean</h2>
      <p>These example statements illustrate the experiences you will reflect on:</p>
      <ul className="list-disc space-y-2 pl-5 text-foreground">
        {samples.map((item) => (
          <li key={item.id}>“{item.text}”</li>
        ))}
      </ul>
      <p>
        <strong className="text-foreground">Lower scores:</strong> {education.low}
      </p>
      <p>
        <strong className="text-foreground">Higher scores:</strong> {education.high}
      </p>
      <p>
        Scores are descriptive self-report results, not population percentiles or diagnostic
        cutoffs.
      </p>
      {education.companion && (
        <p>
          For research context and everyday examples, read{" "}
          <a href={education.companion[0]} className="text-primary underline">
            {education.companion[1]}
          </a>
          .
        </p>
      )}
    </section>
  );
}

function Intro({
  test,
  onStart,
  startDisabled = false,
}: {
  test: TestDef;
  onStart: () => void;
  startDisabled?: boolean;
}) {
  const depthGuides = Object.entries(depthGuideAssessments)
    .filter(([, slugs]) => slugs.includes(test.slug))
    .map(([slug]) => articleBySlug(slug))
    .filter((article) => article !== undefined);
  return (
    <div className="mt-10">
      <SectionTitle as="h1" kicker={test.category.toUpperCase()}>
        {test.name}
      </SectionTitle>
      <p className="text-lg italic leading-relaxed text-foreground/80">{test.tagline}</p>

      <div className="panel mt-8 space-y-6 p-6 sm:p-8">
        <div>
          <p className="tracking-cosmic text-[0.65rem] text-primary/80">WHAT IT MEASURES</p>
          <p className="mt-2 text-sm leading-relaxed text-foreground/85">{test.whatItMeasures}</p>
          {test.slug === "big-five" && (
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              The Big Five describes normal-range traits. In contrast, the{" "}
              <Link
                to="/personality-disorders/$slug"
                params={{ slug: "trait-specified" }}
                className="text-primary underline"
              >
                DSM-5 Alternative Model for personality disorders
              </Link>{" "}
              considers maladaptive traits alongside clinically significant personality dysfunction.
              This educational assessment is non-diagnostic.
            </p>
          )}
        </div>
        <div>
          <p className="tracking-cosmic text-[0.65rem] text-primary/80">THE SCIENCE</p>
          <p className="mt-2 text-sm leading-relaxed text-foreground/85">{test.background}</p>
          {test.citation ? (
            <p className="mt-3 text-xs italic leading-relaxed text-muted-foreground">
              {test.citation}
            </p>
          ) : null}
        </div>
        <div className="flex flex-wrap gap-x-8 gap-y-2 text-xs text-muted-foreground">
          <span>
            <span className="text-primary/80">Length:</span> {test.items.length} items
          </span>
          <span>
            <span className="text-primary/80">Time:</span> {test.minutes}
          </span>
          <span>
            <span className="text-primary/80">Privacy:</span>{" "}
            {usesAssessmentCompletion(test.slug)
              ? "scored in your browser; completed scores are automatically saved to your Dossier and signed-in account (Person 1), or kept on this browser for guests."
              : "scored in your browser; results are sent only if you choose to save them"}
          </span>
        </div>
        {test.disclaimer ? (
          <p className="rounded-md border border-border bg-background/40 p-3 text-xs leading-relaxed text-muted-foreground">
            {test.disclaimer}
          </p>
        ) : null}
      </div>

      <div className="mt-8">
        <CButton onClick={onStart} disabled={startDisabled}>
          Begin the test
        </CButton>
      </div>
      {depthGuides.length > 0 && (
        <section className="panel mt-8 p-5">
          <h2 className="font-display text-xl text-gold">Related educational guides</h2>
          <ul className="mt-3 space-y-3 text-sm">
            {depthGuides.map((article) => (
              <li key={article.slug}>
                <Link
                  to="/articles/$slug"
                  params={{ slug: article.slug }}
                  className="text-primary underline"
                >
                  {article.title} →
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}

const groupedProfiles: Record<string, [string, string, string[]][]> = {
  "defense-mechanisms": [
    ["mature", "Mature defense style", ["sublimation", "humor", "anticipation", "suppression"]],
    [
      "neurotic",
      "Neurotic defense style",
      ["undoing", "pseudo_altruism", "idealization", "reaction_formation"],
    ],
    [
      "immature",
      "Immature defense style",
      [
        "projection",
        "passive_aggression",
        "acting_out",
        "isolation_affect",
        "devaluation",
        "autistic_fantasy",
        "denial",
        "displacement",
        "dissociation",
        "splitting",
        "rationalization",
        "somatization",
      ],
    ],
  ],
  "maladaptive-schemas": [
    [
      "disconnection",
      "Disconnection & Rejection",
      ["abandonment", "mistrust", "deprivation", "defectiveness", "isolation"],
    ],
    [
      "autonomy",
      "Impaired Autonomy & Performance",
      ["dependence", "vulnerability", "enmeshment", "failure"],
    ],
    ["limits", "Impaired Limits", ["entitlement", "self_control"]],
    ["other", "Other-Directedness", ["subjugation", "self_sacrifice", "approval"]],
    [
      "vigilance",
      "Overvigilance & Inhibition",
      ["negativity", "inhibition", "standards", "punitiveness"],
    ],
  ],
};

function GroupedProfile({ test, scores }: { test: TestDef; scores: Record<string, number> }) {
  const groups = groupedProfiles[test.slug] ?? [];
  return (
    <section className="panel space-y-5 p-6 sm:p-8">
      <h3 className="font-display text-2xl text-gold">Explore your profile</h3>
      <p className="text-sm text-muted-foreground">
        Scores are descriptive positions on the possible response range, not percentiles. Expand
        each group to explore every individual pattern and its interpretation.
      </p>
      {groups.map(([key, label, keys]) => (
        <details key={key} className="rounded-lg border border-border p-4">
          <summary className="cursor-pointer font-display text-lg text-foreground">
            {label} · {scores[key] ?? 0}/100
          </summary>
          <div className="mt-4 space-y-5">
            {keys.map((id) => {
              const dim = test.dimensions.find((candidate) => candidate.key === id);
              if (!dim) return null;
              const score = scores[id] ?? 0;
              const band = bandFor(dim, score);
              return (
                <div key={id} className="space-y-2">
                  <Bar
                    label={dim.label}
                    value={score}
                    max={100}
                    caption={`${score}/100 · ${band.label}`}
                  />
                  <p className="text-xs text-muted-foreground">{dim.blurb}</p>
                  <p className="text-sm leading-relaxed text-foreground/85">{band.text}</p>
                </div>
              );
            })}
          </div>
        </details>
      ))}
    </section>
  );
}

function PerceptualFingerprint({ scores }: { scores: Record<string, number> }) {
  const profile = perceptualProfile(scores);

  if (!profile) return null;

  const groups = [
    {
      title: "Visual Attention",
      description: "Which parts of the compositions attracted your attention first.",
      entries: [
        ["Whole image", profile.W],
        ["Prominent detail", profile.D],
        ["Fine detail", profile.Dd],
        ["Negative space", profile.S],
      ] as const,
    },
    {
      title: "Associative Preferences",
      description: "Which visual qualities most influenced your interpretations.",
      entries: [
        ["Recognizable form", profile.F],
        ["Imagined movement", profile.M],
        ["Color and atmosphere", profile.C],
        ["Texture and depth", profile.T],
      ] as const,
    },
  ];

  return (
    <section className="panel space-y-8 p-6 sm:p-8">
      <div>
        <p className="tracking-cosmic text-[0.65rem] text-primary/80">
          YOUR PERCEPTUAL FINGERPRINT
        </p>
        <h3 className="mt-2 font-display text-2xl text-gold">Anatomy of Your Associations</h3>
        <p className="mt-2 text-sm text-muted-foreground">
          Twenty selections across ten original compositions. These frequencies describe your
          responses, not population norms.
        </p>
      </div>

      <div className="grid gap-8 md:grid-cols-2">
        {groups.map((group) => (
          <div key={group.title} className="space-y-4">
            <h4 className="font-display text-xl text-foreground">{group.title}</h4>
            <p className="text-xs text-muted-foreground">{group.description}</p>
            {group.entries.map(([label, value]) => (
              <Bar
                key={label}
                label={label}
                value={value}
                max={10}
                caption={`${value}/10`}
                tone="primary"
              />
            ))}
          </div>
        ))}
      </div>

      <div className="space-y-4 border-t border-border pt-6">
        <h4 className="font-display text-xl text-gold">Archetype Composition</h4>
        <p className="text-xs text-muted-foreground">
          Ranked composite counts. Equal counts indicate equally ranked archetypes, not a hierarchy
          of psychological ability.
        </p>
        {profile.ranked.map((archetype) => (
          <Bar
            key={archetype.name}
            label={archetype.name}
            value={archetype.score}
            max={20}
            caption={`${archetype.score}/20`}
            tone="primary"
          />
        ))}
      </div>
    </section>
  );
}

function Results({
  test,
  scores,
  answers,
  person,
  copied,
  added,
  onShare,
  onAdd,
  onRetake,
  saveStatus,
  onSave,
}: {
  test: TestDef;
  scores: Record<string, number>;
  answers: Record<string, number>;
  person: 1 | 2;
  copied: boolean;
  added: boolean;
  onShare: () => void;
  onAdd: () => void;
  onRetake: () => void;
  saveStatus: "idle" | "saving" | "saved" | "error" | "sign-in";
  onSave: () => void;
}) {
  const session = useSession();
  const sync = useDossierSync();
  const flux =
    test.slug === "emotional-identity-flux" ? emotionalIdentityFluxFromScores(scores) : undefined;

  const narcissistic =
    test.slug === "narcissistic-dynamics" ? narcissisticDynamicsFromScores(scores) : undefined;
  const label = test.resultLabel?.(scores);
  const summary = test.resultSummary?.(scores);
  const dimensional =
    test.slug === "dimensional-personality-style"
      ? dimensionalPersonalityProfile(scores)
      : undefined;

  const inkblot = test.slug === "perceptual-inkblot";
  const relational = test.slug === "relational-apperception";
  const symbolic = test.slug === "symbolic-metaphor";
  const psychopathy = test.slug === "psychopathy-traits";
  const automaticCompletion = usesAssessmentCompletion(test.slug);

  const unavailableLabel = (key: string) =>
    inkblot ? perceptualUnavailableLabel(scores, key) : undefined;

  const unobserved = (key: string) => unavailableLabel(key) !== undefined;
  const note = test.archetypeNote(scores);
  const archetypes = note.slugs
    .map((slug) => ARCHETYPES.find((a) => a.slug === slug))
    .filter((a) => a != null);
  const articles = (test.articleSlugs ?? (test.articleSlug ? [test.articleSlug] : []))
    .map(articleBySlug)
    .filter((article) => article != null);
  const estimates = test.resultEstimates?.(scores);
  const grouped = groupedProfiles[test.slug];
  const details =
    grouped || relational || symbolic || psychopathy ? undefined : test.resultDetails?.(scores);
  const profileType = test.resultProfileType?.(scores);
  const related = waveRelated[test.slug]
    ? waveRelated[test.slug]!.map(testBySlug).filter((t): t is TestDef => t != null)
    : TESTS.filter((t) => t.slug !== test.slug).slice(0, 3);

  return (
    <div className="mt-10 space-y-8">
      {test.slug === MACHIAVELLIAN_STRATEGY_SLUG ? (
        <MachiavellianStrategyResults scores={scores} />
      ) : test.slug === SCHEMA_MODES_SLUG ? (
        <SchemaModesResults scores={scores} />
      ) : psychopathy ? (
        <PsychopathyTraitsResults scores={scores} />
      ) : symbolic ? (
        <SymbolicMetaphorResults scores={scores} />
      ) : relational ? (
        <RelationalApperceptionResults scores={scores} />
      ) : (
        <div className="panel animate-drift-in p-6 text-center sm:p-10">
          <p className="tracking-cosmic text-[0.65rem] text-primary/80">
            {narcissistic
              ? "PRIMARY SUBTYPE SIGNATURE"
              : dimensional
                ? "PRIMARY TRAIT SIGNATURE"
                : test.slug === "locus-of-control-agency"
                  ? "AGENCY ORIENTATION PROFILE"
                  : "YOUR RESULT"}
          </p>
          {label ? (
            <h2 className="mt-2 font-display text-4xl text-gold sm:text-5xl">{label}</h2>
          ) : null}
          {summary ? (
            <div
              className={`mx-auto mt-4 max-w-xl space-y-4 text-sm leading-relaxed text-foreground/85 ${inkblot ? "text-left" : ""}`}
            >
              {summary
                .replace(/\\n/g, "\n")
                .split(/\n\s*\n/)
                .filter((paragraph) => paragraph.trim())
                .map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
            </div>
          ) : null}
          {test.disclaimer && !dimensional && !narcissistic && !flux ? (
            <p className="mx-auto mt-4 max-w-xl rounded-md border border-border bg-background/40 p-3 text-xs leading-relaxed text-muted-foreground">
              {test.disclaimer}
            </p>
          ) : null}

          <div className="mx-auto mt-8 max-w-lg space-y-3 text-left">
            {estimates?.map((estimate) => (
              <div key={estimate.label}>
                <p className="mb-1 text-xs text-muted-foreground">{estimate.label}</p>
                <Bar
                  label={estimate.label.split(" — ")[0] ?? estimate.label}
                  value={estimate.percent}
                  max={100}
                  caption={`${estimate.percent}%`}
                />
              </div>
            ))}
            {dimensional ? (
              <div className="mb-6 rounded-lg border border-primary/20 bg-primary/5 p-4">
                <p className="tracking-cosmic text-xs text-primary">
                  OVERALL TRAIT ELEVATION INDEX
                </p>
                <p className="mt-2 font-display text-3xl text-gold">
                  {dimensional.overallMean.toFixed(2)}
                  <span className="text-base text-muted-foreground"> / 3.00</span>
                </p>
                <p className="mt-1 text-xs text-muted-foreground">{dimensional.overallTier}</p>
              </div>
            ) : null}
            {flux ? (
              <div className="mb-6 rounded-lg border border-primary/20 bg-primary/5 p-4">
                <p className="tracking-cosmic text-xs text-primary">PRIMARY FLUX SIGNATURE</p>
                <p className="mt-2 font-display text-2xl text-gold">{flux.profileLabel}</p>
                <p className="mt-4 tracking-cosmic text-xs text-primary">OVERALL FLUX INDEX</p>
                <p className="mt-2 font-display text-3xl text-gold">
                  {flux.overallIndex.toFixed(2)}
                  <span className="text-base text-muted-foreground"> / 5.00</span>
                </p>
                <p className="mt-1 text-xs text-muted-foreground">{flux.overallTier}</p>
                {flux.isPervasive ? (
                  <p className="mt-3 text-sm text-primary">
                    Pervasive flux pattern: {flux.elevatedDimensions.length} of 4 dimensions
                    elevated.
                  </p>
                ) : null}
                {flux.highestDimensions.length === 1 &&
                flux.secondaryDimensions.length > 0 &&
                flux.overallIndex >= 2.25 ? (
                  <div className="mt-4 border-t border-primary/15 pt-3">
                    <p className="tracking-cosmic text-xs text-primary">
                      SECONDARY RELATIVE EXPRESSION
                    </p>
                    <p className="mt-1 text-sm text-foreground">
                      {flux.dimensions
                        .filter((entry) => flux.secondaryDimensions.includes(entry.key))
                        .map((entry) => `${entry.label} (${entry.mean.toFixed(2)}/5)`)
                        .join(" · ")}
                    </p>
                  </div>
                ) : null}
              </div>
            ) : null}
            {narcissistic ? (
              <div className="mb-6 rounded-lg border border-primary/20 bg-primary/5 p-4">
                <p className="tracking-cosmic text-xs text-primary">OVERALL EXPRESSION INDEX</p>
                <p className="mt-2 font-display text-3xl text-gold">
                  {narcissistic.overallIndex.toFixed(2)}
                  <span className="text-base text-muted-foreground"> / 5.00</span>
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  {narcissisticTier(narcissistic.overallIndex)}
                </p>
                {narcissistic.secondarySubtypes.length > 0 &&
                narcissistic.highestSubtypes.length === 1 &&
                !narcissistic.isMixed ? (
                  <div className="mt-4 border-t border-primary/15 pt-3">
                    <p className="tracking-cosmic text-xs text-primary">
                      SECONDARY RELATIVE EXPRESSION
                    </p>
                    <p className="mt-1 text-sm text-foreground">
                      {narcissistic.subtypes
                        .filter((entry) => narcissistic.secondarySubtypes.includes(entry.key))
                        .map((entry) => `${entry.label} (${entry.mean.toFixed(2)}/5)`)
                        .join(" · ")}
                    </p>
                  </div>
                ) : null}
              </div>
            ) : null}
            {grouped?.map(([key, label]) => (
              <Bar
                key={key}
                label={label}
                value={scores[key] ?? 0}
                max={100}
                caption={`${scores[key] ?? 0}/100`}
              />
            ))}
            {typeof scores["overall"] === "number" &&
            [
              "social-anxiety-traits",
              "self-compassion",
              "alexithymia",
              "psychological-flexibility",
            ].includes(test.slug) ? (
              <Bar
                label="Overall descriptive score"
                value={scores["overall"]}
                max={100}
                caption={`${scores["overall"]}/100`}
              />
            ) : null}
            {(grouped
              ? []
              : test.slug === "cognitive-functions"
                ? [...test.dimensions].sort((a, b) => (scores[b.key] ?? 0) - (scores[a.key] ?? 0))
                : test.dimensions
            ).map((dim) => {
              const score = scores[dim.key] ?? 0;
              const band = bandFor(dim, score);
              if (unobserved(dim.key)) {
                return (
                  <div key={dim.key} className="space-y-1">
                    <p className="text-sm text-foreground">{dim.label}</p>
                    <p className="text-xs text-muted-foreground">{unavailableLabel(dim.key)}</p>
                  </div>
                );
              }

              if (flux) {
                const dimension = flux.dimensions.find((entry) => entry.key === dim.key)!;
                return (
                  <div key={dim.key} className="space-y-2">
                    <Bar
                      label={dimension.label}
                      value={dimension.percentage}
                      max={100}
                      caption={`${dimension.mean.toFixed(2)}/5 · ${dimension.percentage.toFixed(0)}%`}
                      tone="primary"
                    />
                    <span className="inline-block rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-xs text-primary">
                      {dimension.tier}
                    </span>
                  </div>
                );
              }

              if (narcissistic) {
                const subtype = narcissistic.subtypes.find((entry) => entry.key === dim.key)!;
                return (
                  <div key={dim.key} className="space-y-2">
                    <Bar
                      label={subtype.label}
                      value={subtype.mean}
                      max={5}
                      caption={`${subtype.mean.toFixed(2)}/5 · ${subtype.percentage.toFixed(0)}%`}
                      tone="primary"
                    />
                    <span className="inline-block rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-xs text-primary">
                      {subtype.tier}
                    </span>
                  </div>
                );
              }

              if (dimensional) {
                const domain = dimensional.domains.find((entry) => entry.key === dim.key)!;
                return (
                  <Bar
                    key={dim.key}
                    label={domain.label}
                    value={domain.mean}
                    max={3}
                    caption={`${domain.mean.toFixed(2)}/3.00 · ${domain.tier}`}
                    tone="primary"
                  />
                );
              }

              if (inkblot) {
                const coverage = perceptualCoverage(scores, dim.key);
                const relative = dim.key === "holistic" || dim.key === "structural";

                return (
                  <div key={dim.key} className="space-y-2">
                    <Bar
                      label={dim.label}
                      value={score}
                      max={100}
                      caption={
                        relative && coverage !== undefined && coverage < 5
                          ? `${score}/100 · Limited coverage`
                          : `${score}/100 · ${band.label}`
                      }
                      tone="primary"
                    />
                    {relative && coverage !== undefined ? (
                      <p className="text-xs text-muted-foreground">
                        Based on {coverage} of 10 qualifying responses.
                      </p>
                    ) : null}
                  </div>
                );
              }

              if (test.slug === "cognitive-functions") {
                return (
                  <div key={dim.key} className="space-y-1">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                      <span className="text-sm text-foreground">{dim.label}</span>
                      <span className="text-xs text-muted-foreground">
                        {score}/100 · {band.label}
                      </span>
                    </div>
                    <div
                      className="h-2 overflow-hidden rounded-full bg-muted"
                      role="meter"
                      aria-label={dim.label}
                      aria-valuemin={0}
                      aria-valuemax={100}
                      aria-valuenow={score}
                    >
                      <div
                        className="h-full rounded-full bg-primary"
                        style={{ width: `${score}%` }}
                      />
                    </div>
                  </div>
                );
              }
              return (
                <Bar
                  key={dim.key}
                  label={dim.label}
                  value={score}
                  max={100}
                  caption={
                    test.slug === "dark-triad"
                      ? `${sd3Mean(test, answers, dim.key).toFixed(2)}/5 · ${score}% · ${band.label}`
                      : `${score}${["big-five", "cognitive-functions", "perfectionism", "locus-of-control-agency", DISSOCIATION_SLUG, CODEPENDENCY_SLUG].includes(test.slug) ? "/100" : "%"} · ${band.label}`
                  }
                  tone="primary"
                />
              );
            })}
          </div>
        </div>
      )}

      {flux ? (
        <section className="panel space-y-4 p-6">
          <h3 className="font-display text-xl text-gold">Understanding Your Flux Signature</h3>
          <p className="text-sm leading-7 text-muted-foreground">
            Emotional intensity, identity continuity, relational valuation and abandonment
            sensitivity describe distinct but interacting dimensions of psychological experience. A
            relative elevation identifies a prominent theme within your responses.
          </p>
          <p className="text-sm leading-7 text-muted-foreground">
            Percentages represent normalized scores, not population percentiles. The overall index
            averages all 24 responses.
          </p>
          <h3 className="font-display text-lg text-foreground">Explore Related Assessments</h3>
          <div className="flex flex-wrap gap-3 text-sm text-primary underline">
            <a href="/tests/attachment-style">Adult Attachment Style</a>
            <a href="/tests/rejection-sensitivity">Rejection Sensitivity</a>
            <a href="/tests/defense-mechanisms">Defense Mechanisms</a>
            <a href="/tests/dimensional-personality-style">Dimensional Personality Style</a>
          </div>
          <h3 className="font-display text-lg text-foreground">Theoretical Foundations</h3>
          <p className="text-sm leading-7 text-muted-foreground">
            Explore object relations, identity integration, emotional regulation, developmental
            separation and the psychological meaning of interpersonal threat through the work of
            Kernberg, Mahler, Greenberg and Masterson.
          </p>
          <div className="flex flex-wrap gap-3 text-sm text-primary underline">
            <a href="/articles/personality-development-psychodynamic-theory">
              Personality Development &amp; Psychodynamic Theory
            </a>
            <a href="/guides/personality-development">Personality Development Guide</a>
            <a href="/trauma">Trauma &amp; Stressor-Related Disorders</a>
          </div>
        </section>
      ) : null}

      {test.slug === "attachment-style" ? (
        <>
          <AttachmentResultDetails scores={scores} />
          <div className="panel mt-6 p-5 text-sm leading-7 text-muted-foreground">
            <p>
              Attachment scores describe relationship tendencies, not trauma exposure or psychiatric
              diagnoses. Explore how adversity and protective responses may influence relationships.
            </p>
            <div className="mt-3 flex flex-wrap gap-3">
              <a href="/trauma/attachment-trauma" className="text-primary underline">
                Attachment trauma
              </a>
              <a
                href="/trauma/nervous-system-and-trauma-responses"
                className="text-primary underline"
              >
                Fight, flight, freeze and fawn
              </a>
            </div>
          </div>
        </>
      ) : null}
      {test.slug === "cognitive-functions" ? (
        <section className="panel space-y-3 p-6">
          <h3 className="font-display text-xl text-foreground">
            Compare with your MBTI reflection
          </h3>
          <p className="text-sm text-muted-foreground">
            {cognitiveFunctionReflection(scores, (person === 2 ? session.p2 : session.p1)?.mbti)}
          </p>
          <h3 className="font-display text-xl text-gold">Explore theoretical type similarities</h3>
          <p className="text-sm text-muted-foreground">
            These leading comparisons (including ties) use an illustrative ordering heuristic, not a
            validated typing algorithm or probability. Similar scores may produce different
            ordering; no type is assigned.
          </p>
          <div className="grid gap-3 sm:grid-cols-3">
            {leadingCognitiveComparisons(scores).map((candidate) => (
              <div key={candidate.type} className="rounded-lg border border-border p-4 space-y-3">
                <Link
                  to="/mbti/$type"
                  params={{ type: candidate.type.toLowerCase() }}
                  className="font-display text-xl text-gold"
                >
                  {candidate.type}
                </Link>
                {candidate.stack.map((key, index) => (
                  <div key={key} className="text-xs">
                    <div className="flex justify-between gap-2">
                      <span>
                        {key} · {["Dominant", "Auxiliary", "Tertiary", "Inferior"][index]}
                      </span>
                      <span>{scores[key]}/100</span>
                    </div>
                    <div className="mt-1 h-1.5 rounded-full bg-muted">
                      <div
                        className="h-full rounded-full bg-primary"
                        style={{ width: `${scores[key]}%` }}
                      />
                    </div>
                  </div>
                ))}
                <p className="text-xs text-foreground">
                  Where it fits:{" "}
                  {candidate.strengths.join(" ") ||
                    "No leading preference reaches the higher band."}
                </p>
                <p className="text-xs text-muted-foreground">
                  Where it differs:{" "}
                  {candidate.differences.join(" ") ||
                    "No large discrepancy flagged by this heuristic."}
                </p>
              </div>
            ))}
          </div>
          <p className="text-xs text-muted-foreground">
            Method: leading, auxiliary and tertiary endorsement receive weights of 40%, 30% and 15%;
            lower inferior endorsement receives 15%. Ordering reversals and stronger outside
            preferences reduce the comparison score. These weights are design choices.
          </p>
          <Link
            to="/tests/$slug"
            params={{ slug: "mbti" }}
            search={{ r: undefined, person }}
            className="text-sm text-primary underline"
          >
            Explore the MBTI questionnaire
          </Link>
        </section>
      ) : null}
      {test.slug === "big-five" ? <BigFiveInsights scores={scores} /> : null}
      {test.slug === "dark-triad" ? (
        <>
          <DarkTriadInsights test={test} scores={scores} />
          <section className="panel space-y-3 p-6">
            <h3 className="font-display text-xl text-gold">
              Explore Primary &amp; Secondary Psychopathy Traits
            </h3>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Dark Triad scores provide a broad overview of reported traits. Explore emotional
              detachment, strategic orientation, impulsivity, and reactive antagonism separately
              with our complementary 24-item educational inventory.
            </p>
            <Link
              to="/tests/$slug"
              params={{ slug: "psychopathy-traits" }}
              search={{ r: undefined, person }}
              className="inline-flex text-sm text-primary underline"
            >
              Explore the free assessment
            </Link>
          </section>
        </>
      ) : null}
      {narcissistic ? (
        <section className="panel space-y-3 p-6">
          <h3 className="font-display text-xl text-gold">Understanding your subtype signature</h3>
          <p className="text-sm leading-relaxed text-foreground/85">
            {narcissistic.isMixed
              ? "Your responses indicate co-elevated narcissistic patterns. Recognition, self-esteem protection and interpersonal validation operate through more than one reported pathway. Co-elevation describes the present response profile, not changes in behavior over time."
              : "Your subtype signature describes the relative prominence of your reported self-esteem regulation patterns. The three dimensions remain distinct rather than defining a fixed personality type."}
          </p>
          <p className="text-sm text-muted-foreground">
            Percentages represent position within the available score range, not population
            percentiles.
          </p>
        </section>
      ) : null}

      {test.slug === "mbti" && profileType ? (
        <MbtiPreferences test={test} answers={answers} type={profileType} />
      ) : null}

      {profileType ? (
        <div className="flex flex-wrap items-center gap-4">
          <Link
            to="/mbti/$type"
            params={{ type: profileType.toLowerCase() }}
            className="font-display text-xl text-primary hover:text-gold"
          >
            Read the full {profileType} profile
          </Link>
          <Link to="/mbti" className="text-sm text-primary hover:text-gold">
            Explore the MBTI guide →
          </Link>
        </div>
      ) : null}
      {test.slug === "enneagram" ? (
        <Link
          to="/systems/$slug"
          params={{ slug: "enneagram" }}
          className="inline-flex text-sm text-primary hover:text-gold"
        >
          Explore the Enneagram guide →
        </Link>
      ) : null}

      {inkblot ? <PerceptualFingerprint scores={scores} /> : null}

      {grouped ? <GroupedProfile test={test} scores={scores} /> : null}
      {!automaticCompletion &&
      !psychopathy &&
      !grouped &&
      (test.dimensions.length > 0 || details?.length) ? (
        <div className="panel p-6 sm:p-8">
          <p className="tracking-cosmic text-[0.65rem] text-primary/80">
            {test.slug === "locus-of-control-agency"
              ? "BLIND SPOT & LEVERAGE"
              : "READING THE RESULT"}
          </p>
          <div className="mt-4 space-y-6">
            {details?.map((detail) => (
              <div key={detail.label}>
                <h3 className="font-display text-xl text-foreground">{detail.label}</h3>
                <p className="mt-2 text-sm leading-relaxed text-foreground/85">{detail.text}</p>
              </div>
            ))}
            {test.dimensions.map((dim) => {
              const score = scores[dim.key] ?? 0;
              const band = bandFor(dim, score);

              if (unobserved(dim.key)) {
                return (
                  <div key={dim.key}>
                    <h3 className="font-display text-xl text-foreground">{dim.label}</h3>
                    <p className="mt-1 text-sm text-primary">{unavailableLabel(dim.key)}</p>
                    <p className="mt-2 text-sm text-muted-foreground">
                      {perceptualCoverageReflection(scores, dim.key) ??
                        "Insufficient qualifying responses."}
                    </p>
                  </div>
                );
              }

              return (
                <div key={dim.key}>
                  <h3 className="font-display text-xl text-foreground">
                    {dim.label}{" "}
                    <span className="text-sm text-primary/80">
                      {inkblot && perceptualCoverageReflection(scores, dim.key)
                        ? "· Limited response coverage"
                        : `· ${band.label}`}
                    </span>
                  </h3>
                  <p className="mt-1 text-xs italic text-muted-foreground">{dim.blurb}</p>
                  <p className="mt-2 text-sm leading-relaxed text-foreground/85">
                    {inkblot
                      ? (perceptualCoverageReflection(scores, dim.key) ?? band.text)
                      : band.text}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      ) : null}

      {dimensional || narcissistic || flux ? (
        <p className="text-center text-xs leading-relaxed text-muted-foreground">
          {test.disclaimer}
        </p>
      ) : null}

      {automaticCompletion ? (
        <div className="panel p-6" role="status">
          <h3 className="font-display text-xl text-gold">
            {saveStatus === "saved" ? "Automatically saved" : "Automatic saving"}
          </h3>
          <p className="mt-2 text-sm text-muted-foreground">
            {saveStatus === "saved"
              ? person === 2
                ? "Added to Person 2 in your Dossier."
                : sync.accountId
                  ? "Saved to your account and added to your Dossier."
                  : "Saved in this browser and added to your local Dossier."
              : saveStatus === "error"
                ? "Could not finish saving. Your completed result is still available here."
                : "Saving your completed result…"}
          </p>
          {saveStatus === "error" && (
            <button className="mt-3 text-sm text-primary underline" onClick={onSave}>
              Retry saving
            </button>
          )}
          {sync.accountId && sync.saveError && (
            <p className="mt-3 text-sm text-destructive">
              Dossier sync failed.{" "}
              <button className="text-primary underline" onClick={sync.retry}>
                Retry Dossier sync
              </button>
            </p>
          )}
          {sync.saving && !sync.saveError && (
            <p className="mt-2 text-xs text-muted-foreground">Syncing Dossier changes…</p>
          )}
          {person === 1 && saveStatus === "saved" && (
            <Link
              to="/saved-assessments"
              className="mt-3 inline-block text-sm text-primary underline"
            >
              View Saved Assessments →
            </Link>
          )}
        </div>
      ) : (
        <div className="panel p-6">
          <h3 className="font-display text-xl text-foreground">Keep this result</h3>
          <p className="mt-2 text-sm text-muted-foreground">
            Save to your account to access this assessment on other devices. The free results and
            Add to Dossier option remain available without saving.
          </p>
          <button
            type="button"
            disabled={saveStatus === "saving" || saveStatus === "saved"}
            onClick={onSave}
            className="mt-4 rounded-full border border-primary px-5 py-2 text-sm text-primary disabled:opacity-50"
          >
            {saveStatus === "saving"
              ? "Saving…"
              : saveStatus === "saved"
                ? "Saved to account"
                : "Save to my assessments"}
          </button>
          {saveStatus === "sign-in" ? (
            <p className="mt-3 text-sm text-muted-foreground">
              <Link to="/sign-in" className="text-primary">
                Sign in
              </Link>{" "}
              to save this result.
            </p>
          ) : null}
          {saveStatus === "error" ? (
            <p role="alert" className="mt-3 text-sm text-destructive">
              Could not save this result. Please try again.
            </p>
          ) : null}
        </div>
      )}

      <div className="panel p-6 sm:p-8">
        <p className="tracking-cosmic text-[0.65rem] text-primary/80">THE DOSSIER CONNECTION</p>
        {automaticCompletion ||
        test.slug === "locus-of-control-agency" ||
        experientialInventory(test.slug) ? (
          <p className="mt-3 text-sm leading-relaxed text-foreground/85">{note.text}</p>
        ) : null}
        {archetypes.length > 0 ? (
          <>
            <p className="mt-3 text-sm leading-relaxed text-foreground/85">{note.text}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {archetypes.map((a) => (
                <Link
                  key={a.slug}
                  to="/archetype/$slug"
                  params={{ slug: a.slug }}
                  className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-3 py-1 text-xs text-foreground hover:border-primary/70"
                >
                  <ArchetypeEmblem
                    archetype={a.emblem}
                    variant="sigil"
                    className="h-11 w-11 shrink-0"
                  />
                  {a.name}
                </Link>
              ))}
            </div>
          </>
        ) : null}
        <div className="mt-6 flex flex-wrap items-center gap-3">
          {sync.status !== "ready" && (
            <p role="status" className="text-sm text-muted-foreground">
              {sync.status === "loading"
                ? "Loading your dossier…"
                : "Dossier unavailable. Reload to retry."}
            </p>
          )}
          {!automaticCompletion && (
            <CButton
              onClick={onAdd}
              disabled={sync.status !== "ready" || added || (person === 2 && !session.p2)}
            >
              {added ? "Added to Dossier ✓" : "Add this result to my Cosmic Dossier"}
            </CButton>
          )}
          {added ? (
            <>
              <Link
                to={canGenerateDossier(session) ? "/report" : "/input"}
                search={canGenerateDossier(session) ? {} : { mode: "profile" }}
                className="text-sm text-primary"
              >
                {canGenerateDossier(session) ? "View Updated Dossier" : "Complete profile details"}
              </Link>
              <Link to="/tests" className="text-sm text-primary">
                Continue Exploring Assessments
              </Link>
            </>
          ) : null}
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        {![
          ...waveTwoPrivate,
          DISSOCIATION_SLUG,
          CODEPENDENCY_SLUG,
          "psychopathy-traits",
          "emotional-identity-flux",
          "dimensional-personality-style",
          "perceptual-inkblot",
          "relational-apperception",
          "symbolic-metaphor",
          "intolerance-of-uncertainty",
          "locus-of-control-agency",
          "rejection-sensitivity",
          "cognitive-functions",
          "perfectionism",
        ].includes(test.slug) ? (
          <CButton variant="outline" onClick={onShare}>
            {copied ? "Link copied" : "Share my result"}
          </CButton>
        ) : null}
        <CButton
          variant="ghost"
          onClick={onRetake}
          disabled={automaticCompletion && saveStatus !== "saved"}
        >
          Take it again
        </CButton>
      </div>

      {articles.map((article) => (
        <Link
          key={article.slug}
          to="/articles/$slug"
          params={{ slug: article.slug }}
          className="panel block p-6 transition-transform duration-300 hover:-translate-y-0.5"
        >
          <p className="text-[0.65rem] uppercase tracking-widest text-primary/70">Go deeper</p>
          <h3 className="mt-2 font-display text-xl text-foreground">{article.title}</h3>
          <p className="mt-2 text-sm text-muted-foreground">{article.excerpt}</p>
        </Link>
      ))}

      <section>
        <div className="flex items-center gap-3 text-xs text-primary/80">
          <span className="tracking-cosmic">RELATED TESTS</span>
          <span className="h-px flex-1 bg-primary/20" />
        </div>
        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          {related.map((t) => (
            <Link
              key={t.slug}
              to="/tests/$slug"
              params={{ slug: t.slug }}
              search={{ r: undefined, person }}
              className="panel p-5 transition-transform duration-300 hover:-translate-y-0.5"
            >
              <h3 className="font-display text-lg text-foreground">{t.name}</h3>
              <p className="mt-1 text-xs text-muted-foreground">
                {t.items.length} items · {t.minutes}
              </p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

function MbtiPreferences({
  test,
  answers,
  type,
}: {
  test: TestDef;
  answers: Record<string, number>;
  type: string;
}) {
  const axes: [string, string, string, string][] = [
    ["I", "E", "Introversion", "Extraversion"],
    ["N", "S", "Intuition", "Sensing"],
    ["T", "F", "Thinking", "Feeling"],
    ["J", "P", "Judging", "Perceiving"],
  ];
  const preferences = axes.map(([left, right, leftName, rightName]) => {
    const items = test.items.filter((item) => item.choices?.some((c) => c.value === left));
    const selected = items.map((item) => item.choices?.[(answers[item.id] ?? 0) - 1]?.value);
    const a = selected.filter((value) => value === left).length;
    const b = selected.filter((value) => value === right).length;
    return { left, right, leftName, rightName, a, b };
  });
  const stacks: Record<string, string[]> = {
    INTJ: ["Ni", "Te", "Fi", "Se"],
    INTP: ["Ti", "Ne", "Si", "Fe"],
    ENTJ: ["Te", "Ni", "Se", "Fi"],
    ENTP: ["Ne", "Ti", "Fe", "Si"],
    INFJ: ["Ni", "Fe", "Ti", "Se"],
    INFP: ["Fi", "Ne", "Si", "Te"],
    ENFJ: ["Fe", "Ni", "Se", "Ti"],
    ENFP: ["Ne", "Fi", "Te", "Si"],
    ISTJ: ["Si", "Te", "Fi", "Ne"],
    ISFJ: ["Si", "Fe", "Ti", "Ne"],
    ESTJ: ["Te", "Si", "Ne", "Fi"],
    ESFJ: ["Fe", "Si", "Ne", "Ti"],
    ISTP: ["Ti", "Se", "Ni", "Fe"],
    ISFP: ["Fi", "Se", "Ni", "Te"],
    ESTP: ["Se", "Ti", "Fe", "Ni"],
    ESFP: ["Se", "Fi", "Te", "Ni"],
  };
  const roles = ["Dominant", "Auxiliary", "Tertiary", "Inferior"];
  return (
    <div className="panel space-y-6 p-6 sm:p-8">
      <h3 className="font-display text-2xl text-gold">Your preference profile</h3>
      <p className="text-sm text-muted-foreground">
        These percentages describe your selected answers, not validated confidence or ability.
        Type-match scores above are relative scores among the three leading types.
      </p>
      {preferences.map(({ left, right, leftName, rightName, a, b }) => {
        const percent = Math.round((a / (a + b || 1)) * 100);
        const alternative = type.replace(
          type.includes(left) ? left : right,
          type.includes(left) ? right : left,
        );
        return (
          <div key={left}>
            <Bar
              label={leftName + " / " + rightName}
              value={percent}
              max={100}
              caption={percent + "% / " + (100 - percent) + "%"}
            />
            {Math.abs(a - b) <= 1 ? (
              <p className="mt-2 text-xs text-muted-foreground">
                Closely balanced answers. Consider exploring {alternative} as well.
              </p>
            ) : null}
          </div>
        );
      })}
      <h3 className="font-display text-2xl text-gold">Your theoretical function stack</h3>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {stacks[type]?.map((fn, index) => (
          <div key={fn} className="rounded-lg border border-border p-3 text-center">
            <p className="font-display text-2xl text-gold">{fn}</p>
            <p className="text-xs text-muted-foreground">{roles[index]}</p>
          </div>
        ))}
      </div>
      <p className="text-sm text-muted-foreground">
        This proposed order is inferred from your type, not independently measured by this test.
      </p>
      <a href="/articles/cognitive-function-stacks" className="text-sm text-primary underline">
        Explore cognitive function stacks
      </a>
    </div>
  );
}

const attachmentFaqs = [
  {
    question: "Is this adult attachment style test free?",
    answer:
      "Yes. The 28-question Adult Attachment Style Test is free to take, and you can read your anxiety and avoidance scores, attachment quadrant, and personalized interpretation without paying. You can also add the result to your Cosmic Dossier. Creating an account is optional for taking the test; account saving is a separate feature.",
  },
  {
    question: "How accurate is an 28-question attachment test?",
    answer:
      "A short questionnaire can offer a useful snapshot of how you describe closeness, distance, and reassurance, but it cannot match the depth or established validation of longer research instruments. This 28-item ECR-inspired assessment has not been established as a validated clinical scale. Treat scores as reflection prompts, especially when they fall near the midpoint.",
  },
  {
    question: "Can you score high in both attachment anxiety and avoidance?",
    answer:
      "Yes. Anxiety and avoidance are separate dimensions, not opposite ends of one scale. Someone can strongly desire reassurance while also feeling uncomfortable with dependence or vulnerability. When both scores are elevated, this assessment places the result in the fearful-avoidant quadrant. The label describes a possible relational pattern, not a fixed identity or diagnosis.",
  },
  {
    question: "Is an attachment style test a clinical diagnosis?",
    answer:
      "No. Adult attachment styles are research-based descriptions of relationship tendencies, not psychiatric diagnoses. This educational test cannot identify a mental health disorder, determine why someone behaves a certain way, or predict whether a relationship will succeed. If relationship patterns cause persistent distress, a qualified mental health professional can help explore them in context.",
  },
];
const attachmentFaqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: attachmentFaqs.map(({ question, answer }) => ({
    "@type": "Question",
    name: question,
    acceptedAnswer: { "@type": "Answer", text: answer },
  })),
};

const attachmentReading: Record<
  string,
  { slug: string; pattern: string; habit: string; reframe: string; articles: string[] }
> = {
  Secure: {
    slug: "secure",
    pattern:
      "You may generally expect closeness and autonomy to coexist. A difficult conversation can still trigger uncertainty, but it need not threaten the entire bond.",
    habit:
      "After a disagreement, you might assume everything is fine without checking whether the other person feels heard.",
    reframe: "Try: 'I feel okay about where we landed. Is there anything we still need to repair?'",
    articles: ["secure-attachment-vs-emotional-detachment"],
  },
  "Anxious-Preoccupied": {
    slug: "anxious",
    pattern:
      "Ambiguous distance may activate worry about being unwanted, making reassurance feel urgently necessary.",
    habit: "A delayed reply prompts several follow-up messages or an assumption of rejection.",
    reframe:
      "Try: 'I noticed I got worried when I didn't hear back. Could we talk about what response times work for us?'",
    articles: [
      "why-some-people-need-reassurance-constantly",
      "the-pursuer-distancer-cycle-explained",
    ],
  },
  "Dismissive-Avoidant": {
    slug: "dismissive-avoidant",
    pattern:
      "Requests for emotional closeness may register as pressure, especially when independence feels at risk.",
    habit: "You go silent during conflict and leave the other person unsure when you will return.",
    reframe: "Try: 'I need 30 minutes to settle down. I want to come back and talk at seven.'",
    articles: ["why-avoidant-people-pull-away-when-they-care", "avoidance-vs-healthy-independence"],
  },
  "Fearful-Avoidant": {
    slug: "fearful-avoidant",
    pattern:
      "You may long for connection while also anticipating hurt when intimacy deepens, creating an approach-and-retreat cycle.",
    habit: "After asking for closeness, you pull away when the other person responds.",
    reframe:
      "Try: 'Part of me wants closeness and part feels overwhelmed. Could we slow down without disconnecting?'",
    articles: [
      "disorganized-fearful-avoidant-attachment",
      "why-someone-can-love-you-and-still-push-you-away",
    ],
  },
};

function AttachmentResultDetails({ scores }: { scores: Record<string, number> }) {
  const anxiety = Math.max(0, Math.min(100, scores["anxiety"] ?? 50));
  const avoidance = Math.max(0, Math.min(100, scores["avoidance"] ?? 50));
  const primary = attachmentQuadrant(scores);
  const info = attachmentReading[primary];
  if (!info) return null;
  const nearAnxiety = Math.abs(anxiety - 50) <= 10;
  const nearAvoidance = Math.abs(avoidance - 50) <= 10;
  const adjacent = [
    nearAnxiety ? attachmentQuadrant({ anxiety: anxiety < 50 ? 51 : 49, avoidance }) : null,
    nearAvoidance ? attachmentQuadrant({ anxiety, avoidance: avoidance < 50 ? 51 : 49 }) : null,
  ].filter((value): value is string => value != null && value !== primary);
  const secondary = [...new Set(adjacent)];
  return (
    <section className="panel space-y-6 p-6 sm:p-8" aria-label="Attachment profile details">
      <div>
        <p className="tracking-cosmic text-[0.65rem] text-primary/80">YOUR ATTACHMENT MAP</p>
        <h3 className="mt-2 font-display text-2xl text-gold">
          Primary: {primary === "Anxious-Preoccupied" ? "Anxious" : primary}
        </h3>
        <p className="mt-2 text-sm text-foreground/85">
          Attachment Anxiety: <strong>{anxiety}%</strong> · Attachment Avoidance:{" "}
          <strong>{avoidance}%</strong>
        </p>
        <p className="mt-2 text-sm text-muted-foreground">
          {secondary.length
            ? `Near a quadrant boundary; neighboring tendency: ${secondary.join(" or ")}. Small changes in responses could change the label.`
            : "No adjacent quadrant falls within 10 points of your current midpoint boundary."}{" "}
          These are normalized questionnaire scores, not population percentiles.
        </p>
      </div>
      <div className="mx-auto max-w-md">
        <svg
          viewBox="0 0 360 350"
          role="img"
          aria-label={`Attachment quadrant map. Anxiety ${anxiety} percent horizontally; avoidance ${avoidance} percent vertically. ${primary} quadrant.`}
          className="w-full"
        >
          <rect
            x="35"
            y="25"
            width="290"
            height="290"
            fill="none"
            stroke="currentColor"
            strokeOpacity=".4"
          />
          <line
            x1="180"
            x2="180"
            y1="25"
            y2="315"
            stroke="currentColor"
            strokeDasharray="4 5"
            strokeOpacity=".5"
          />
          <line
            x1="35"
            x2="325"
            y1="170"
            y2="170"
            stroke="currentColor"
            strokeDasharray="4 5"
            strokeOpacity=".5"
          />
          <g fill="currentColor" opacity=".75" fontSize="11" textAnchor="middle">
            <text x="107" y="96">
              Dismissive-Avoidant
            </text>
            <text x="253" y="96">
              Fearful-Avoidant
            </text>
            <text x="107" y="245">
              Secure
            </text>
            <text x="253" y="245">
              Anxious
            </text>
            <text x="180" y="342">
              Attachment Anxiety →
            </text>
            <text transform="translate(13 170) rotate(-90)">Attachment Avoidance →</text>
          </g>
          <circle
            cx={35 + anxiety * 2.9}
            cy={315 - avoidance * 2.9}
            r="9"
            fill="#e6bb71"
            stroke="currentColor"
            strokeWidth="2"
          />
        </svg>
      </div>
      <div className="space-y-5 text-sm leading-relaxed">
        <div>
          <h4 className="font-display text-xl text-foreground">
            Core Relational Pattern &amp; Trigger
          </h4>
          <p className="mt-2 text-foreground/85">{info.pattern}</p>
        </div>
        <div>
          <h4 className="font-display text-xl text-foreground">
            Default Reactive Habit → Secure Reframe
          </h4>
          <p className="mt-2 text-foreground/85">{info.habit}</p>
          <p className="mt-2 text-primary">{info.reframe}</p>
        </div>
        <div>
          <h4 className="font-display text-xl text-foreground">Recommended Next Reading</h4>
          <ul className="mt-2 list-disc space-y-2 pl-5">
            <li>
              <Link
                to="/attachment/$slug"
                params={{ slug: info.slug }}
                className="text-primary underline"
              >
                Your {primary} attachment guide
              </Link>
            </li>
            <li>
              <Link
                to="/articles/$slug"
                params={{ slug: "the-two-dimensions-of-attachment" }}
                className="text-primary underline"
              >
                The Two Dimensions of Attachment
              </Link>
            </li>
            {info.articles.map((slug) => (
              <li key={slug}>
                <Link to="/articles/$slug" params={{ slug }} className="text-primary underline">
                  {articleBySlug(slug)?.title ?? slug}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <p className="text-xs leading-relaxed text-muted-foreground">
        Educational reflection only, not a diagnosis. Your attachment responses can vary across
        relationships and circumstances. Add this profile to your Cosmic Dossier using the button
        below.
      </p>
    </section>
  );
}

function AttachmentEducation() {
  return (
    <section className="mt-20 space-y-10 border-t border-border pt-10 text-sm leading-7 text-foreground/85">
      <div className="space-y-4">
        <h2 className="font-display text-3xl text-foreground">
          How the Adult Attachment Style Assessment Works
        </h2>
        <p>
          This free adult attachment style test asks 28 questions about how you respond to
          closeness, reassurance, emotional vulnerability, and distance in relationships. Each
          statement uses a seven-point agreement scale. Answer based on what you tend to do, rather
          than what you think a healthy relationship should look like. There are no right answers
          and no requirement to fit a particular personality type.
        </p>
        <p>
          The assessment uses two continuous dimensions: attachment anxiety and attachment
          avoidance. Anxiety describes sensitivity to possible rejection, abandonment, or changes in
          a partner's availability. Avoidance describes discomfort with dependence, emotional
          exposure, or sustained closeness. The dimensions can move independently. Someone may feel
          comfortable with intimacy yet worry about losing it, or prefer distance without frequently
          fearing abandonment.
        </p>
        <p>
          This approach draws on the Experiences in Close Relationships (ECR) framework developed by
          Brennan, Clark, and Shaver (1998), with later measurement work by Fraley, Waller, and
          Brennan (2000). Our 18 items are an original, abbreviated educational questionnaire
          informed by that two-dimensional approach, not the validated full ECR or ECR-R instrument.
          Some security-oriented statements are reverse-scored, so agreement with comfort in
          dependence or trust contributes to lower insecurity scores on the relevant dimension.
        </p>
        <p>
          Each dimension is converted to a score from 0 to 100. The percentages represent normalized
          responses within this questionnaire, not population percentiles, probabilities, or
          clinical severity ratings. A midpoint at 50 separates four descriptive quadrants. Scores
          near that boundary deserve special caution: a small change in answers can change the
          displayed style without signaling a major shift in how you relate. The map is more
          informative than treating any single label as a permanent identity.
        </p>
        <p>
          Relationships also have contexts. A consistently responsive partner, prolonged conflict,
          recent loss, or an unfamiliar dating situation can affect what feels safe. Your answers
          may reflect a general tendency, a specific relationship, or a difficult period. Consider
          concrete examples from your life alongside the score rather than using a category to
          explain every reaction.
        </p>
      </div>
      <div className="space-y-4">
        <h2 className="font-display text-3xl text-foreground">
          Understanding the Four Adult Attachment Styles
        </h2>
        <p>
          <Link
            to="/attachment/$slug"
            params={{ slug: "secure" }}
            className="text-primary underline"
          >
            Secure attachment
          </Link>{" "}
          falls in the lower-anxiety, lower-avoidance quadrant. It describes relative comfort with
          intimacy and independence, not constant calm or the absence of conflict. Secure relating
          includes asking for help, respecting boundaries, and repairing misunderstandings without
          needing perfection from either person.
        </p>
        <p>
          <Link
            to="/attachment/$slug"
            params={{ slug: "anxious" }}
            className="text-primary underline"
          >
            Anxious attachment
          </Link>{" "}
          combines higher anxiety with lower avoidance. Closeness matters, but uncertainty can feel
          especially charged. Someone may seek reassurance or closely monitor changes in tone and
          contact. Growth often involves naming needs clearly while building ways to tolerate
          ordinary ambiguity.
        </p>
        <p>
          <Link
            to="/attachment/$slug"
            params={{ slug: "dismissive-avoidant" }}
            className="text-primary underline"
          >
            Dismissive-avoidant attachment
          </Link>{" "}
          combines lower anxiety with higher avoidance. Independence and self-reliance may feel
          safer than relying on others. Healthy autonomy is valuable; the useful question is whether
          distance remains a flexible choice or becomes an automatic response whenever vulnerability
          appears.
        </p>
        <p>
          <Link
            to="/attachment/$slug"
            params={{ slug: "fearful-avoidant" }}
            className="text-primary underline"
          >
            Fearful-avoidant attachment
          </Link>{" "}
          combines higher anxiety and higher avoidance. A person may want closeness while also
          anticipating hurt or feeling overwhelmed by it. This tension can create an
          approach-and-retreat pattern, but it does not mean that every difficult relationship or
          mixed feeling belongs in this category.
        </p>
        <p>
          For the wider research context, visit our{" "}
          <Link to="/attachment" className="text-primary underline">
            attachment theory guide
          </Link>{" "}
          and{" "}
          <Link
            to="/articles/$slug"
            params={{ slug: "the-two-dimensions-of-attachment" }}
            className="text-primary underline"
          >
            The Two Dimensions of Attachment
          </Link>
          . These resources explain why continuous scores, relational context, and learned patterns
          often matter more than a four-style label. No style makes someone inherently a good or bad
          partner, and greater security is a set of practices that can develop over time.
        </p>
      </div>
      <div className="space-y-5">
        <h2 className="font-display text-3xl text-foreground">Frequently Asked Questions</h2>
        {attachmentFaqs.map(({ question, answer }) => (
          <div key={question}>
            <h3 className="font-display text-xl text-foreground">{question}</h3>
            <p className="mt-2">{answer}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

const bigFiveFaqs = [
  {
    question: "Is this Big Five personality test free?",
    answer:
      "Yes. You can complete all 20 Mini-IPIP questions and view your five trait scores, behavioral interpretations, and cross-trait insights without paying. No account is required to take the test. You can also add your results to a Cosmic Dossier; optional account saving and other site features are separate from the free assessment.",
  },
  {
    question: "How accurate is a 20-question Mini-IPIP Big Five test?",
    answer:
      "The Mini-IPIP was developed and evaluated as a brief measure of broad personality traits. Four items per dimension provide a useful estimate, but longer instruments can capture more facets and offer greater precision. Self-report, context, and response habits also influence scores, so interpret small differences cautiously rather than treating them as definitive.",
  },
  {
    question: "What is the best Big Five personality score?",
    answer:
      "There is no universally best score or ideal combination of Big Five traits. Each dimension describes tendencies that can be helpful in some situations and challenging in others. A middle-range score is not a deficiency, and a high score is not an achievement. Consider how your tendencies fit your goals, relationships, and environment.",
  },
  {
    question: "Can your Big Five personality traits change over time?",
    answer:
      "Yes. Personality traits show relative stability, but they can also change gradually across adulthood, through experiences, changing roles, and sustained behavioral practice. Short-term changes in questionnaire scores may reflect mood or circumstances rather than lasting trait change. Repeated assessments over longer periods can help you reflect on patterns without overinterpreting individual fluctuations.",
  },
  {
    question: "Does a high Neuroticism score mean I have a mental health disorder?",
    answer:
      "No. Neuroticism describes a tendency toward negative emotional experiences and sensitivity to stress. A higher score does not establish a psychiatric diagnosis, and people across the trait range can experience mental health difficulties. If distress is persistent or interferes with daily functioning, a qualified mental health professional can assess your circumstances more comprehensively.",
  },
];
const bigFiveFaqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: bigFiveFaqs.map(({ question, answer }) => ({
    "@type": "Question",
    name: question,
    acceptedAnswer: { "@type": "Answer", text: answer },
  })),
};

function BigFiveInsights({ scores }: { scores: Record<string, number> }) {
  const traits = [
    {
      key: "openness",
      name: "Openness",
      low: "favor familiar approaches",
      mid: "balance novelty and familiarity",
      high: "explore new possibilities",
    },
    {
      key: "conscientiousness",
      name: "Conscientiousness",
      low: "prefer flexible routines",
      mid: "adapt your level of structure",
      high: "favor planning and follow-through",
    },
    {
      key: "extraversion",
      name: "Extraversion",
      low: "prefer quieter settings",
      mid: "vary your social engagement",
      high: "seek social engagement",
    },
    {
      key: "agreeableness",
      name: "Agreeableness",
      low: "prioritize direct disagreement",
      mid: "balance cooperation and assertion",
      high: "prioritize cooperation",
    },
    {
      key: "neuroticism",
      name: "Neuroticism",
      low: "remain relatively steady under stress",
      mid: "vary in emotional responsiveness",
      high: "respond sensitively to stress",
    },
  ].map((t) => ({ ...t, score: scores[t.key] ?? 50 }));
  const sorted = [...traits].sort((a, b) => b.score - a.score);
  const highest = sorted[0]!;
  const lowest = sorted[sorted.length - 1]!;
  const phrase = (t: typeof highest) => (t.score <= 35 ? t.low : t.score >= 66 ? t.high : t.mid);
  const o = scores["openness"] ?? 50;
  const c = scores["conscientiousness"] ?? 50;
  const a = scores["agreeableness"] ?? 50;
  const n = scores["neuroticism"] ?? 50;
  const note =
    o >= 66 && c <= 35
      ? "Curiosity paired with flexible organization may make starting projects easier than finishing them. Try giving one promising idea a small, concrete deadline."
      : o >= 66 && c >= 66
        ? "Curiosity and planning may support turning ideas into sustained projects. Leave room for experiments that do not need an immediate outcome."
        : a >= 66 && n >= 66
          ? "Cooperation and emotional sensitivity may make interpersonal uncertainty especially noticeable. Check your interpretation with others and protect time for your own needs."
          : a <= 35 && n >= 66
            ? "Directness and emotional sensitivity may make disagreements feel urgent. Consider taking time to settle before communicating a concern."
            : "Consider how your tendencies work together in a specific situation, rather than treating any single score as a complete explanation of your behavior.";
  return (
    <section className="panel space-y-4 p-6 sm:p-8">
      <h3 className="font-display text-2xl text-gold">How your traits work together</h3>
      <p className="text-sm text-muted-foreground">
        Scores are normalized questionnaire values, not population percentiles. These descriptive
        bands are not clinical cutoffs.
      </p>
      <p className="text-sm leading-relaxed">
        {highest.score === lowest.score
          ? "Your five scores are equal, so this questionnaire does not identify a relative high or low trait."
          : `Your profile ranges from ${lowest.score}/100 (${lowest.name}) to ${highest.score}/100 (${highest.name}). You may ${phrase(highest)} while also tending to ${phrase(lowest)}. Consider when these tendencies complement each other or require different strategies.`}
      </p>
      <p className="text-sm leading-relaxed">{note}</p>
      <h4 className="font-display text-xl">Recommended next reading</h4>
      <ul className="list-disc space-y-2 pl-5 text-sm">
        <li>
          <Link
            to="/articles/$slug"
            params={{ slug: "personality-traits-vs-personality-disorders" }}
            className="text-primary underline"
          >
            Personality traits vs. personality disorders
          </Link>
        </li>
        <li>
          <Link to="/mbti" className="text-primary underline">
            Explore MBTI personality types
          </Link>
        </li>
        <li>
          <Link to="/attachment" className="text-primary underline">
            Explore attachment theory
          </Link>
        </li>
      </ul>
      <p className="text-sm text-muted-foreground">
        Use Build My Dossier below to combine these scores with other assessments.
      </p>
    </section>
  );
}

function BigFiveEducation() {
  const rows = [
    [
      "Scoring format",
      "Continuous trait scores",
      "Categorical type preferences",
      "Continuous trait scores",
    ],
    ["Core dimensions", "5", "4 preference pairs", "6"],
    [
      "Emotional stability / Neuroticism?",
      "Yes",
      "No direct equivalent",
      "Emotionality, a related but distinct trait",
    ],
    ["Honesty-Humility?", "No separate dimension", "No", "Yes"],
    [
      "Primary use in psychology",
      "Trait research and individual differences",
      "Type-based reflection and development",
      "Trait research, including honesty and fairness",
    ],
  ];
  return (
    <section className="mt-20 space-y-10 border-t border-border pt-10 text-sm leading-7 text-foreground/85">
      <div className="space-y-4">
        <h2 className="font-display text-3xl text-foreground">
          How the Big Five (OCEAN) Personality Test Works
        </h2>
        <p>
          The Five-Factor Model describes personality using five broad dimensions: Openness to
          Experience, Conscientiousness, Extraversion, Agreeableness, and Neuroticism. Together they
          form the acronym OCEAN. Rather than assigning a single personality type, the model
          describes how strongly you report each tendency. Two people can share a similar level of
          Extraversion while differing substantially in their approach to planning, novelty, or
          stress.
        </p>
        <p>
          This free 20-item assessment uses the Mini-IPIP developed and validated by Donnellan and
          colleagues (2006), derived from Lewis Goldberg's public-domain International Personality
          Item Pool. Each trait is represented by four statements. Some statements are
          reverse-scored so that agreement with the opposite tendency contributes appropriately to
          the final score. Answer according to your typical behavior rather than your ideal self.
        </p>
        <p>
          Continuous scores preserve differences that categorical systems can obscure, particularly
          near the middle of a scale. The results here range from 0 to 100 and describe your
          responses, not your ranking against a reference population. The three descriptive bands
          are educational aids rather than standardized diagnostic thresholds. A short questionnaire
          offers a starting point for reflection, not an exhaustive account of personality.
        </p>
      </div>
      <div className="space-y-4">
        <h2 className="font-display text-3xl text-foreground">
          The Five OCEAN Dimensions Explained
        </h2>
        <p>
          <strong>Openness to Experience:</strong> Higher scores may reflect imagination and
          curiosity about unfamiliar ideas. Lower scores may reflect a preference for concrete
          information and established approaches. Both can be useful: exploration helps generate
          alternatives, while familiarity can support consistency.
        </p>
        <p>
          <strong>Conscientiousness:</strong> This dimension concerns organization, persistence, and
          self-regulation. Higher scores may support dependable planning, while lower scores may
          accompany a more spontaneous approach. Structure can help with commitments, but
          flexibility matters when circumstances change.
        </p>
        <p>
          <strong>Extraversion:</strong> This trait describes sociability, assertiveness, and
          engagement with stimulating environments. Higher scores may support active participation
          in groups; lower scores may accompany a preference for quieter settings. Neither pole
          determines social skill or the capacity for meaningful relationships.
        </p>
        <p>
          <strong>Agreeableness:</strong> This dimension describes cooperation, compassion, and
          interpersonal accommodation. Higher scores may support collaborative relationships, while
          lower scores may support direct challenges to others' assumptions. Both empathy and
          assertiveness can be valuable depending on the situation.
        </p>
        <p>
          <strong>Neuroticism (Emotional Sensitivity):</strong> Higher scores indicate a greater
          reported tendency toward distress and negative emotion, while lower scores indicate
          greater emotional stability. Sensitivity can draw attention to concerns; steadiness can
          help under pressure. Neither score determines mental health or personal worth.
        </p>
      </div>
      <div className="space-y-4">
        <h2 className="font-display text-3xl text-foreground">Big Five vs. MBTI vs. HEXACO</h2>
        <p>
          These frameworks organize personality differently. The Big Five and HEXACO use continuous
          traits, while{" "}
          <Link to="/mbti" className="text-primary underline">
            MBTI
          </Link>{" "}
          commonly reports a four-letter type. HEXACO also includes Honesty-Humility and reorganizes
          some emotional and interpersonal traits, so its dimensions are not exact equivalents of
          OCEAN.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-xs sm:text-sm">
            <thead>
              <tr>
                {["Feature", "Big Five (OCEAN)", "MBTI (16 Types)", "HEXACO"].map((h) => (
                  <th key={h} scope="col" className="border border-border p-3 text-primary">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map(([feature, ...values]) => (
                <tr key={feature}>
                  <th scope="row" className="border border-border p-3 font-medium">
                    {feature}
                  </th>
                  {values.map((v, i) => (
                    <td key={i} className="border border-border p-3">
                      {v}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>
          Trait scores can complement other perspectives, including{" "}
          <Link to="/attachment" className="text-primary underline">
            attachment theory
          </Link>
          , without implying that different frameworks measure the same psychological constructs.
        </p>
      </div>
      <div className="space-y-5">
        <h2 className="font-display text-3xl text-foreground">Frequently Asked Questions</h2>
        {bigFiveFaqs.map(({ question, answer }) => (
          <div key={question}>
            <h3 className="font-display text-xl text-foreground">{question}</h3>
            <p className="mt-2">{answer}</p>
          </div>
        ))}
      </div>
      <div className="space-y-3">
        <h2 className="font-display text-3xl text-foreground">Academic References</h2>
        <p>
          Donnellan, M. B., Oswald, F. L., Baird, B. M., &amp; Lucas, R. E. (2006). The Mini-IPIP
          scales: Tiny-yet-effective measures of the Big Five factors of personality.{" "}
          <em>Psychological Assessment, 18</em>(2), 192–203.
        </p>
        <p>
          Goldberg, L. R. (1992). The development of markers for the Big-Five factor structure.{" "}
          <em>Psychological Assessment, 4</em>(1), 26–42.
        </p>
        <p>
          Costa, P. T., &amp; McCrae, R. R. (1992).{" "}
          <em>
            Revised NEO Personality Inventory (NEO-PI-R) and NEO Five-Factor Inventory (NEO-FFI)
            professional manual.
          </em>{" "}
          Psychological Assessment Resources.
        </p>
      </div>
    </section>
  );
}

function sd3Mean(test: TestDef, answers: Record<string, number>, key: string) {
  const items = test.items.filter((item) => item.dimension === key);
  return (
    items.reduce((sum, item) => {
      const raw = answers[item.id] ?? 3;
      return sum + (item.reverse ? 6 - raw : raw);
    }, 0) / items.length
  );
}

const sd3Readings: Record<string, string[][]> = {
  machiavellianism: [
    [
      "You report relatively little reliance on manipulation or concealed agendas.",
      "Transparent negotiation may feel more natural than building leverage.",
      "Practice boundaries and verify others' intentions without assuming bad faith.",
    ],
    [
      "You report some strategic caution while retaining room for cooperation.",
      "You may weigh alliances and timing when interests conflict.",
      "Notice when protecting your interests begins to undermine mutual trust.",
    ],
    [
      "You endorse more calculated influence and guarded disclosure.",
      "Planning and leverage may feature prominently in your approach to competition.",
      "Check whether tactics respect consent, reciprocity, and long-term trust.",
    ],
  ],
  narcissism: [
    [
      "You report relatively little desire for exceptional status or attention.",
      "You may prefer contributing without public recognition.",
      "Make room for healthy self-advocacy without equating visibility with arrogance.",
    ],
    [
      "Recognition and leadership may appeal to you in some circumstances.",
      "You may enjoy opportunities to demonstrate competence or influence.",
      "Notice how you respond to criticism and share credit with others.",
    ],
    [
      "You endorse more status seeking, admiration seeking, or exceptional self-regard.",
      "Visibility and leadership opportunities may be especially motivating.",
      "Practice receiving feedback, acknowledging limitations, and sharing recognition.",
    ],
  ],
  psychopathy: [
    [
      "You report relatively little endorsement of the scale's antagonistic and risky behaviors.",
      "You may prefer measured decisions and less confrontational approaches.",
      "Maintain assertiveness without assuming that a low score guarantees empathy.",
    ],
    [
      "You report mixed endorsement of impulsive, antagonistic, or risk-taking tendencies.",
      "Your responses may reflect different approaches to conflict and uncertainty.",
      "Pause before retaliating and consider consequences for yourself and others.",
    ],
    [
      "You endorse more of the scale's impulsive, retaliatory, or callous tendencies.",
      "Risk taking or rapid confrontation may influence some decisions.",
      "Build deliberate pauses, accountability, and attention to others' boundaries.",
    ],
  ],
};

function DarkTriadInsights({ test, scores }: { test: TestDef; scores: Record<string, number> }) {
  const headings = [
    "Interpersonal & Social Dynamics",
    "Workplace & Strategic Tendencies",
    "Blind Spots & Self-Regulation",
  ];
  return (
    <section className="space-y-4">
      {test.dimensions.map((dim) => {
        const score = scores[dim.key] ?? 0;
        const reading = sd3Readings[dim.key]?.[score <= 33 ? 0 : score >= 67 ? 2 : 1];
        return (
          <div key={dim.key} className="panel space-y-4 p-6 sm:p-8">
            <h3 className="font-display text-2xl text-foreground">{dim.label}</h3>
            {headings.map((heading, i) => (
              <div key={heading}>
                <h4 className="text-sm font-medium text-primary">{heading}</h4>
                <p className="mt-1 text-sm leading-relaxed text-foreground/85">{reading?.[i]}</p>
              </div>
            ))}
          </div>
        );
      })}
      <div className="panel space-y-3 p-6">
        <h3 className="font-display text-xl text-foreground">A trait score is not a diagnosis</h3>
        <p className="text-sm text-muted-foreground">
          The SD3 measures subclinical traits on a continuum, not NPD or ASPD. These descriptive
          bands are not clinical cutoffs or population percentiles.
        </p>
        <div className="flex flex-wrap gap-3 text-sm text-primary">
          <Link to="/articles/$slug" params={{ slug: "understanding-the-dark-triad" }}>
            Understanding the Dark Triad
          </Link>
          <Link
            to="/articles/$slug"
            params={{ slug: "psychopathy-vs-sociopathy-vs-antisocial-personality-disorder" }}
          >
            Psychopathy, sociopathy, and ASPD
          </Link>
          <Link
            to="/tests/$slug"
            params={{ slug: "big-five" }}
            search={{ r: undefined, person: undefined }}
          >
            Take the Big Five test
          </Link>
        </div>
      </div>
    </section>
  );
}

const sd3Faqs = [
  {
    question: "Is the Dark Triad test a clinical diagnosis?",
    answer:
      "No. The SD3 measures self-reported personality tendencies, not personality disorders. A high narcissism score does not establish narcissistic personality disorder, and a high psychopathy score does not establish antisocial personality disorder. Clinical assessment requires a broader history, context, functional impairment, and professional judgment.",
  },
  {
    question: "Why does the SD3 include reverse-scored questions?",
    answer:
      "Five statements are keyed in the opposite direction. Agreement with these statements contributes a lower trait score after reversal. This helps address habitual agreement with questionnaire statements, although reverse wording can also introduce confusion. It does not eliminate response bias or guarantee accurate self-report.",
  },
  {
    question: "Can you score high on only one Dark Triad trait?",
    answer:
      "Yes. The three traits overlap but are scored independently. Someone may endorse strategic manipulation without endorsing impulsive retaliation or a strong desire for admiration. The separate nine-item scores preserve these distinctions rather than treating every elevated response as evidence of one uniform personality profile.",
  },
  {
    question: "How does the Dark Triad relate to the Big Five personality traits?",
    answer:
      "Dark Triad traits are generally associated with lower agreeableness, but their relationships with other Big Five dimensions vary. Narcissistic grandiosity can overlap with extraversion, while impulsive psychopathy can overlap with lower conscientiousness. These are group-level associations, not rules for interpreting an individual person's scores.",
  },
  {
    question: "What is the difference between the Dark Triad and the Dark Tetrad?",
    answer:
      "The Dark Tetrad adds everyday sadism to Machiavellianism, narcissism, and psychopathy. Sadism concerns enjoyment of others' suffering, rather than simply pursuing personal advantage or disregarding another person's feelings. The SD3 does not contain a separate sadism scale and cannot provide a Dark Tetrad profile.",
  },
  {
    question: "Can Dark Triad traits change over time?",
    answer:
      "Personality traits show some stability, but they are not immutable. Development, relationships, changing environments, and deliberate behavioral practice may influence how tendencies are expressed. A different score on a later test can also reflect mood, context, or measurement error rather than lasting personality change.",
  },
];

const sd3Schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebApplication",
      name: "Short Dark Triad (SD3) Test",
      url: "https://www.cosmicdossier.com/tests/dark-triad",
      applicationCategory: "EducationalApplication",
      operatingSystem: "Any",
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    },
    {
      "@type": "Quiz",
      name: "27-item Short Dark Triad (SD3)",
      educationalUse: "Personality self-reflection",
      about: ["Machiavellianism", "Narcissism", "Psychopathy"],
      isAccessibleForFree: true,
    },
    {
      "@type": "FAQPage",
      mainEntity: sd3Faqs.map(({ question, answer }) => ({
        "@type": "Question",
        name: question,
        acceptedAnswer: { "@type": "Answer", text: answer },
      })),
    },
  ],
};

function NarcissisticDynamicsEducation() {
  return (
    <section className="panel space-y-6 p-6 sm:p-8">
      <h2 className="font-display text-2xl text-gold">Three pathways of narcissistic expression</h2>
      <p className="text-sm leading-relaxed text-foreground/85">
        Narcissistic dynamics concern the regulation of self-esteem, personal significance and
        recognition. These processes extend beyond the familiar stereotype of overt arrogance.
      </p>
      <div className="space-y-4">
        {[
          {
            title: "Grandiose / Agentic",
            text: "Self-enhancement through achievement, exceptionalism, admiration, status and interpersonal influence. Recognition reinforces a sense of personal significance.",
          },
          {
            title: "Vulnerable / Covert",
            text: "Self-esteem regulation organized around sensitivity to criticism, shame, perceived rejection, envy and withdrawal. Recognition is desired while exposure to evaluation feels threatening.",
          },
          {
            title: "Communal",
            text: "Self-enhancement through an identity of exceptional helpfulness, generosity or moral virtue. The distinction concerns the need for recognition through helping, rather than generosity itself.",
          },
        ].map((entry) => (
          <div key={entry.title} className="rounded-lg border border-border p-4">
            <h3 className="font-display text-xl text-foreground">{entry.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{entry.text}</p>
          </div>
        ))}
      </div>
      <h3 className="font-display text-xl text-foreground">Explore the underlying psychology</h3>
      <p className="text-sm leading-relaxed text-muted-foreground">
        Psychodynamic perspectives associated with Heinz Kohut, James Masterson and Elinor Greenberg
        offer additional frameworks for examining self-esteem regulation, defensive organization and
        interpersonal recognition.
      </p>
      <div className="flex flex-wrap gap-3 text-sm text-primary">
        <a href="/tests/dark-triad">Dark Triad</a>
        <a href="/tests/dimensional-personality-style">Dimensional Personality Style</a>
        <a href="/tests/defense-mechanisms">Defense Mechanisms</a>
        <a href="/personality-disorders">Personality Disorders</a>
        <a href="/articles/personality-development-psychodynamic-theory">Personality Development</a>
      </div>
      <div className="space-y-2 border-t border-border pt-4 text-xs leading-relaxed text-muted-foreground">
        <h3 className="text-sm font-medium text-foreground">Research foundations</h3>
        <p>
          Pincus et al. (2009). Initial construction and validation of the Pathological Narcissism
          Inventory. Psychological Assessment, 21(3), 365–379.
        </p>
        <p>
          Miller et al. (2011). Grandiose and vulnerable narcissism: A nomological network analysis.
          Journal of Personality, 79(5), 1013–1042.
        </p>
        <p>
          Gebauer et al. (2012). Communal narcissism. Journal of Personality and Social Psychology,
          103(5), 854–878.
        </p>
      </div>
    </section>
  );
}

function DarkTriadEducation() {
  const rows = [
    [
      "Core Motivation",
      "Personal advantage and control",
      "Admiration and status",
      "Immediate reward or dominance",
    ],
    ["Primary Tactics", "Calculated influence", "Self-promotion", "Risk taking or retaliation"],
    ["Impulse Control", "Often more deliberate", "Variable", "Often lower"],
    [
      "Emotional Sensitivity",
      "Strategic attention to others",
      "Sensitivity to status and criticism",
      "Reduced concern for harm in some contexts",
    ],
    [
      "Clinical Counterpart",
      "No direct diagnosis",
      "Related to, but distinct from, NPD",
      "Overlaps with, but is distinct from, ASPD",
    ],
  ];
  return (
    <section className="mt-20 space-y-10 border-t border-border pt-10 text-sm leading-7 text-foreground/85">
      <div className="space-y-4">
        <h2 className="font-display text-3xl text-foreground">
          What Is the Short Dark Triad (SD3) Test?
        </h2>
        <p>
          Paulhus and Williams introduced the Dark Triad framework in 2002 to study three
          overlapping but distinguishable personality constructs: Machiavellianism, narcissism, and
          psychopathy. Rather than treating socially aversive behavior as a single category, the
          framework asks how different motives and patterns of self-interest relate to one another.
          A person can endorse one set of tendencies without endorsing all three.
        </p>
        <p>
          Jones and Paulhus developed the Short Dark Triad in 2014 as a brief research measure with
          nine statements per trait. Its 27 items offer more coverage than the 12-item Dirty Dozen
          while remaining practical for short assessments. Five reverse-keyed statements help
          address habitual agreement, although they cannot remove every source of bias. The
          questionnaire remains a self-report instrument rather than an observation of behavior or
          an independent assessment of another person's character.
        </p>
        <p>
          Answer according to your usual behavior, not a particularly difficult week or an idealized
          version of yourself. Privacy, ambition, confidence, and assertiveness are not inherently
          harmful. What matters in everyday life is how motives translate into actions, whether
          other people's autonomy is respected, and whether patterns cause recurring harm.
          Individual statements should not be interpreted in isolation.
        </p>
      </div>
      <div className="space-y-4">
        <h2 className="font-display text-3xl text-foreground">
          Comparing the Three Dark Triad Traits
        </h2>
        <p>
          Machiavellianism emphasizes calculated self-interest and strategic influence. Narcissism
          in the SD3 primarily concerns grandiosity, recognition, and status. Psychopathy captures
          aspects of callousness, retaliation, and impulsive risk taking. The following comparisons
          describe broad theoretical tendencies, not fixed rules about individuals or predictions of
          their behavior.
        </p>
        <div className="overflow-x-auto rounded-lg border border-border">
          <table className="w-full min-w-[560px] text-left text-xs">
            <thead className="bg-primary/10">
              <tr>
                {["Dimension", "Machiavellianism", "Narcissism", "Psychopathy"].map((heading) => (
                  <th key={heading} scope="col" className="p-3">
                    {heading}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map(([label, ...cells]) => (
                <tr key={label} className="border-t border-border">
                  <th scope="row" className="p-3 font-medium">
                    {label}
                  </th>
                  {cells.map((cell, i) => (
                    <td key={i} className="p-3 align-top">
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>
          These traits can overlap in antagonism and self-interest, yet the distinction between
          calculated and impulsive behavior matters. A strategic person may plan carefully, whereas
          someone endorsing impulsive retaliation may act without considering longer-term
          consequences. Neither pattern can be established from a single questionnaire response.
        </p>
      </div>
      <div className="space-y-4">
        <h2 className="font-display text-3xl text-foreground">
          How SD3 Scores Are Calculated &amp; Interpreted
        </h2>
        <p>
          Each statement uses a five-point agreement scale from 1 (strongly disagree) to 5 (strongly
          agree). Reverse-keyed items are transformed using six minus the original response. The
          nine adjusted responses for each trait are averaged independently, producing a mean
          between 1.00 and 5.00. Subtracting one from the mean and dividing by four gives its
          position on the scale, expressed as a percentage.
        </p>
        <p>
          For readability, this site groups means rounded to one decimal into low (1.0–2.3),
          moderate (2.4–3.6), and high (3.7–5.0) ranges. These are descriptive intervals, not
          published clinical thresholds or population percentiles. A score of 75 percent means three
          quarters of the possible scale range, not that you score above 75 percent of people. Small
          differences should not be overinterpreted.
        </p>
        <p>
          Subclinical traits exist on a continuum. Narcissistic personality disorder and antisocial
          personality disorder involve clinical criteria and broader patterns of functioning that
          the SD3 cannot establish. Psychopathy is also not interchangeable with ASPD. The results
          are most useful as prompts to examine recurring behavior, seek feedback, and consider
          whether your choices align with your values.
        </p>
        <p>
          Explore{" "}
          <Link
            className="text-primary underline"
            to="/articles/$slug"
            params={{ slug: "understanding-the-dark-triad" }}
          >
            the Dark Triad framework
          </Link>
          , read about{" "}
          <Link
            className="text-primary underline"
            to="/articles/$slug"
            params={{ slug: "psychopathy-vs-sociopathy-vs-antisocial-personality-disorder" }}
          >
            psychopathy, sociopathy, and ASPD
          </Link>
          , or take the{" "}
          <Link
            className="text-primary underline"
            to="/tests/$slug"
            params={{ slug: "big-five" }}
            search={{ r: undefined, person: undefined }}
          >
            Big Five personality test
          </Link>{" "}
          for a broader trait perspective.
        </p>
      </div>
      <div className="space-y-5">
        <h2 className="font-display text-3xl text-foreground">Frequently Asked Questions</h2>
        {sd3Faqs.map(({ question, answer }) => (
          <div key={question}>
            <h3 className="font-display text-xl text-foreground">{question}</h3>
            <p className="mt-2">{answer}</p>
          </div>
        ))}
      </div>
      <div className="space-y-3">
        <h2 className="font-display text-3xl text-foreground">Academic References</h2>
        <p>
          Paulhus, D. L., &amp; Williams, K. M. (2002). The Dark Triad of personality: Narcissism,
          Machiavellianism, and psychopathy. <em>Journal of Research in Personality, 36</em>(6),
          556–563.{" "}
          <a
            className="break-all text-primary underline"
            href="https://doi.org/10.1016/S0092-6566(02)00505-6"
          >
            https://doi.org/10.1016/S0092-6566(02)00505-6
          </a>
        </p>
        <p>
          Jones, D. N., &amp; Paulhus, D. L. (2014). Introducing the Short Dark Triad (SD3): A brief
          measure of dark personality traits. <em>Assessment, 21</em>(1), 28–41.
          <a
            className="break-all text-primary underline"
            href="https://doi.org/10.1177/1073191113514105"
          >
            https://doi.org/10.1177/1073191113514105
          </a>
        </p>
      </div>
    </section>
  );
}

const inkblotFaqs = [
  {
    question: "What is the Bilateral Perceptual & Associative Style Inventory?",
    answer:
      "It is a free educational self-reflection inventory using ten original symmetrical inkblot illustrations. Participants identify where their attention goes and which visual qualities influence their associations.",
  },
  {
    question: "Is this a clinical inkblot test?",
    answer:
      "No. This is an independently developed exploratory inventory, not a standardized clinical instrument. It does not use clinical scoring protocols and has not been psychometrically validated.",
  },
  {
    question: "What do the four perceptual dimensions mean?",
    answer:
      "Holistic Synthesis describes whole-image versus detail preferences. Structural Control compares recognizable form with atmosphere. Imaginative Ideation reflects imagined movement, while Perspective Flexibility summarizes selections involving negative space and texture.",
  },
  {
    question: "Can my perceptual archetype change?",
    answer:
      "Yes. Your selections may vary with attention, familiarity, context and current experience. Archetypes summarize the responses from a particular session rather than defining a permanent personality type.",
  },
  {
    question: "Can inkblot responses diagnose mental health conditions?",
    answer:
      "No. This inventory cannot diagnose mental health conditions, establish emotional functioning, or replace a professional psychological evaluation. Its interpretations are intended solely as prompts for personal reflection.",
  },
];

const inkblotFaqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: inkblotFaqs.map(({ question, answer }) => ({
    "@type": "Question",
    name: question,
    acceptedAnswer: {
      "@type": "Answer",
      text: answer,
    },
  })),
};

function InkblotEducation() {
  return (
    <section className="mt-12 space-y-6 text-sm leading-relaxed text-muted-foreground">
      <h2 className="font-display text-2xl text-foreground">
        Understanding Perceptual and Associative Style
      </h2>

      <p>
        Ambiguous images offer multiple possible interpretations. Some viewers notice the complete
        composition first, while others focus on individual contours, imagined movement, color, or
        the spaces between visible forms. This inventory invites you to explore those preferences
        without assuming that any particular response is better or healthier than another.
      </p>

      <h3 className="font-display text-lg text-foreground">Figure-Ground Perception</h3>
      <p>
        Figure-ground organization describes how visual attention distinguishes an object from its
        surrounding background. Negative space can sometimes become the most noticeable part of an
        image, demonstrating how the same visual information can support different interpretations.
      </p>

      <h3 className="font-display text-lg text-foreground">
        Form, Movement, Atmosphere and Texture
      </h3>
      <p>
        Recognizable shapes, imagined action, sensory atmosphere and surface qualities offer
        different ways of experiencing an ambiguous composition. Your selections describe what
        attracted your attention during this session. They do not directly measure intelligence,
        creativity, emotional sensitivity or psychological functioning.
      </p>

      <h3 className="font-display text-lg text-foreground">
        Comparing Approaches to Self-Reflection
      </h3>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-border text-foreground">
              <th className="p-3">Approach</th>
              <th className="p-3">Focus</th>
              <th className="p-3">Interpretation</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-border">
              <td className="p-3">Bilateral Perceptual Inventory</td>
              <td className="p-3">Visual associations</td>
              <td className="p-3">Exploratory session preferences</td>
            </tr>
            <tr className="border-b border-border">
              <td className="p-3">Color-based reflection</td>
              <td className="p-3">Subjective color preferences</td>
              <td className="p-3">Context-dependent reflection</td>
            </tr>
            <tr className="border-b border-border">
              <td className="p-3">Big Five</td>
              <td className="p-3">Self-reported personality traits</td>
              <td className="p-3">Trait-based personality framework</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        For a complementary self-report perspective, explore the{" "}
        <a href="/tests/big-five" className="text-primary hover:underline">
          Big Five Personality Test
        </a>{" "}
        or the{" "}
        <a href="/tests/intolerance-of-uncertainty" className="text-primary hover:underline">
          Intolerance of Uncertainty assessment
        </a>
        .
      </p>

      <h2 className="font-display text-2xl text-foreground">Frequently Asked Questions</h2>

      {inkblotFaqs.map(({ question, answer }) => (
        <div key={question} className="space-y-2">
          <h3 className="font-medium text-foreground">{question}</h3>
          <p>{answer}</p>
        </div>
      ))}

      <p className="rounded-lg border border-border p-4 text-xs">
        Educational self-reflection only. This original inventory is not a validated diagnostic
        instrument. If you are experiencing a mental health crisis in the United States, call or
        text 988 for support.
      </p>
    </section>
  );
}
