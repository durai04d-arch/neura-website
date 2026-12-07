import { createFileRoute } from "@tanstack/react-router";

import { DashboardPage, LearnError } from "@/components/learn/dashboard-page";
import { certificatesQueryOptions, enrollmentsQueryOptions } from "@/lib/learner";
import { learningActivityQueryOptions } from "@/lib/achievements.functions";

export const Route = createFileRoute("/_authenticated/_student/dashboard")({
  loader: ({ context }) => Promise.all([context.queryClient.ensureQueryData(enrollmentsQueryOptions), context.queryClient.ensureQueryData(certificatesQueryOptions), context.queryClient.ensureQueryData(learningActivityQueryOptions)]),
  head: () => ({
    meta: [
      { title: "My Learning — NEURA Student Portal" },
      { name: "description", content: "Your registered NEURA courses and current progress." },
      { property: "og:title", content: "My Learning — NEURA Student Portal" },
      { property: "og:description", content: "Continue your NEURA courses where you left off." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: DashboardPage,
  errorComponent: LearnError,
  notFoundComponent: () => <LearnError error={new Error("Page not found.")} />,
});
