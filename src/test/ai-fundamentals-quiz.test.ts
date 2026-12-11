import { describe, expect, it } from "vitest";
import {
  gradeLessonOneAttempt,
  issueLessonOneAttempt,
  lessonOneQuestionBank,
  selectLessonOneQuestions,
  verifyLessonOneAttempt,
} from "@/lib/courses/ai-fundamentals-lesson-one-quiz.server";
import type { QuizAnswerSubmission } from "@/lib/courses/quiz-bank-types";

const testSigningKey = "unit-test-only-signing-key-not-for-production-32-bytes-minimum";

describe("Lesson 1 server-only quiz bank", () => {
  it("contains 15 questions with the requested difficulty distribution and all question types", () => {
    expect(lessonOneQuestionBank).toHaveLength(15);
    expect(lessonOneQuestionBank.filter((item) => item.difficulty === "easy")).toHaveLength(5);
    expect(lessonOneQuestionBank.filter((item) => item.difficulty === "medium")).toHaveLength(6);
    expect(lessonOneQuestionBank.filter((item) => item.difficulty === "challenging")).toHaveLength(
      4,
    );
    expect(new Set(lessonOneQuestionBank.map((item) => item.type))).toEqual(
      new Set([
        "definition",
        "true_false",
        "scenario",
        "output_prediction",
        "concept_identification",
      ]),
    );
  });

  it("selects five unique questions and avoids the immediately previous set", () => {
    let draw = 0;
    const randomIndex = (limit: number) => (draw++ * 7 + 3) % limit;
    const first = selectLessonOneQuestions([], randomIndex);
    const second = selectLessonOneQuestions(
      first.map((item) => item.id),
      randomIndex,
    );

    expect(first).toHaveLength(5);
    expect(new Set(first.map((item) => item.id)).size).toBe(5);
    expect(new Set(second.map((item) => item.id)).size).toBe(5);
    expect([...second.map((item) => item.id)].sort()).not.toEqual(
      [...first.map((item) => item.id)].sort(),
    );
  });

  it("shuffles each option set while grading by stable option IDs", () => {
    let randomDraw = 0;
    const randomIndex = (limit: number) => ((randomDraw++ * 3 + 1) % limit);
    const attempt = {
      attemptId: "attempt-for-unit-test",
      courseId: "ai-fundamentals",
      lesson: 1,
      issuedAt: 1,
      expiresAt: 2,
      bankVersion: "ai-fundamentals-lesson-1-v1",
      token: "opaque",
      questions: selectLessonOneQuestions([], randomIndex),
    };
    const answers: QuizAnswerSubmission[] = attempt.questions.map((item) => ({
      questionId: item.id,
      selectedOptionId: lessonOneQuestionBank.find((bankItem) => bankItem.id === item.id)!
        .correctOptionId,
    }));
    const result = gradeLessonOneAttempt(attempt, answers);

    expect(result).toMatchObject({ passed: true, score: 5, total: 5, percentage: 100 });
    expect(result.review.every((item) => item.isCorrect)).toBe(true);
    expect(new Set(attempt.questions.map((item) => item.options.map((choice) => choice.id).join(","))).size).toBeGreaterThan(1);
    for (const item of attempt.questions) {
      const bankQuestion = lessonOneQuestionBank.find((bankItem) => bankItem.id === item.id)!;
      expect(new Set(item.options.map((choice) => choice.id)).size).toBe(item.options.length);
      expect(item.options.map((choice) => choice.id)).not.toEqual(
        bankQuestion.options.map((choice) => choice.id),
      );
      expect(item).not.toHaveProperty("correctOptionId");
      expect(item).not.toHaveProperty("explanation");
    }

    const oneWrongAnswer = answers.map((answer, index) =>
      index === 0
        ? {
            ...answer,
            selectedOptionId: lessonOneQuestionBank
              .find((item) => item.id === answer.questionId)!
              .options.find((choice) => choice.id !== answer.selectedOptionId)!.id,
          }
        : answer,
    );
    expect(gradeLessonOneAttempt(attempt, oneWrongAnswer)).toMatchObject({
      passed: false,
      score: 4,
      percentage: 80,
    });
  });

  it("rejects malformed, duplicate, and unknown submitted answers", () => {
    const issue = selectLessonOneQuestions();
    const attempt = {
      attemptId: "x",
      courseId: "ai-fundamentals",
      lesson: 1,
      issuedAt: 1,
      expiresAt: 2,
      bankVersion: "ai-fundamentals-lesson-1-v1",
      token: "opaque",
      questions: issue,
    };
    const valid = issue.map((item) => ({
      questionId: item.id,
      selectedOptionId: item.options[0]!.id,
    }));

    expect(() => gradeLessonOneAttempt(attempt, valid.slice(1))).toThrow("one answer");
    expect(() => gradeLessonOneAttempt(attempt, [...valid.slice(1), valid[1]!])).toThrow(
      "one answer",
    );
    expect(() =>
      gradeLessonOneAttempt(
        attempt,
        valid.map((answer, index) => (index === 0 ? { ...answer, questionId: "unknown" } : answer)),
      ),
    ).toThrow("do not match");
    expect(() =>
      gradeLessonOneAttempt(
        attempt,
        valid.map((answer, index) =>
          index === 0 ? { ...answer, selectedOptionId: "unknown" } : answer,
        ),
      ),
    ).toThrow("valid option");
  });

  it("signs attempts, binds them to the learner, and rejects tampering or expiry", async () => {
    const issued = await issueLessonOneAttempt(
      testSigningKey,
      "learner-1",
      [],
      1_000,
      (limit) => limit - 1,
    );

    expect(issued.questions).toHaveLength(5);
    await expect(
      verifyLessonOneAttempt(testSigningKey, issued.token, "learner-1", 2_000),
    ).resolves.toMatchObject({ attemptId: issued.attemptId });
    await expect(
      verifyLessonOneAttempt(testSigningKey, issued.token, "learner-1", 2_000),
    ).resolves.toMatchObject({ attemptId: issued.attemptId });
    await expect(
      verifyLessonOneAttempt(testSigningKey, issued.token, "learner-2", 2_000),
    ).rejects.toThrow("invalid or has expired");
    await expect(
      verifyLessonOneAttempt(testSigningKey, `${issued.token}x`, "learner-1", 2_000),
    ).rejects.toThrow("invalid or has expired");
    await expect(
      verifyLessonOneAttempt(testSigningKey, issued.token, "learner-1", issued.expiresAt),
    ).rejects.toThrow("invalid or has expired");
    await expect(issueLessonOneAttempt("short", "learner-1")).rejects.toThrow(
      "signing is not configured",
    );
  });
});
