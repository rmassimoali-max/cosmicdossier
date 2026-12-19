import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/articles/therapy-treatment-approaches")({
  beforeLoad: () => {
    throw redirect({ to: "/therapy", statusCode: 301 });
  },
});
