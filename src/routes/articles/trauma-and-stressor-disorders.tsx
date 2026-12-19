import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/articles/trauma-and-stressor-disorders")({
  beforeLoad: () => {
    throw redirect({ to: "/trauma", statusCode: 301 });
  },
});
