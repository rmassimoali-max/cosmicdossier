import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/articles/clinical-personality-disorders")({
  beforeLoad: () => {
    throw redirect({ to: "/personality-disorders", statusCode: 301 });
  },
});
