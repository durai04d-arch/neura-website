import { useQuery, useQueryClient, useSuspenseQuery } from "@tanstack/react-query";
import { Link, useNavigate, useRouter } from "@tanstack/react-router";
import { ArrowRight, LogOut } from "lucide-react";

import { CourseCard } from "@/components/learn/course-pages";
import { LearnFrame, ProgressBar } from "@/components/learn/learn-frame";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { courses, getCourse, getCourseImage } from "@/lib/courses";
import { completedLessonCount } from "@/lib/courses/progress";
import { enrollmentsQueryOptions, sessionQueryOptions } from "@/lib/learner";

export function LearnError({ error }: { error: unknown }) {
  const router = useRouter();
  return (
    <LearnFrame>
      <div className="learn-empty" role="alert">
        <h1 className="site-display">{error instanceof Error ? error.message : "Something went wrong."}</h1>
        <Button onClick={() => router.invalidate()}>Try again</Button>
        <Link to="/courses">Back to all courses</Link>
      </div>
    </LearnFrame>
  );
}

export function DashboardPage() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { data: learner } = useQuery(sessionQueryOptions);
  const { data: enrollments } = useSuspenseQuery(enrollmentsQueryOptions);
  const mine = enrollments.flatMap((enrollment) => {
    const course = getCourse(enrollment.course_id);
    return course ? [{ enrollment, course }] : [];
  });
  const others = courses.filter((course) => !mine.some((item) => item.course.id === course.id));

  async function signOut() {
    await queryClient.cancelQueries();
    queryClient.clear();
    await supabase.auth.signOut();
    await navigate({ to: "/auth", replace: true });
  }

  return (
    <LearnFrame>
      <section className="learn-band">
        <div className="site-container learn-dashboard-head">
          <div>
            <p className="site-kicker"><span /> MY LEARNING</p>
            <h1 className="site-display">Welcome back{learner ? `, ${learner.name}` : ""}.</h1>
            <p className="learn-band__lead">{mine.length ? "Pick up where you left off." : "You haven't enrolled in a course yet — choose one below to begin."}</p>
          </div>
          <Button variant="outline" className="learn-signout" onClick={signOut}><LogOut aria-hidden="true" /> Sign out</Button>
        </div>
      </section>

      {mine.length > 0 && (
        <section className="learn-section">
          <div className="site-container">
            <h2 className="site-display learn-heading">My courses</h2>
            <div className="learn-enrolled">
              {mine.map(({ enrollment, course }) => {
                const total = course.lessons.length;
                const completed = completedLessonCount(enrollment, total);
                const next = Math.min(completed + 1, total);
                return (
                  <article key={course.id} className="learn-enrolled__item">
                    <img src={getCourseImage(course.id)} alt="" loading="lazy" />
                    <div>
                      <p className="learn-card__category">{course.category}</p>
                      <h3>{course.title}</h3>
                      <p className="learn-enrolled__status">
                        {completed === total ? "Course complete" : `${completed} of ${total} lessons done · next: ${course.lessons[next - 1]?.title}`}
                      </p>
                      <ProgressBar percent={enrollment.progress_percent} label={`${course.title} progress`} />
                    </div>
                    <Button asChild>
                      <Link to="/learn/$courseId/$lesson" params={{ courseId: course.id, lesson: String(next) }}>
                        {completed === total ? "Review" : completed === 0 ? "Start" : "Continue"} <ArrowRight aria-hidden="true" />
                      </Link>
                    </Button>
                  </article>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {others.length > 0 && (
        <section className="learn-section learn-section--tint">
          <div className="site-container">
            <h2 className="site-display learn-heading">{mine.length ? "More courses" : "All courses"}</h2>
            <div className="learn-grid">
              {others.map((course) => <CourseCard key={course.id} course={course} />)}
            </div>
          </div>
        </section>
      )}
    </LearnFrame>
  );
}
