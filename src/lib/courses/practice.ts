import type { Course, Lesson } from "./types";
import { getLessonLab } from "./lesson-labs";

export type CircuitMode = "series" | "parallel";
export function circuitReading(voltage: number, r1: number, r2: number, mode: CircuitMode, closed: boolean) {
  if (![voltage, r1, r2].every(Number.isFinite) || voltage < 0 || r1 <= 0 || r2 <= 0) throw new Error("Use a non-negative voltage and positive resistances.");
  const resistance = mode === "series" ? r1 + r2 : (r1 * r2) / (r1 + r2);
  const current = closed ? voltage / resistance : 0;
  return { resistance, current, power: voltage * current };
}

export function classifySpamByKeyword(message: string, keyword: string) {
  const normalizedKeyword = keyword.trim();
  const isSpam = normalizedKeyword.length > 0 && message.toLowerCase().includes(normalizedKeyword.toLowerCase());
  return { keyword: normalizedKeyword, isSpam, label: isSpam ? "spam" as const : "normal" as const };
}

/** Practice-only checks never award course progress or certificates. */
export function checkPracticeOutput(lines: readonly string[], expected: string) {
  return lines.some((line) => line.trim() === expected);
}

export function lessonPractice(course: Course, lessonNumber: number) {
  const lab = getLessonLab(course, lessonNumber);
  if (!lab) throw new Error("No dedicated lab for this lesson.");
  return lab;
}

const words = (text: string) => text.toLowerCase().match(/[a-z0-9]+/g)?.filter((word) => word.length > 3) ?? [];
export function localLessonAnswer(lesson: Lesson | undefined, question: string): string {
  if (!lesson) {
    if (/password|reset|sign.?in/i.test(question)) return 'Open Sign in, choose “Forgot password?”, and enter your account email. Open the recovery email and choose a new password. An expired link needs a fresh request.';
    if (/grade|certificate|project/i.test(question)) return "My grades shows passed lessons and your final-project status. Complete the lesson quizzes in order, then submit the final project. Practice checks alone do not issue certificates.";
    return "Choose Courses, open a course, and select Enrol for free. Continue from My learning. Each lesson has notes, practice and a quiz; passing its quiz saves progress and opens the next lesson.";
  }
  if (/quiz|next|unlock|progress/i.test(question)) return "Answer every quiz question correctly to save this lesson and unlock the next one. If a question is incorrect, revisit the key points and try again; practice alone does not change your grade.";
  if (/practice|experiment|code|hint/i.test(question)) return `Practice “${lesson.title}” in the lesson lab. Change one value at a time, run the code, and compare the result with the expected output.\n\n${lesson.points[0] ?? lesson.summary}`;
  const queryWords = words(question);
  const matches = lesson.points.map((point) => ({ point, score: words(point).filter((word) => queryWords.includes(word)).length })).sort((a, b) => b.score - a.score);
  const best = matches[0];
  if (best && best.score > 0) return `From this lesson:\n\n${best.point}\n\n${lesson.summary}`;
  if (/summari|summary|explain|key point/i.test(question)) return `${lesson.summary}\n\n${lesson.points.map((point) => `• ${point}`).join("\n")}`;
  return `I can look up the course notes, but cannot generate an open-ended AI answer in Course guide mode.\n\n${lesson.summary}\n\nAsk about a term in the key points, or choose AI tutor when an AI service is available.`;
}