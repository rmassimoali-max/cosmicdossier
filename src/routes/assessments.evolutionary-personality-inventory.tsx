import { createFileRoute } from "@tanstack/react-router";
import { EvolutionaryAssessment } from "@/components/cosmic/evolutionary/EvolutionaryAssessment";
import { evolutionaryAvailability } from "@/lib/assessments/evolutionary/assessment.functions";

const title = "Evolutionary Personality & Clinical Distress Inventory | Cosmic Dossier";
const description =
  "Explore 15 personality styles, four recent distress domains and three evolutionary polarities in a 120-item educational inventory. Free preview, optional $4 detailed report.";
export const Route = createFileRoute("/assessments/evolutionary-personality-inventory")({
  loader: () => evolutionaryAvailability(),
  head: ({ loaderData }) => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      ...(!loaderData?.indexable ? [{ name: "robots", content: "noindex,nofollow" }] : []),
    ],
  }),
  component: InventoryRoute,
});
function InventoryRoute() {
  const { available } = Route.useLoaderData();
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
  return <EvolutionaryAssessment />;
}
