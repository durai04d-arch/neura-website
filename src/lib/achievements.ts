export type Activity = { kind: string; subject: string; xp: number; occurred_at: string };

export const XP = { lesson: 50, studyDay: 5, lab: 25, quizAce: 25, tutorQuestion: 5, capstone: 200 } as const;

export function utcDay(date: Date): string { return date.toISOString().slice(0, 10); }

export function learningStreak(days: readonly string[], today = utcDay(new Date())) {
  const unique = [...new Set(days)].sort();
  const dayNumber = (day: string) => Math.floor(Date.parse(`${day}T00:00:00Z`) / 86_400_000);
  let longest = 0;
  let run = 0;
  let previous = -Infinity;
  for (const day of unique) {
    const n = dayNumber(day);
    run = n === previous + 1 ? run + 1 : 1;
    longest = Math.max(longest, run);
    previous = n;
  }
  const set = new Set(unique.map(dayNumber));
  let cursor = dayNumber(today);
  if (!set.has(cursor)) cursor -= 1;
  let current = 0;
  while (set.has(cursor)) { current += 1; cursor -= 1; }
  return { current, longest };
}

export function achievementBadges(activity: readonly Activity[], certificates: number) {
  const questions = activity.filter((item) => item.kind === "tutor").length;
  return [
    { id: "lab", name: "Code Runner", detail: "Run your first browser lab", earned: activity.some((item) => item.kind === "lab"), progress: activity.some((item) => item.kind === "lab") ? 1 : 0, target: 1 },
    { id: "quiz", name: "Quiz Ace", detail: "Pass a quiz on the first attempt", earned: activity.some((item) => item.kind === "quiz_ace"), progress: activity.some((item) => item.kind === "quiz_ace") ? 1 : 0, target: 1 },
    { id: "capstone", name: "Capstone Champion", detail: "Pass a final project", earned: certificates > 0, progress: Math.min(certificates, 1), target: 1 },
    { id: "tutor", name: "Curious Mind", detail: "Ask the tutor 5 questions", earned: questions >= 5, progress: Math.min(questions, 5), target: 5 },
  ];
}

export function monthlyDays(month: string) {
  const start = new Date(`${month}-01T00:00:00Z`);
  const count = new Date(Date.UTC(start.getUTCFullYear(), start.getUTCMonth() + 1, 0)).getUTCDate();
  return { offset: (start.getUTCDay() + 6) % 7, days: Array.from({ length: count }, (_, index) => `${month}-${String(index + 1).padStart(2, "0")}`) };
}