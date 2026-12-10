import { describe, expect, it } from "vitest";

import { courses } from "@/lib/courses";
import { lessonOneQuestionBank } from "@/lib/courses/ai-fundamentals-lesson-one-quiz.server";
import { canEarnCertificate, isCapstonePassed, isCapstoneUnlocked, completedLessonCount, isLessonUnlocked, isQuizPassed, progressAfterLesson } from "@/lib/courses/progress";

describe("course content", () => {
  it("has 5 courses with 42 lessons, each with a video and a valid quiz", () => {
    expect(courses).toHaveLength(5);
    expect(courses.flatMap((course) => course.lessons)).toHaveLength(42);
    expect(lessonOneQuestionBank).toHaveLength(15);
    for (const course of courses) {
      for (const [index, lesson] of course.lessons.entries()) {
        expect(lesson.videoId).toMatch(/^[\w-]{11}$/);
        if (course.id === "ai-fundamentals" && index === 0) {
          expect(lesson.quiz).toHaveLength(0);
          continue;
        }
        expect(lesson.quiz.length).toBeGreaterThan(0);
        for (const question of lesson.quiz) expect(question.options[question.answer]).toBeDefined();
      }
    }
  });
});

describe("course progress", () => {
  it("opens only the first lesson for a new learner", () => {
    const completed = completedLessonCount({ current_lesson: 1, progress_percent: 0 }, 8);
    expect(completed).toBe(0);
    expect(isLessonUnlocked(1, completed)).toBe(true);
    expect(isLessonUnlocked(2, completed)).toBe(false);
  });

  it("passes a quiz only when every answer is correct", () => {
    const lesson = courses[0]!.lessons[1]!;
    const right = lesson.quiz.map((question) => question.answer);
    expect(isQuizPassed(lesson, right)).toBe(true);
    expect(isQuizPassed(lesson, [right[0], (right[1]! + 1) % 4])).toBe(false);
    expect(isQuizPassed(lesson, [right[0]])).toBe(false);
  });

  it("does not pass an empty client quiz", () => {
    expect(isQuizPassed(courses[0]!.lessons[0]!, [])).toBe(false);
  });

  it("moves to the next lesson and saves the percentage", () => {
    expect(progressAfterLesson(2, 8, { current_lesson: 2, progress_percent: 13 })).toEqual({ current_lesson: 3, progress_percent: 25 });
  });

  it("marks the course 100% after the last lesson", () => {
    const done = progressAfterLesson(8, 8, { current_lesson: 8, progress_percent: 88 });
    expect(done).toEqual({ current_lesson: 8, progress_percent: 100 });
    expect(completedLessonCount(done, 8)).toBe(8);
  });

  it("never moves a learner backwards when an old lesson is repeated", () => {
    expect(progressAfterLesson(1, 8, { current_lesson: 5, progress_percent: 50 })).toEqual({ current_lesson: 5, progress_percent: 50 });
  });
});

describe("final project and certificate", () => {
  it("gives every course a final project with requirements", () => {
    for (const course of courses) expect(course.capstone.requirements.length).toBeGreaterThan(0);
  });

  it("opens the final project only after every lesson is complete", () => {
    expect(isCapstoneUnlocked(7, 8)).toBe(false);
    expect(isCapstoneUnlocked(8, 8)).toBe(true);
  });

  it("passes the final project only when every requirement is met", () => {
    expect(isCapstonePassed([true, true, false], 3)).toBe(false);
    expect(isCapstonePassed([true, true], 3)).toBe(false);
    expect(isCapstonePassed([true, true, true], 3)).toBe(true);
  });

  it("awards a certificate only with all lessons done and the final project passed", () => {
    expect(canEarnCertificate(8, 8, false)).toBe(false);
    expect(canEarnCertificate(7, 8, true)).toBe(false);
    expect(canEarnCertificate(8, 8, true)).toBe(true);
  });
});
