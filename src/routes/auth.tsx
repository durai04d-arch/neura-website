import { createFileRoute } from "@tanstack/react-router";

import { AuthPage } from "@/components/learn/auth-page";

export const Route = createFileRoute("/auth")({
  validateSearch: (search: Record<string, unknown>): { redirect?: string } =>
    typeof search["redirect"] === "string" ? { redirect: search["redirect"] } : {},
  head: () => ({
    meta: [
      { title: "Sign in — NEURA Student Portal" },
      { name: "description", content: "Sign in or create a NEURA account to enrol in courses and save your learning progress." },
      { property: "og:title", content: "Sign in — NEURA Student Portal" },
      { property: "og:description", content: "Enrol in NEURA courses and pick up where you left off." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: AuthRoute,
});

function AuthRoute() {
  const { redirect } = Route.useSearch();
  return <AuthPage redirect={redirect} />;
}
