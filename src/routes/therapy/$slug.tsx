import { createFileRoute, notFound, redirect } from "@tanstack/react-router";

const destinations: Record<string, string> = {
  emdr: "/articles/emdr-therapy",
  "cognitive-processing-therapy": "/articles/cognitive-processing-therapy",
  "somatic-experiencing": "/articles/somatic-experiencing-therapy",
};

export const Route = createFileRoute("/therapy/$slug")({
  beforeLoad: ({ params }) => {
    const destination = Object.prototype.hasOwnProperty.call(destinations, params.slug)
      ? destinations[params.slug]
      : undefined;
    if (!destination) throw notFound();
    throw redirect({ href: destination, statusCode: 301 });
  },
});
