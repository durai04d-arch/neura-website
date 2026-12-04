import { createFileRoute, notFound } from "@tanstack/react-router";

import { LearnError } from "@/components/learn/dashboard-page";
import { CertificatePage } from "@/components/learn/project-pages";
import { getCourse } from "@/lib/courses";
import { certificatesQueryOptions, enrollmentsQueryOptions } from "@/lib/learner";

export const Route = createFileRoute("/_authenticated/_student/certificate/$courseId")({
  loader: ({ context, params }) => {
    if (!getCourse(params.courseId)) throw notFound();
    return Promise.all([context.queryClient.ensureQueryData(enrollmentsQueryOptions), context.queryClient.ensureQueryData(certificatesQueryOptions)]);
  },
  head: () => ({
    meta: [
      { title: "Certificate — NEURA Student Portal" },
      { name: "description", content: "Your NEURA course completion certificate." },
      { property: "og:title", content: "Certificate — NEURA Student Portal" },
      { property: "og:description", content: "Your NEURA course completion certificate." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: CourseRoute,
  errorComponent: LearnError,
  notFoundComponent: () => <LearnError error={new Error("We couldn't find that course.")} />,
});

function CourseRoute() {
  const course = getCourse(Route.useParams().courseId);
  if (!course) return <LearnError error={new Error("We couldn't find that course.")} />;
  return <CertificatePage course={course} />;
}
