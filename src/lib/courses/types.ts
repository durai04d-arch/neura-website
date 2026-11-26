/** Course content lives in these files; the database stores only who enrolled and how far they got. */
export type QuizQuestion = { prompt: string; options: readonly string[]; answer: number };

export type Lesson = {
  title: string;
  /** YouTube video id (the part after `v=` in a watch link). */
  videoId: string;
  minutes: number;
  summary: string;
  points: readonly string[];
  quiz: readonly QuizQuestion[];
};

export type CodeLanguage = "python" | "javascript" | "html";

/** The final project a learner must pass, after every lesson, to earn the course certificate. */
export type Capstone = {
  title: string;
  brief: string;
  language: CodeLanguage;
  requirements: readonly string[];
  starterCode: string;
};

export type Course = {
  id: string;
  title: string;
  category: string;
  difficulty: "Beginner" | "Intermediate";
  duration: string;
  description: string;
  lessons: readonly Lesson[];
  capstone: Capstone;
};

export const q = (prompt: string, options: readonly string[], answer: number): QuizQuestion => ({ prompt, options, answer });
