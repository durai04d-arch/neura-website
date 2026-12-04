import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Link, useNavigate } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2, Clock, Lock, PlayCircle } from "lucide-react";
import { toast } from "sonner";

import { LearnFrame, ProgressBar } from "@/components/learn/learn-frame";
import { Button } from "@/components/ui/button";
import { courses, getCourseImage, type Course } from "@/lib/courses";
import { completedLessonCount, isLessonUnlocked } from "@/lib/courses/progress";
import { enrollInCourse, enrollmentsQueryOptions, isAdminQueryOptions, sessionQueryOptions } from "@/lib/learner";

export function CourseCard({ course, percent }: { course: Course; percent?: number }) {
  return (
    <Link to="/courses/$courseId" params={{ courseId: course.id }} className="learn-card">
      <img src={getCourseImage(course.id)} alt="" loading="lazy" className="learn-card__image" />
      <div className="learn-card__body">
        <p className="learn-card__category">{course.category}</p>
        <h3>{course.title}</h3>
        <p className="learn-card__meta">
          <span>{course.difficulty}</span><span>{course.duration}</span><span>{course.lessons.length} lessons</span>
        </p>
        {percent !== undefined && <ProgressBar percent={percent} label={`${course.title} progress`} />}
      </div>
    </Link>
  );
}

export function CourseCataloguePage() {
  return (
    <LearnFrame>
      <section className="learn-band">
        <div className="site-container">
          <p className="site-kicker"><span /> THE LEARNING CATALOGUE</p>
          <h1 className="site-display">Choose a direction. Build a skill.</h1>
          <p className="learn-band__lead">Short video lessons, key notes and a quick quiz after each one. Enrol for free and your progress is saved.</p>
        </div>
      </section>
      <section className="learn-section">
        <div className="site-container learn-grid">
          {courses.map((course) => <CourseCard key={course.id} course={course} />)}
        </div>
      </section>
    </LearnFrame>
  );
}

export function CourseDetailPage({ course }: { course: Course }) {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { data: learner } = useQuery(sessionQueryOptions);
  const { data: isAdmin } = useQuery({ ...isAdminQueryOptions, enabled: Boolean(learner) });
  const { data: enrollments } = useQuery({ ...enrollmentsQueryOptions, enabled: Boolean(learner) && isAdmin === false });
  const enrollment = enrollments?.find((item) => item.course_id === course.id);
  const total = course.lessons.length;
  const completed = completedLessonCount(enrollment, total);
  const nextLesson = Math.min(completed + 1, total);

  const enrol = useMutation({
    mutationFn: () => enrollInCourse(course.id),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: enrollmentsQueryOptions.queryKey });
      await navigate({ to: "/learn/$courseId/$lesson", params: { courseId: course.id, lesson: "1" } });
    },
    onError: (error) => toast.error(error.message),
  });

  return (
    <LearnFrame>
      <section className="learn-band">
        <div className="site-container learn-course-hero">
          <div>
            <p className="site-kicker"><span /> {course.category.toUpperCase()}</p>
            <h1 className="site-display">{course.title}</h1>
            <p className="learn-band__lead">{course.description}</p>
            <p className="learn-card__meta learn-card__meta--light">
              <span>{course.difficulty}</span><span>{course.duration}</span><span>{total} lessons</span>
            </p>
            <div className="learn-course-hero__actions">
              {!learner ? (
                <Button asChild size="lg">
                  <Link to="/auth" search={{ redirect: `/courses/${course.id}` }}>Sign in to enrol <ArrowRight aria-hidden="true" /></Link>
                </Button>
              ) : isAdmin === undefined ? (
                <Button size="lg" disabled>Checking access…</Button>
              ) : isAdmin ? (
                <Button asChild size="lg">
                  <Link to="/admin">Open admin console <ArrowRight aria-hidden="true" /></Link>
                </Button>
              ) : enrollment ? (
                <Button asChild size="lg">
                  <Link to="/learn/$courseId/$lesson" params={{ courseId: course.id, lesson: String(nextLesson) }}>
                    {completed === total ? "Review course" : completed === 0 ? "Start lesson 1" : `Continue lesson ${nextLesson}`} <ArrowRight aria-hidden="true" />
                  </Link>
                </Button>
              ) : (
                <Button size="lg" onClick={() => enrol.mutate()} disabled={enrol.isPending}>
                  {enrol.isPending ? "Enrolling…" : "Enrol for free"} <ArrowRight aria-hidden="true" />
                </Button>
              )}
            </div>
            {isAdmin === true && <p className="learn-card__meta learn-card__meta--light">Admin accounts can review course details but cannot enrol as students.</p>}
            {enrollment && <ProgressBar percent={enrollment.progress_percent} label="Course progress" />}
          </div>
          <img src={getCourseImage(course.id)} alt={`${course.title} course artwork`} className="learn-course-hero__image" />
        </div>
      </section>
      <section className="learn-section">
        <div className="site-container learn-narrow">
          <h2 className="site-display learn-heading">What you'll study</h2>
          <ol className="learn-outline">
            {course.lessons.map((lesson, index) => {
              const number = index + 1;
              const done = number <= completed;
              const open = isAdmin === false && Boolean(enrollment) && isLessonUnlocked(number, completed);
              const row = (
                <>
                  <span className="learn-outline__number">{String(number).padStart(2, "0")}</span>
                  <span className="learn-outline__title">{lesson.title}<small>{lesson.summary}</small></span>
                  <span className="learn-outline__meta"><Clock aria-hidden="true" /> {lesson.minutes} min</span>
                  {done ? <CheckCircle2 aria-label="Completed" className="learn-outline__state is-done" /> : open ? <PlayCircle aria-label="Available" className="learn-outline__state" /> : <Lock aria-label="Locked" className="learn-outline__state" />}
                </>
              );
              return (
                <li key={lesson.title}>
                  {open ? (
                    <Link to="/learn/$courseId/$lesson" params={{ courseId: course.id, lesson: String(number) }} className="learn-outline__row">{row}</Link>
                  ) : (
                    <div className="learn-outline__row">{row}</div>
                  )}
                </li>
              );
            })}
          </ol>
        </div>
      </section>
    </LearnFrame>
  );
}
