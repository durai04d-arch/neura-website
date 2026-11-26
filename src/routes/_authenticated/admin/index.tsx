import { createFileRoute } from "@tanstack/react-router";

import { AdminDashboardPage } from "@/components/admin/admin-dashboard";
import { LearnError } from "@/components/learn/dashboard-page";

export const Route = createFileRoute("/_authenticated/admin/")({
  head: () => ({
    meta: [
      { title: "Learning Overview — NEURA Admin" },
      { name: "description", content: "Admin view of NEURA learners, course progress and certificates." },
      { property: "og:title", content: "Learning Overview — NEURA Admin" },
      { property: "og:description", content: "See who is learning, how far they have got and who may manage the portal." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: AdminDashboardPage,
  errorComponent: LearnError,
  notFoundComponent: () => <LearnError error={new Error("Page not found.")} />,
});
