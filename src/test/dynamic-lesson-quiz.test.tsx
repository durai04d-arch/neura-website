import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { DynamicLessonQuiz } from "@/components/learn/dynamic-lesson-quiz";
import type { QuizAssessmentResult, QuizAttemptIssue } from "@/lib/courses/quiz-bank-types";

const attempt: QuizAttemptIssue = {
  token: "opaque-signed-attempt",
  attemptId: "attempt-1",
  courseId: "ai-fundamentals",
  lesson: 1,
  issuedAt: 1,
  expiresAt: 900_001,
  bankVersion: "ai-fundamentals-lesson-1-v1",
  questions: Array.from({ length: 5 }, (_, index) => ({
    id: `question-${index + 1}`,
    difficulty: "easy" as const,
    type: "definition" as const,
    prompt: `Prompt ${index + 1}`,
    options: [
      { id: "correct", text: `Right choice ${index + 1}` },
      { id: "other", text: `Other choice ${index + 1}` },
    ],
  })),
};

const assessment: QuizAssessmentResult = {
  passed: false,
  score: 4,
  total: 5,
  percentage: 80,
  review: attempt.questions.map((item, index) => ({
    questionId: item.id,
    prompt: item.prompt,
    selectedOptionId: index === 0 ? "other" : "correct",
    correctOptionId: "correct",
    isCorrect: index !== 0,
    explanation: `Explanation ${index + 1}`,
  })),
};

describe("dynamic Lesson 1 quiz UI", () => {
  it("does not reveal answer mapping before submission and shows review after server grading", async () => {
    const onIssue = vi.fn().mockResolvedValue(attempt);
    const onSubmit = vi.fn().mockResolvedValue(assessment);
    const onSaved = vi.fn().mockResolvedValue(undefined);
    render(
      <DynamicLessonQuiz
        done={false}
        next={<a href="/next">Next lesson</a>}
        onIssue={onIssue}
        onSubmit={onSubmit}
        onSaved={onSaved}
      />,
    );

    fireEvent.click(screen.getByRole("button", { name: "Start five-question quiz" }));
    await screen.findByRole("group", { name: /Prompt 1/ });
    expect(screen.queryByText(/Correct answer:/)).not.toBeInTheDocument();

    for (let index = 1; index <= 5; index += 1) {
      fireEvent.click(screen.getByRole("radio", { name: `Right choice ${index}` }));
    }
    fireEvent.click(screen.getByRole("button", { name: "Submit answers" }));

    await screen.findByText("4 / 5 correct · 80%");
    expect(onSubmit).toHaveBeenCalledWith(
      attempt.token,
      expect.arrayContaining([{ questionId: "question-1", selectedOptionId: "correct" }]),
    );
    expect(screen.getByText("Correct answer: Right choice 1")).toBeInTheDocument();
    expect(screen.getByText("Explanation 1")).toBeInTheDocument();
    expect(onSaved).toHaveBeenCalledOnce();
  });

  it("requires all five answers before submission", async () => {
    const onIssue = vi.fn().mockResolvedValue(attempt);
    render(
      <DynamicLessonQuiz
        done={false}
        next={null}
        onIssue={onIssue}
        onSubmit={vi.fn()}
        onSaved={vi.fn()}
      />,
    );
    fireEvent.click(screen.getByRole("button", { name: "Start five-question quiz" }));
    await screen.findByRole("group", { name: /Prompt 1/ });

    expect(screen.getByRole("button", { name: "Submit answers" })).toBeDisabled();
  });
});
