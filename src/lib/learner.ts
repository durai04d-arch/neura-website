import { queryOptions } from "@tanstack/react-query";

import { supabase } from "@/integrations/supabase/client";

export type Enrollment = { id: string; course_id: string; current_lesson: number; progress_percent: number };

/** The signed-in learner, or null. Read in the browser only; the session lives in browser storage. */
export const sessionQueryOptions = queryOptions({
  queryKey: ["session"],
  queryFn: async () => {
    const { data } = await supabase.auth.getSession();
    if (!data.session) return null;
    // Some stored sessions carry only tokens; ask the backend for the account then.
    const user = data.session.user ?? (await supabase.auth.getUser()).data.user;
    if (!user) return null;
    // Accounts created without a name have no metadata at all.
    const metadata = user.user_metadata as Record<string, unknown> | null;
    const fullName = metadata?.["full_name"];
    const name = typeof fullName === "string" && fullName.trim() ? fullName : undefined;
    return { id: user.id, email: user.email ?? "", name: name ?? user.email?.split("@")[0] ?? "Learner" };
  },
  staleTime: Infinity,
});

export const enrollmentsQueryOptions = queryOptions({
  queryKey: ["enrollments"],
  queryFn: async (): Promise<Enrollment[]> => {
    const { data, error } = await supabase
      .from("course_enrollments")
      .select("id, course_id, current_lesson, progress_percent")
      .order("enrolled_at");
    if (error) throw new Error("We couldn't load your courses. Please try again.");
    return data;
  },
});

export async function enrollInCourse(courseId: string): Promise<void> {
  const { data } = await supabase.auth.getUser();
  if (!data.user) throw new Error("Please sign in to enrol.");
  const { error } = await supabase.from("course_enrollments").insert({ course_id: courseId, user_id: data.user.id });
  // 23505 = already enrolled; treat as success.
  if (error && error.code !== "23505") throw new Error("We couldn't enrol you. Please try again.");
}

export async function saveProgress(enrollmentId: string, progress: { current_lesson: number; progress_percent: number }): Promise<void> {
  const { error } = await supabase
    .from("course_enrollments")
    .update({ ...progress, updated_at: new Date().toISOString() })
    .eq("id", enrollmentId);
  if (error) throw new Error("We couldn't save your progress. Please try again.");
}
