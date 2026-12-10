import { useState, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import type {
  QuizAnswerSubmission,
  QuizAssessmentResult,
  QuizAttemptIssue,
} from "@/lib/courses/quiz-bank-types";
import "./dynamic-lesson-quiz.css";

type DynamicLessonQuizProps = {
  done: boolean;
  next: ReactNode;
  onIssue: (previousQuestionIds: string[]) => Promise<QuizAttemptIssue>;
  onSubmit: (token: string, answers: QuizAnswerSubmission[]) => Promise<QuizAssessmentResult>;
  onSaved: () => Promise<void>;
};

export function DynamicLessonQuiz({
  done,
  next,
  onIssue,
  onSubmit,
  onSaved,
}: DynamicLessonQuizProps) {
  const [attempt, setAttempt] = useState<QuizAttemptIssue | null>(null);
  const [previousQuestionIds, setPreviousQuestionIds] = useState<string[]>([]);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [assessment, setAssessment] = useState<QuizAssessmentResult | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const allAnswered =
    attempt !== null && attempt.questions.every((item) => answers[item.id] !== undefined);

  async function startAttempt() {
    setBusy(true);
    setError("");
    setAssessment(null);
    setAnswers({});
    try {
      const issued = await onIssue(previousQuestionIds);
      setAttempt(issued);
      setPreviousQuestionIds(issued.questions.map((item) => item.id));
    } catch (issueError) {
      setError(
        issueError instanceof Error
          ? issueError.message
          : "We couldn't start the quiz. Please try again.",
      );
    } finally {
      setBusy(false);
    }
  }

  async function submitAttempt() {
    if (!attempt || !allAnswered) return;
    setBusy(true);
    setError("");
    try {
      const submittedAnswers = attempt.questions.map((item) => ({
        questionId: item.id,
        selectedOptionId: answers[item.id]!,
      }));
      const result = await onSubmit(attempt.token, submittedAnswers);
      setAssessment(result);
      await onSaved();
    } catch (submitError) {
      setError(
        submitError instanceof Error
          ? submitError.message
          : "We couldn't save your quiz result. Please try again.",
      );
    } finally {
      setBusy(false);
    }
  }

  const questionById = new Map(attempt?.questions.map((item) => [item.id, item]) ?? []);
  const missedAreas = assessment
    ? [
        ...new Set(
          assessment.review
            .filter((item) => !item.isCorrect)
            .map((item) => questionById.get(item.questionId)?.difficulty)
            .filter((value): value is NonNullable<typeof value> => value !== undefined),
        ),
      ]
    : [];

  return (
    <section className="learn-quiz dynamic-lesson-quiz" aria-labelledby="dynamic-quiz-title">
      <h2 id="dynamic-quiz-title">Lesson 1 quiz</h2>
      <p className="learn-quiz__lead">
        {done
          ? "This lesson is complete. You can take a fresh five-question set any time."
          : "Answer all five questions correctly to complete this lesson and unlock the next one."}
      </p>
      {error && (
        <p className="dynamic-lesson-quiz__error" role="alert">
          {error}
        </p>
      )}

      {!attempt ? (
        <Button type="button" onClick={startAttempt} disabled={busy}>
          {busy ? "Preparing quiz…" : "Start five-question quiz"}
        </Button>
      ) : assessment ? (
        <>
          <div className="dynamic-lesson-quiz__score" role="status" aria-live="polite">
            <strong>
              {assessment.score} / {assessment.total} correct · {assessment.percentage}%
            </strong>
            <span>
              {assessment.passed
                ? "Lesson complete"
                : "You need 5 / 5 to pass. Review the explanations and try a new set."}
            </span>
          </div>
          {missedAreas.length > 0 && (
            <p className="dynamic-lesson-quiz__areas">
              Areas to revisit: {missedAreas.join(", ")} questions.
            </p>
          )}
          <ol className="dynamic-lesson-quiz__review">
            {assessment.review.map((item) => {
              const question = questionById.get(item.questionId);
              const selectedText =
                question?.options.find((option) => option.id === item.selectedOptionId)?.text ??
                "Unknown option";
              const correctText =
                question?.options.find((option) => option.id === item.correctOptionId)?.text ??
                "Unavailable";
              return (
                <li
                  key={item.questionId}
                  className={item.isCorrect ? "is-correct" : "is-incorrect"}
                >
                  <strong>
                    {item.isCorrect ? "Correct" : "Review"}: {item.prompt}
                  </strong>
                  <p>Your answer: {selectedText}</p>
                  {!item.isCorrect && <p>Correct answer: {correctText}</p>}
                  <p>{item.explanation}</p>
                </li>
              );
            })}
          </ol>
          <div className="learn-quiz__actions">
            {(assessment.passed || done) && next}
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                setAttempt(null);
                setAssessment(null);
                setAnswers({});
                setError("");
              }}
            >
              New five-question attempt
            </Button>
          </div>
        </>
      ) : (
        <>
          <p className="dynamic-lesson-quiz__count">
            Five questions · attempt expires in 15 minutes
          </p>
          {attempt.questions.map((item, index) => (
            <fieldset key={item.id} className="learn-quiz__question" disabled={busy}>
              <legend>
                {index + 1}. {item.prompt}
              </legend>
              {item.options.map((choice) => (
                <label
                  key={choice.id}
                  className={answers[item.id] === choice.id ? "is-selected" : undefined}
                >
                  <input
                    type="radio"
                    name={`dynamic-${attempt.attemptId}-${item.id}`}
                    value={choice.id}
                    checked={answers[item.id] === choice.id}
                    onChange={() => setAnswers((current) => ({ ...current, [item.id]: choice.id }))}
                  />
                  {choice.text}
                </label>
              ))}
            </fieldset>
          ))}
          <div className="learn-quiz__actions">
            <Button type="button" onClick={submitAttempt} disabled={!allAnswered || busy}>
              {busy ? "Checking…" : "Submit answers"}
            </Button>
            <Button type="button" variant="outline" onClick={startAttempt} disabled={busy}>
              Start a new set
            </Button>
          </div>
        </>
      )}
      {!attempt && done && <div className="learn-quiz__actions">{next}</div>}
    </section>
  );
}
