import { reliability } from "@/lib/assessments/comprehensive-psy5/reliabilityData";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { AssessmentPage } from "@/components/cosmic/psy5/AssessmentPage";
import { ResultsPage } from "@/components/cosmic/psy5/ResultsPage";
import { assessmentAvailability } from "@/lib/assessments/comprehensive-psy5/assessment.functions";
import type { scoreAssessment } from "@/lib/assessments/comprehensive-psy5/scoringEngine";

const title = "PSY-5 Personality Assessment (216 Items) | Cosmic Dossier";
const description =
  "Take the full 216-item scientific personality assessment across 33 traits and 5 core psychological domains. Includes response validity checks and detailed visual trait breakdowns.";
const url = "https://www.cosmicdossier.com/assessments/comprehensive-psy5-personality-inventory";
export const Route = createFileRoute("/assessments/comprehensive-psy5-personality-inventory")({
  loader: () => assessmentAvailability(),
  head: ({ loaderData }) => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      ...(!loaderData?.indexable ? [{ name: "robots", content: "noindex,nofollow" }] : []),
    ],
  }),
  component: InventoryRoute,
});
function InventoryRoute() {
  const { available } = Route.useLoaderData();
  const [result, setResult] = useState<ReturnType<typeof scoreAssessment> | null>(null);
  const [synthetic, setSynthetic] = useState(false);
  const structured = {
    "@context": "https://schema.org",
    "@type": ["Quiz", "WebApplication"],
    name: title,
    description,
    url,
    applicationCategory: "EducationalApplication",
    operatingSystem: "Web",
    offers: { "@type": "Offer", price: "4.00", priceCurrency: "USD" },
  };
  if (!available && !import.meta.env.DEV)
    return (
      <main className="mx-auto max-w-3xl px-6 py-24">
        <h1>Assessment unavailable</h1>
        <a href="/">Return home</a>
      </main>
    );
  return (
    <>
      <script type="application/ld+json">{JSON.stringify(structured)}</script>
      <p className="mx-auto max-w-3xl px-6 pt-6 text-sm leading-relaxed text-muted-foreground">
        Dimensional trait models describe patterns along continua. The{" "}
        <Link
          to="/personality-disorders/$slug"
          params={{ slug: "trait-specified" }}
          className="text-primary underline"
        >
          DSM-5 Alternative Model for personality disorders
        </Link>{" "}
        additionally requires clinical assessment of personality functioning and maladaptive traits.
        This educational inventory is non-diagnostic; its scores do not establish those criteria.
      </p>
      {result ? (
        <ResultsPage result={result} reliability={reliability} synthetic={synthetic} />
      ) : (
        <AssessmentPage
          onResult={(value, isSynthetic = false) => {
            setSynthetic(isSynthetic);
            setResult(value);
            window.scrollTo(0, 0);
          }}
        />
      )}
    </>
  );
}
