import type { Lesson } from "./types";

/** What the database keeps for one registered course. */
export type CourseProgress = { current_lesson: number; progress_percent: number };

/** Lessons are finished in order; `current_lesson` is the next lesson number to study (1-based). */
export function completedLessonCount(progress: CourseProgress | undefined, totalLessons: number): number {
  if (!progress) return 0;
  if (progress.progress_percent >= 100) return totalLessons;
  return Math.min(Math.max(progress.current_lesson - 1, 0), totalLessons);
}

/** A lesson opens once every lesson before it is complete. */
export function isLessonUnlocked(lessonNumber: number, completed: number): boolean {
  return lessonNumber >= 1 && lessonNumber <= completed + 1;
}

/** A lesson is passed only when every quiz question is answered correctly. */
export function isQuizPassed(lesson: Lesson, answers: readonly (number | undefined)[]): boolean {
  return lesson.quiz.length > 0 && lesson.quiz.every((question, index) => answers[index] === question.answer);
}

/** Progress to store after passing `lessonNumber`; never moves a learner backwards. */
export function progressAfterLesson(lessonNumber: number, totalLessons: number, current: CourseProgress): CourseProgress {
  const completed = Math.max(lessonNumber, completedLessonCount(current, totalLessons));
  return {
    current_lesson: Math.min(completed + 1, totalLessons),
    progress_percent: Math.round((completed / totalLessons) * 100),
  };
}

/** The final project opens only after every lesson is complete. */
export function isCapstoneUnlocked(completed: number, totalLessons: number): boolean {
  return totalLessons > 0 && completed >= totalLessons;
}

/** A certificate needs both: every lesson complete and the final project passed. */
export function canEarnCertificate(completed: number, totalLessons: number, capstonePassed: boolean): boolean {
  return isCapstoneUnlocked(completed, totalLessons) && capstonePassed;
}

/** The final project passes only when every requirement is met. */
export function isCapstonePassed(requirementsMet: readonly boolean[], requirementCount: number): boolean {
  return requirementCount > 0 && requirementsMet.length === requirementCount && requirementsMet.every(Boolean);
}
