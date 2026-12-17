import { createFileRoute } from "@tanstack/react-router";
import { evolutionaryFaq } from "@/lib/assessments/evolutionary/education";
import { EvolutionaryAssessment } from "@/components/cosmic/evolutionary/EvolutionaryAssessment";
import { EvolutionaryPreview } from "@/components/cosmic/evolutionary/EvolutionaryPreview";
import { evolutionaryAvailability } from "@/lib/assessments/evolutionary/assessment.functions";

const title = "Evolutionary Personality & Clinical Distress Inventory | Cosmic Dossier";
const description =
  "Explore 15 personality styles, four recent distress domains and three evolutionary polarities in a 120-item educational inventory. Free preview, optional $4 detailed report.";
const url = "https://www.cosmicdossier.com/assessments/evolutionary-personality-inventory";
const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: evolutionaryFaq.map(({ question, answer }) => ({
    "@type": "Question",
    name: question,
    acceptedAnswer: { "@type": "Answer", text: answer },
  })),
};
const structured = {
  "@context": "https://schema.org",
  "@type": ["Quiz", "WebApplication"],
  name: "Evolutionary Personality & Clinical Distress Inventory",
  description,
  url,
  applicationCategory: "EducationalApplication",
  operatingSystem: "Web",
  isAccessibleForFree: true,
  offers: [
    { "@type": "Offer", name: "Free results preview", price: "0.00", priceCurrency: "USD" },
    { "@type": "Offer", name: "Optional detailed report", price: "4.00", priceCurrency: "USD" },
  ],
};
export const Route = createFileRoute("/assessments/evolutionary-personality-inventory")({
  loader: () => evolutionaryAvailability(),
  head: ({ loaderData }) => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.cosmicdossier.com/social-card.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: "https://www.cosmicdossier.com/social-card.png" },
      ...(!loaderData?.indexable ? [{ name: "robots", content: "noindex,nofollow" }] : []),
    ],
  }),
  component: InventoryRoute,
});
function InventoryRoute() {
  const { available, indexable } = Route.useLoaderData();
  if (!available && import.meta.env.DEV)
    return (
      <main className="mx-auto max-w-4xl px-5 py-24">
        <p className="mb-4 text-sm text-muted-foreground">
          Development-only visual preview. Assessment and checkout are disabled.
        </p>
        <EvolutionaryPreview />
      </main>
    );
  if (!available)
    return (
      <main className="mx-auto max-w-3xl px-6 py-24">
        <h1 className="font-display text-3xl text-gold">Assessment unavailable</h1>
        <p className="mt-4">This inventory is not currently open for participation.</p>
        <a className="text-primary underline" href="/tests">
          Explore available assessments
        </a>
      </main>
    );
  return (
    <>
      {indexable && (
        <>
          <script type="application/ld+json">{JSON.stringify(structured)}</script>
          <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
        </>
      )}
      <EvolutionaryAssessment />
    </>
  );
}
