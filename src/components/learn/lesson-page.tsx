import { useMutation, useQueryClient, useSuspenseQuery } from "@tanstack/react-query";
import { Link, Navigate } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { ArrowLeft, ArrowRight, CheckCircle2, Lock, PlayCircle } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import { LearnFrame, ProgressBar } from "@/components/learn/learn-frame";
import { AiFundamentalsLessonOne } from "@/components/learn/ai-fundamentals-lesson-one";
import { DynamicLessonQuiz } from "@/components/learn/dynamic-lesson-quiz";
import { LessonChat } from "@/components/learn/lesson-chat";
import { LessonLab } from "@/components/learn/lesson-lab";
import { Button } from "@/components/ui/button";
import type { Course, Lesson } from "@/lib/courses";
import { completedLessonCount, isLessonUnlocked, isQuizPassed } from "@/lib/courses/progress";
import { enrollmentsQueryOptions } from "@/lib/learner";
import { issueLessonQuizAttempt, submitDynamicLessonQuiz, submitLessonQuiz } from "@/lib/portal.functions";
import { learningActivityQueryOptions } from "@/lib/achievements.functions";

export function LessonPage({ course, lessonNumber }: { course: Course; lessonNumber: number }) {
  const queryClient = useQueryClient();
  const { data: enrollments } = useSuspenseQuery(enrollmentsQueryOptions);
  const enrollment = enrollments.find((item) => item.course_id === course.id);
  const total = course.lessons.length;
  const completed = completedLessonCount(enrollment, total);
  const lesson = course.lessons[lessonNumber - 1];
  const submitQuiz = useServerFn(submitLessonQuiz);
  const issueDynamicQuiz = useServerFn(issueLessonQuizAttempt);
  const submitDynamicQuiz = useServerFn(submitDynamicLessonQuiz);

  const complete = useMutation({
    mutationFn: (answers: number[]) => submitQuiz({ data: { courseId: course.id, lesson: lessonNumber, answers } }),
    onSuccess: async () => {
      await Promise.all([queryClient.invalidateQueries({ queryKey: enrollmentsQueryOptions.queryKey }), queryClient.invalidateQueries({ queryKey: learningActivityQueryOptions.queryKey })]);
    },
    onError: (error) => toast.error(error.message),
  });

  if (!enrollment || !lesson) return <Navigate to="/courses/$courseId" params={{ courseId: course.id }} replace />;
  if (!isLessonUnlocked(lessonNumber, completed)) {
    return <Navigate to="/learn/$courseId/$lesson" params={{ courseId: course.id, lesson: String(Math.min(completed + 1, total)) }} replace />;
  }

  const done = lessonNumber <= completed;

  return (
    <LearnFrame portal>
      <div className="learn-player">
        <div className="site-container learn-player__grid">
          <div className="learn-player__main">
            <Link to="/courses/$courseId" params={{ courseId: course.id }} className="learn-back"><ArrowLeft aria-hidden="true" /> {course.title}</Link>
            <div className="learn-video">
              <iframe
                key={lesson.videoId}
                src={`https://www.youtube-nocookie.com/embed/${lesson.videoId}?rel=0`}
                title={lesson.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>
            <p className="learn-player__count">Lesson {lessonNumber} of {total} · {lesson.minutes} min</p>
            <h1 className="site-display">{lesson.title}</h1>
            <p className="learn-player__summary">{lesson.summary}</p>

            <section className="learn-notes" aria-labelledby="notes-title">
              <h2 id="notes-title">Key points</h2>
              <ul>{lesson.points.map((point) => <li key={point}>{point}</li>)}</ul>
            </section>

            {course.id === "ai-fundamentals" && lessonNumber === 1 && <AiFundamentalsLessonOne />}

            <LessonLab key={`lab-${course.id}-${lessonNumber}`} course={course} lessonNumber={lessonNumber} />

            {course.id === "ai-fundamentals" && lessonNumber === 1 ? (
              <DynamicLessonQuiz
                key={`${course.id}-${lessonNumber}`}
                done={done}
                onIssue={(previousQuestionIds) => issueDynamicQuiz({ data: { courseId: "ai-fundamentals", lesson: 1, previousQuestionIds } })}
                onSubmit={(token, answers) => submitDynamicQuiz({ data: { courseId: "ai-fundamentals", lesson: 1, token, answers } })}
                onSaved={async () => {
                  await Promise.all([
                    queryClient.invalidateQueries({ queryKey: enrollmentsQueryOptions.queryKey }),
                    queryClient.invalidateQueries({ queryKey: learningActivityQueryOptions.queryKey }),
                  ]);
                }}
                next={
                  lessonNumber < total ? (
                    <Button asChild>
                      <Link to="/learn/$courseId/$lesson" params={{ courseId: course.id, lesson: String(lessonNumber + 1) }}>Next lesson <ArrowRight aria-hidden="true" /></Link>
                    </Button>
                  ) : (
                    <Button asChild><Link to="/learn/$courseId/project" params={{ courseId: course.id }}>All lessons done — start the final project <ArrowRight aria-hidden="true" /></Link></Button>
                  )
                }
              />
            ) : (
              <LessonQuiz
                key={`${course.id}-${lessonNumber}`}
                lesson={lesson}
                done={done}
                saving={complete.isPending}
                onCheck={async (answers) => (await complete.mutateAsync(answers)).passed}
                next={
                  lessonNumber < total ? (
                    <Button asChild>
                      <Link to="/learn/$courseId/$lesson" params={{ courseId: course.id, lesson: String(lessonNumber + 1) }}>Next lesson <ArrowRight aria-hidden="true" /></Link>
                    </Button>
                  ) : (
                    <Button asChild><Link to="/learn/$courseId/project" params={{ courseId: course.id }}>All lessons done — start the final project <ArrowRight aria-hidden="true" /></Link></Button>
                  )
                }
              />
            )}

            <LessonChat key={`chat-${course.id}-${lessonNumber}`} course={course} lessonNumber={lessonNumber} />
          </div>

          <aside className="learn-sidebar" aria-label="Course lessons">
            <h2>{course.title}</h2>
            <ProgressBar percent={enrollment.progress_percent} label="Course progress" />
            <ol>
              {course.lessons.map((item, index) => {
                const number = index + 1;
                const open = isLessonUnlocked(number, completed);
                const Icon = number <= completed ? CheckCircle2 : open ? PlayCircle : Lock;
                const content = (
                  <>
                    <Icon aria-hidden="true" className={number <= completed ? "is-done" : undefined} />
                    <span>{number}. {item.title}<small>{item.minutes} min{open ? "" : " · locked"}</small></span>
                  </>
                );
                return (
                  <li key={item.title}>
                    {open ? (
                      <Link to="/learn/$courseId/$lesson" params={{ courseId: course.id, lesson: String(number) }} className={number === lessonNumber ? "is-current" : undefined} aria-current={number === lessonNumber ? "page" : undefined}>{content}</Link>
                    ) : (
                      <div className="is-locked">{content}</div>
                    )}
                  </li>
                );
              })}
            </ol>
            {completed === total ? (
              <Link to="/learn/$courseId/project" params={{ courseId: course.id }} className="learn-sidebar__project">Final project <ArrowRight aria-hidden="true" /></Link>
            ) : (
              <p className="learn-sidebar__project is-locked"><Lock aria-hidden="true" /> Final project · after all lessons</p>
            )}
          </aside>
        </div>
      </div>
    </LearnFrame>
  );
}

function LessonQuiz({ lesson, done, saving, onCheck, next }: { lesson: Lesson; done: boolean; saving: boolean; onCheck: (answers: number[]) => Promise<boolean>; next: React.ReactNode }) {
  const [answers, setAnswers] = useState<(number | undefined)[]>([]);
  const [checked, setChecked] = useState(false);
  const allAnswered = lesson.quiz.every((_, index) => answers[index] !== undefined);
  const passed = checked && isQuizPassed(lesson, answers);

  async function check() {
    try {
      await onCheck(lesson.quiz.map((_, index) => answers[index] ?? -1));
      setChecked(true);
    } catch {
      setChecked(false);
    }
  }

  return (
    <section className="learn-quiz" aria-labelledby="quiz-title">
      <h2 id="quiz-title">Quick check</h2>
      <p className="learn-quiz__lead">{done ? "You've completed this lesson. You can retake the quiz any time." : "Answer every question correctly to complete this lesson and unlock the next one."}</p>
      {lesson.quiz.map((question, index) => {
        const correct = answers[index] === question.answer;
        return (
          <fieldset key={question.prompt} className="learn-quiz__question">
            <legend>{index + 1}. {question.prompt}</legend>
            {question.options.map((option, optionIndex) => (
              <label key={option} className={answers[index] === optionIndex ? "is-selected" : undefined}>
                <input
                  type="radio"
                  name={`question-${index}`}
                  disabled={saving}
                  checked={answers[index] === optionIndex}
                  onChange={() => {
                    setChecked(false);
                    setAnswers((current) => { const copy = [...current]; copy[index] = optionIndex; return copy; });
                  }}
                />
                {option}
              </label>
            ))}
            {checked && <p className={correct ? "learn-quiz__mark is-right" : "learn-quiz__mark is-wrong"} role="status">{correct ? "Correct" : "Not quite — try again"}</p>}
          </fieldset>
        );
      })}
      <div className="learn-quiz__actions">
        {(passed || done) && !saving ? (
          <>
            {passed && <p className="learn-quiz__result" role="status"><CheckCircle2 aria-hidden="true" /> Lesson complete</p>}
            {next}
          </>
        ) : null}
        {!passed && <Button onClick={check} disabled={!allAnswered || saving} variant={done ? "outline" : "default"}>{saving ? "Saving…" : "Check answers"}</Button>}
      </div>
    </section>
  );
}
