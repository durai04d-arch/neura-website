import { Link, createFileRoute, notFound } from "@tanstack/react-router";

import { CourseDetailPage } from "@/components/learn/course-pages";
import { getCourse } from "@/lib/courses";

export const Route = createFileRoute("/courses/$courseId")({
  loader: ({ params }) => {
    if (!getCourse(params.courseId)) throw notFound();
  },
  head: ({ params }) => {
    const course = getCourse(params.courseId);
    const title = course ? `${course.title} — NEURA Course` : "Course unavailable — NEURA";
    const description = course?.description ?? "This course is not available.";
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
        ...(course ? [] : [{ name: "robots", content: "noindex" }]),
      ],
    };
  },
  component: CourseRoute,
  notFoundComponent: CourseMissing,
  errorComponent: CourseMissing,
});

function CourseRoute() {
  const { courseId } = Route.useParams();
  const course = getCourse(courseId);
  return course ? <CourseDetailPage course={course} /> : <CourseMissing />;
}

function CourseMissing() {
  return (
    <div className="learn-empty" role="alert">
      <h1 className="site-display">We couldn't find that course.</h1>
      <Link to="/courses">Back to all courses</Link>
    </div>
  );
}
