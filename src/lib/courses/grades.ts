import { completedLessonCount, type CourseProgress } from "./progress";

/** Existing records contain passing completions, not failed attempts or numeric marks. */
export function studentGrades(progress: CourseProgress, totalLessons: number, certified: boolean) {
  const completed = completedLessonCount(progress, totalLessons);
  return {
    lessons: Array.from({ length: totalLessons }, (_, index) => index < completed ? "Passed" : "Not completed"),
    project: certified ? "Passed" : completed === totalLessons ? "Awaiting pass" : "Locked",
  };
}