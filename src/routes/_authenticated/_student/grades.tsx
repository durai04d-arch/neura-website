import { createFileRoute } from "@tanstack/react-router";
import { GradesPage } from "@/components/learn/grades-page";
import { LearnError } from "@/components/learn/dashboard-page";
import { certificatesQueryOptions, enrollmentsQueryOptions } from "@/lib/learner";

export const Route = createFileRoute("/_authenticated/_student/grades")({
  loader: ({ context }) => Promise.all([
    context.queryClient.ensureQueryData(enrollmentsQueryOptions),
    context.queryClient.ensureQueryData(certificatesQueryOptions),
  ]),
  head: () => ({ meta: [
    { title: "My Grades — NEURA Student Portal" },
    { name: "description", content: "Your NEURA lesson quiz results, course progress and final project pass status." },
    { property: "og:title", content: "My Grades — NEURA Student Portal" },
    { property: "og:description", content: "View your personal lesson and final project results." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
    { name: "robots", content: "noindex" },
  ] }),
  component: GradesPage,
  errorComponent: LearnError,
});