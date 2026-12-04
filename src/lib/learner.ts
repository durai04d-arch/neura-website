import { queryOptions } from "@tanstack/react-query";

import { averageProgress } from "@/lib/admin-rules";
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
    const { data: auth, error: authError } = await supabase.auth.getUser();
    if (authError || !auth.user) throw new Error("Please sign in to view your courses.");
    const { data, error } = await supabase
      .from("course_enrollments")
      .select("id, course_id, current_lesson, progress_percent")
      .eq("user_id", auth.user.id)
      .order("enrolled_at")
      .limit(100);
    if (error) throw new Error("We couldn't load your courses. Please try again.");
    return data;
  },
});

export async function enrollInCourse(courseId: string): Promise<void> {
  const { data } = await supabase.auth.getUser();
  if (!data.user) throw new Error("Please sign in to enrol.");
  const { data: isAdmin, error: roleError } = await supabase.rpc("has_role", { _user_id: data.user.id, _role: "admin" });
  if (roleError) throw new Error("We couldn't check your account access. Please try again.");
  if (isAdmin === true) throw new Error("Admin accounts cannot enrol in student courses.");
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

export type LessonMessage = { id: string; user_id: string; author_name: string; body: string; parent_id: string | null; created_at: string };

/** Public discussion for one lesson, plus the ids this learner has already reported. */
export const lessonMessagesQueryOptions = (courseId: string, lesson: number) =>
  queryOptions({
    queryKey: ["lesson-messages", courseId, lesson],
    queryFn: async (): Promise<{ messages: LessonMessage[]; reported: string[] }> => {
      const { data: auth } = await supabase.auth.getSession();
      const userId = auth.session?.user.id ?? "";
      const [messages, reports] = await Promise.all([
        supabase
          .from("lesson_messages")
          .select("id, user_id, author_name, body, parent_id, created_at")
          .eq("course_id", courseId)
          .eq("lesson", lesson)
          .order("created_at")
          .limit(300),
        supabase.from("message_reports").select("message_id").eq("reporter_id", userId),
      ]);
      if (messages.error || reports.error) throw new Error("We couldn't load the discussion. Please try again.");
      return { messages: messages.data, reported: reports.data.map((row) => row.message_id) };
    },
    refetchInterval: 30_000,
  });

export async function deleteLessonMessage(id: string): Promise<void> {
  const { error } = await supabase.from("lesson_messages").delete().eq("id", id);
  if (error) throw new Error("We couldn't delete that message. Please try again.");
}

export async function reportLessonMessage(id: string): Promise<void> {
  const { data } = await supabase.auth.getUser();
  if (!data.user) throw new Error("Please sign in to report a message.");
  const { error } = await supabase.from("message_reports").insert({ message_id: id, reporter_id: data.user.id });
  // 23505 = already reported by this learner.
  if (error && error.code !== "23505") throw new Error("We couldn't send your report. Please try again.");
}

export type Certificate = { id: string; course_id: string; issued_at: string };

export const certificatesQueryOptions = queryOptions({
  queryKey: ["certificates"],
  queryFn: async (): Promise<Certificate[]> => {
    const { data: auth, error: authError } = await supabase.auth.getUser();
    if (authError || !auth.user) throw new Error("Please sign in to view your results.");
    const { data, error } = await supabase.from("certificates").select("id, course_id, issued_at")
      .eq("user_id", auth.user.id).order("issued_at", { ascending: false }).limit(100);
    if (error) throw new Error("We couldn't load your certificates. Please try again.");
    return data;
  },
});

/** True when the signed-in account is an admin; the database decides, never the browser. */
export const isAdminQueryOptions = queryOptions({
  queryKey: ["is-admin"],
  queryFn: async (): Promise<boolean> => {
    const { data: auth } = await supabase.auth.getSession();
    if (!auth.session) return false;
    const { data } = await supabase.rpc("has_role", { _user_id: auth.session.user.id, _role: "admin" });
    return data === true;
  },
});

export type ReportedMessage = LessonMessage & { course_id: string; lesson: number; reports: number };

/** Admin only: every message that has at least one report. Row rules return nothing to other accounts. */
export const reportedMessagesQueryOptions = queryOptions({
  queryKey: ["reported-messages"],
  queryFn: async (): Promise<ReportedMessage[]> => {
    const { data: reports, error } = await supabase.from("message_reports").select("message_id");
    if (error) throw new Error("We couldn't load the reports. Please try again.");
    const counts = new Map<string, number>();
    for (const report of reports) counts.set(report.message_id, (counts.get(report.message_id) ?? 0) + 1);
    if (counts.size === 0) return [];
    const { data: messages, error: messageError } = await supabase
      .from("lesson_messages")
      .select("id, user_id, author_name, body, parent_id, created_at, course_id, lesson")
      .in("id", [...counts.keys()]);
    if (messageError) throw new Error("We couldn't load the reports. Please try again.");
    return messages.map((message) => ({ ...message, reports: counts.get(message.id) ?? 0 })).sort((a, b) => b.reports - a.reports);
  },
});

/** Admin only: keep the message and clear its reports. */
export async function dismissReports(messageId: string): Promise<void> {
  const { error } = await supabase.from("message_reports").delete().eq("message_id", messageId);
  if (error) throw new Error("We couldn't clear those reports. Please try again.");
}

export type AdminLearner = {
  id: string;
  name: string;
  email: string;
  joined: string;
  courses: number;
  progress: number;
  certificates: number;
  isAdmin: boolean;
};

export type AdminCourseStat = { courseId: string; learners: number; progress: number; certificates: number };

export type AdminOverview = {
  learners: AdminLearner[];
  courses: AdminCourseStat[];
  totals: { learners: number; registrations: number; certificates: number };
};

/** Admin only: every learner, their registrations and issued certificates. Row rules return nothing to other accounts. */
export const adminOverviewQueryOptions = queryOptions({
  queryKey: ["admin-overview"],
  queryFn: async (): Promise<AdminOverview> => {
    const [profiles, enrollments, certificates, admins] = await Promise.all([
      supabase.from("profiles").select("id, display_name, email, created_at").order("created_at"),
      supabase.from("course_enrollments").select("user_id, course_id, progress_percent"),
      supabase.from("certificates").select("user_id, course_id"),
      supabase.from("user_roles").select("user_id").eq("role", "admin"),
    ]);
    if (profiles.error || enrollments.error || certificates.error || admins.error) {
      throw new Error("We couldn't load the overview. Please refresh the page.");
    }

    const adminIds = new Set(admins.data.map((row) => row.user_id));
    const learners = new Map<string, AdminLearner & { progressTotal: number }>();
    for (const profile of profiles.data) {
      learners.set(profile.id, {
        id: profile.id,
        name: profile.display_name?.trim() || "",
        email: profile.email ?? "",
        joined: profile.created_at,
        courses: 0,
        progress: 0,
        progressTotal: 0,
        certificates: 0,
        isAdmin: adminIds.has(profile.id),
      });
    }

    const progressByCourse = new Map<string, number[]>();
    for (const enrollment of enrollments.data) {
      const learner = learners.get(enrollment.user_id);
      if (learner) {
        learner.courses += 1;
        learner.progressTotal += enrollment.progress_percent;
      }
      const list = progressByCourse.get(enrollment.course_id) ?? [];
      list.push(enrollment.progress_percent);
      progressByCourse.set(enrollment.course_id, list);
    }

    for (const certificate of certificates.data) {
      const learner = learners.get(certificate.user_id);
      if (learner) learner.certificates += 1;
    }

    return {
      learners: [...learners.values()]
        .map(({ progressTotal, ...learner }) => ({
          ...learner,
          progress: learner.courses ? Math.round(progressTotal / learner.courses) : 0,
        }))
        .sort((a, b) => b.joined.localeCompare(a.joined)),
      courses: [...progressByCourse.entries()]
        .map(([courseId, progresses]) => ({
          courseId,
          learners: progresses.length,
          progress: averageProgress(progresses),
          certificates: certificates.data.filter((certificate) => certificate.course_id === courseId).length,
        }))
        .sort((a, b) => b.learners - a.learners),
      totals: {
        learners: learners.size,
        registrations: enrollments.data.length,
        certificates: certificates.data.length,
      },
    };
  },
});
