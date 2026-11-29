import type { Course, Lesson } from "./types";

export type CircuitMode = "series" | "parallel";
export function circuitReading(voltage: number, r1: number, r2: number, mode: CircuitMode, closed: boolean) {
  if (![voltage, r1, r2].every(Number.isFinite) || voltage < 0 || r1 <= 0 || r2 <= 0) throw new Error("Use a non-negative voltage and positive resistances.");
  const resistance = mode === "series" ? r1 + r2 : (r1 * r2) / (r1 + r2);
  const current = closed ? voltage / resistance : 0;
  return { resistance, current, power: voltage * current };
}

/** Practice-only checks never award course progress or certificates. */
export function checkPracticeOutput(lines: readonly string[], expected: string) {
  return lines.some((line) => line.trim() === expected);
}

export function lessonPractice(course: Course, lessonNumber: number) {
  const example = lessonNumber * 2;
  if (course.id === "iot-essentials") return {
    task: `Set the alert threshold so a sensor reading of ${example + 25} triggers the actuator.`,
    starter: `const temperature = ${example + 25};\nconst threshold = 50;\nconsole.log(temperature > threshold ? "ACTUATOR ON" : "ACTUATOR OFF");`,
    expected: "ACTUATOR ON",
    hint: `Choose a threshold below ${example + 25}. A sensor measures; an actuator responds.`,
  };
  if (course.id === "ai-fundamentals") return {
    task: "Classify the sample by matching its words against the labelled training examples.",
    starter: `const training = [{word: "offer", label: "spam"}, {word: "meeting", label: "normal"}];\nconst sample = "special offer today";\n// Replace false with a word-matching condition.\nconst match = training.find(example => false);\nconsole.log(match?.label ?? "unknown");`,
    expected: "spam", hint: "Try sample.includes(example.word) as the matching condition. This is a small rule-based classifier, not a trained language model.",
  };
  if (course.id === "python-data-science") return {
    task: "Calculate the mean of all readings, rather than taking only the first value.",
    starter: `const readings = [${example}, ${example + 2}, ${example + 4}];\nconst mean = readings[0];\nconsole.log(mean);`, expected: String(example + 2),
    hint: "Sum every reading with reduce, then divide by readings.length. The same calculation works in Python with sum(values) / len(values).",
  };
  if (course.id === "cloud-aws") return {
    task: "Calculate the total compute cost for three instances over 10 hours at 0.2 per instance-hour.",
    starter: "const instances = 3;\nconst hours = 10;\nconst hourlyRate = 0.2;\nconst total = hourlyRate;\nconsole.log(total.toFixed(2));",
    expected: "6.00", hint: "Multiply instances × hours × hourlyRate. The result is a practice estimate, not a live provider price.",
  };
  return {
    task: "Filter the completed tasks and print how many remain to do.",
    starter: 'const tasks = [{done: true}, {done: false}, {done: false}];\nconst remaining = tasks.length;\nconsole.log(remaining);',
    expected: "2", hint: "Use tasks.filter(task => !task.done).length to count unfinished tasks.",
  };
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