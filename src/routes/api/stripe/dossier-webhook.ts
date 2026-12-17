import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/api/stripe/dossier-webhook")({
  server: {
    handlers: {
      GET: () => new Response(null, { status: 405, headers: { Allow: "POST" } }),
      POST: async ({ request }) => {
        const { handleDossierWebhook } = await import("@/lib/dossier-access/webhook.server");
        return handleDossierWebhook(request);
      },
    },
  },
});
