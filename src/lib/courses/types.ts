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

export type Course = {
  id: string;
  title: string;
  category: string;
  difficulty: "Beginner" | "Intermediate";
  duration: string;
  description: string;
  lessons: readonly Lesson[];
};

export const q = (prompt: string, options: readonly string[], answer: number): QuizQuestion => ({ prompt, options, answer });
