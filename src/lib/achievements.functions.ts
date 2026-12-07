import { queryOptions } from "@tanstack/react-query";
import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";

export const recordLearningAction = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: unknown) => z.enum(["lab", "tutor"]).parse(input))
  .handler(async ({ data, context }) => {
    const { error } = await context.supabase.rpc("record_learning_action", { p_kind: data });
    if (error) throw new Error("We couldn't save your achievement. Please try again.");
  });

export const getLearningActivity = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { supabase, userId } = context;
    const { data: admin, error: roleError } = await supabase.rpc("has_role", { _user_id: userId, _role: "admin" });
    if (roleError || admin) throw new Error("Student access required.");
    const since = new Date(Date.now() - 366 * 86_400_000).toISOString();
    const [milestones, days, count] = await Promise.all([
      supabase.from("learning_activity").select("kind,subject,xp,occurred_at").eq("user_id", userId).neq("kind", "study").order("occurred_at", { ascending: false }).limit(250),
      supabase.from("learning_activity").select("subject").eq("user_id", userId).eq("kind", "study").gte("occurred_at", since).order("occurred_at", { ascending: false }).limit(367),
      supabase.from("learning_activity").select("id", { count: "exact", head: true }).eq("user_id", userId).eq("kind", "study"),
    ]);
    if (milestones.error || days.error || count.error) throw new Error("We couldn't load your achievements.");
    return { milestones: milestones.data, days: days.data.map((day) => day.subject), studyDays: count.count ?? 0 };
  });

export const learningActivityQueryOptions = queryOptions({ queryKey: ["learning-activity"], queryFn: () => getLearningActivity() });