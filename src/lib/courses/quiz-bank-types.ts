export type QuestionDifficulty = "easy" | "medium" | "challenging";
export type QuestionType = "definition" | "true_false" | "scenario" | "output_prediction" | "concept_identification";

export type QuestionOption = {
  id: string;
  text: string;
};

export type BankQuestion = {
  id: string;
  difficulty: QuestionDifficulty;
  type: QuestionType;
  prompt: string;
  options: readonly QuestionOption[];
  correctOptionId: string;
  explanation: string;
};

/** Client view of a question (correct answers and explanations stripped). */
export type ClientQuestion = {
  id: string;
  difficulty: QuestionDifficulty;
  type: QuestionType;
  prompt: string;
  options: readonly QuestionOption[];
};

export type QuizAttemptIssue = {
  token: string;
  attemptId: string;
  courseId: string;
  lesson: number;
  issuedAt: number;
  expiresAt: number;
  bankVersion: string;
  questions: readonly ClientQuestion[];
};

export type QuizAnswerSubmission = {
  questionId: string;
  selectedOptionId: string;
};

export type QuizReviewItem = {
  questionId: string;
  prompt: string;
  selectedOptionId: string;
  correctOptionId: string;
  isCorrect: boolean;
  explanation: string;
};

export type QuizAssessmentResult = {
  passed: boolean;
  score: number;
  total: number;
  percentage: number;
  review: readonly QuizReviewItem[];
};
