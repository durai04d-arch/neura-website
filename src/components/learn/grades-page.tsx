import { useSuspenseQuery } from "@tanstack/react-query";
import { Link } from "@tanstack/react-router";
import { ArrowRight, GraduationCap } from "lucide-react";

import { LearnFrame, ProgressBar } from "@/components/learn/learn-frame";
import { Button } from "@/components/ui/button";
import { getCourse } from "@/lib/courses";
import { studentGrades } from "@/lib/courses/grades";
import { certificatesQueryOptions, enrollmentsQueryOptions } from "@/lib/learner";

export function GradesPage() {
  const { data: enrollments } = useSuspenseQuery(enrollmentsQueryOptions);
  const { data: certificates } = useSuspenseQuery(certificatesQueryOptions);
  const mine = enrollments.flatMap((enrollment) => {
    const course = getCourse(enrollment.course_id);
    return course ? [{ course, enrollment }] : [];
  });

  return (
    <LearnFrame portal>
      <section className="learn-band">
        <div className="site-container">
          <p className="site-kicker"><span /> STUDENT RESULTS</p>
          <h1 className="site-display">My grades</h1>
        </div>
      </section>
      <section className="learn-section">
        <div className="site-container space-y-10">
          {mine.length === 0 && (
            <div className="learn-empty">
              <GraduationCap className="mx-auto mb-4" aria-hidden="true" />
              <h2 className="site-display">No results yet</h2>
              <Button asChild><Link to="/courses">Find a course <ArrowRight aria-hidden="true" /></Link></Button>
            </div>
          )}
          {mine.map(({ course, enrollment }) => {
            const certified = certificates.some((certificate) => certificate.course_id === course.id);
            const grades = studentGrades(enrollment, course.lessons.length, certified);
            return (
              <section key={course.id} aria-label={`${course.title} grades`}>
                <p className="learn-card__category">{course.category}</p>
                <h2 className="site-display learn-heading">{course.title}</h2>
                <ProgressBar percent={enrollment.progress_percent} label={`${course.title} progress`} />
                <ul className="mt-6 divide-y divide-site-line border-y border-site-line">
                  {course.lessons.map((lesson, index) => (
                    <li key={lesson.title} className="flex flex-wrap items-center justify-between gap-3 py-4">
                      <div className="min-w-0 flex-1">
                        <span className="text-sm text-site-muted">Lesson {index + 1}</span>
                        <p className="break-words">{lesson.title}</p>
                      </div>
                      <span className={grades.lessons[index] === "Passed" ? "font-semibold text-site-ink" : "text-sm text-site-muted"}>
                        {grades.lessons[index]}
                      </span>
                    </li>
                  ))}
                  <li className="flex flex-wrap items-center justify-between gap-3 py-4">
                    <div className="min-w-0 flex-1"><span className="text-sm text-site-muted">Final project</span><p className="break-words">{course.capstone.title}</p></div>
                    <span className="font-semibold">{grades.project}</span>
                  </li>
                </ul>
                <div className="mt-5 flex flex-wrap gap-3">
                  <Button asChild variant="outline"><Link to="/courses/$courseId" params={{ courseId: course.id }}>View lessons <ArrowRight aria-hidden="true" /></Link></Button>
                  {certified && <Button asChild><Link to="/certificate/$courseId" params={{ courseId: course.id }}>View certificate <GraduationCap aria-hidden="true" /></Link></Button>}
                </div>
              </section>
            );
          })}
        </div>
      </section>
    </LearnFrame>
  );
}