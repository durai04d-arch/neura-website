import { createFileRoute } from "@tanstack/react-router";

import { LearnError } from "@/components/learn/dashboard-page";
import { ReportsPage } from "@/components/admin/reports-page";

export const Route = createFileRoute("/_authenticated/admin/reports")({
  head: () => ({
    meta: [
      { title: "Reported Messages — NEURA Admin" },
      { name: "description", content: "Review messages that students reported in lesson discussions." },
      { property: "og:title", content: "Reported Messages — NEURA Admin" },
      { property: "og:description", content: "Review messages that students reported in lesson discussions." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: ReportsPage,
  errorComponent: LearnError,
  notFoundComponent: () => <LearnError error={new Error("Page not found.")} />,
});
