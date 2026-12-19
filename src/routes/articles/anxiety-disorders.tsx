import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/articles/anxiety-disorders")({
  beforeLoad: () => {
    throw redirect({ to: "/anxiety-disorders", statusCode: 301 });
  },
});
