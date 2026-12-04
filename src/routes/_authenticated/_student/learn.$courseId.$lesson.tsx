import { createFileRoute, notFound } from "@tanstack/react-router";

import { LearnError } from "@/components/learn/dashboard-page";
import { LessonPage } from "@/components/learn/lesson-page";
import { getCourse } from "@/lib/courses";
import { enrollmentsQueryOptions } from "@/lib/learner";

export const Route = createFileRoute("/_authenticated/_student/learn/$courseId/$lesson")({
  loader: ({ context, params }) => {
    const course = getCourse(params.courseId);
    const lessonNumber = Number(params.lesson);
    if (!course || !Number.isInteger(lessonNumber) || !course.lessons[lessonNumber - 1]) throw notFound();
    return context.queryClient.ensureQueryData(enrollmentsQueryOptions);
  },
  head: ({ params }) => {
    const lesson = getCourse(params.courseId)?.lessons[Number(params.lesson) - 1];
    const title = lesson ? `${lesson.title} — NEURA Lesson` : "Lesson unavailable — NEURA";
    return {
      meta: [
        { title },
        { name: "description", content: lesson?.summary ?? "This lesson is not available." },
        { property: "og:title", content: title },
        { property: "og:description", content: lesson?.summary ?? "This lesson is not available." },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary" },
        { name: "robots", content: "noindex" },
      ],
    };
  },
  component: LessonRoute,
  errorComponent: LearnError,
  notFoundComponent: () => <LearnError error={new Error("We couldn't find that lesson.")} />,
});

function LessonRoute() {
  const { courseId, lesson } = Route.useParams();
  const course = getCourse(courseId);
  if (!course) return <LearnError error={new Error("We couldn't find that lesson.")} />;
  return <LessonPage course={course} lessonNumber={Number(lesson)} />;
}
