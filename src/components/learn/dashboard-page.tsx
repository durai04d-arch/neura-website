import { useQuery, useSuspenseQuery } from "@tanstack/react-query";
import { Link, useRouter } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { CourseCard } from "@/components/learn/course-pages";
import { AchievementPanel } from "@/components/learn/achievement-panel";
import { LearnFrame, ProgressBar } from "@/components/learn/learn-frame";
import { Button } from "@/components/ui/button";
import { courses, getCourse, getCourseImage } from "@/lib/courses";
import { completedLessonCount } from "@/lib/courses/progress";
import { studentGrades } from "@/lib/courses/grades";
import "./lesson-lab.css";
import { certificatesQueryOptions, enrollmentsQueryOptions, sessionQueryOptions } from "@/lib/learner";

export function LearnError({ error }: { error: unknown }) {
  const router = useRouter();
  return (
    <LearnFrame portal>
      <div className="learn-empty" role="alert">
        <h1 className="site-display">{error instanceof Error ? error.message : "Something went wrong."}</h1>
        <Button onClick={() => router.invalidate()}>Try again</Button>
        <Link to="/courses">Back to all courses</Link>
      </div>
    </LearnFrame>
  );
}

export function DashboardPage() {
  const { data: learner } = useQuery(sessionQueryOptions);
  const { data: enrollments } = useSuspenseQuery(enrollmentsQueryOptions);
  const { data: certificates } = useSuspenseQuery(certificatesQueryOptions);
  const mine = enrollments.flatMap((enrollment) => {
    const course = getCourse(enrollment.course_id);
    return course ? [{ enrollment, course }] : [];
  });
  const others = courses.filter((course) => !mine.some((item) => item.course.id === course.id));

  return (
    <LearnFrame portal>
      <section className="learn-band">
        <div className="site-container learn-dashboard-head">
          <div>
            <p className="site-kicker"><span /> MY LEARNING</p>
            <h1 className="site-display">Welcome back{learner ? `, ${learner.name}` : ""}.</h1>
            <p className="learn-band__lead">{mine.length ? "Pick up where you left off." : "You haven't enrolled in a course yet — choose one below to begin."}</p>
          </div>
          <Button asChild variant="outline"><Link to="/grades">My grades <ArrowRight aria-hidden="true" /></Link></Button>
          <Button asChild><Link to="/courses">Enrol in a course <ArrowRight aria-hidden="true" /></Link></Button>
        </div>
        <dl className="site-container student-stats">
          <div><dt>Enrolled courses</dt><dd>{mine.length}</dd></div>
          <div><dt>Lessons passed</dt><dd>{mine.reduce((sum, { enrollment, course }) => sum + completedLessonCount(enrollment, course.lessons.length), 0)}</dd></div>
          <div><dt>Certificates</dt><dd>{certificates.length}</dd></div>
        </dl>
      </section>

      <AchievementPanel completedLessons={mine.reduce((sum, { enrollment, course }) => sum + completedLessonCount(enrollment, course.lessons.length), 0)} certificates={certificates.length} />

      {mine.length > 0 && (
        <section className="learn-section">
          <div className="site-container">
            <h2 className="site-display learn-heading">My courses</h2>
            <div className="learn-enrolled">
              {mine.map(({ enrollment, course }) => {
                const total = course.lessons.length;
                const completed = completedLessonCount(enrollment, total);
                const next = Math.min(completed + 1, total);
                const certified = certificates.some((item) => item.course_id === course.id);
                return (
                  <article key={course.id} className="learn-enrolled__item">
                    <img src={getCourseImage(course.id)} alt="" loading="lazy" />
                    <div>
                      <p className="learn-card__category">{course.category}</p>
                      <h3>{course.title}</h3>
                      <p className="learn-enrolled__status">
                        {certified ? "Certificate earned" : completed === total ? "All lessons done · final project to go" : `${completed} of ${total} lessons done · next: ${course.lessons[next - 1]?.title}`}
                      </p>
                      <ProgressBar percent={enrollment.progress_percent} label={`${course.title} progress`} />
                      <p className="learn-enrolled__status">Lesson grades: {completed} passed · Project: {studentGrades(enrollment, total, certified).project}</p>
                      <div className="student-course-links"><Link to="/courses/$courseId" params={{ courseId: course.id }}>View all lessons</Link><Link to="/grades">View grades</Link></div>
                    </div>
                    <Button asChild>
                      {certified ? (
                        <Link to="/certificate/$courseId" params={{ courseId: course.id }}>View certificate <ArrowRight aria-hidden="true" /></Link>
                      ) : completed === total ? (
                        <Link to="/learn/$courseId/project" params={{ courseId: course.id }}>Final project <ArrowRight aria-hidden="true" /></Link>
                      ) : (
                        <Link to="/learn/$courseId/$lesson" params={{ courseId: course.id, lesson: String(next) }}>{completed === 0 ? "Start" : "Continue"} <ArrowRight aria-hidden="true" /></Link>
                      )}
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
