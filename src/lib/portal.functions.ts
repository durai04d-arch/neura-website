import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { getCourse } from "@/lib/courses";
import { completedLessonCount, isCapstonePassed, isCapstoneUnlocked, isLessonUnlocked, isQuizPassed } from "@/lib/courses/progress";

const dynamicQuizCourseId = "ai-fundamentals";
const dynamicQuizLesson = 1;

export const issueLessonQuizAttempt = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: unknown) => z.object({
    courseId: z.literal(dynamicQuizCourseId),
    lesson: z.literal(dynamicQuizLesson),
    previousQuestionIds: z.array(z.string().max(80)).max(5).optional(),
  }).parse(input))
  .handler(async ({ data, context }) => {
    const { data: admin, error: roleError } = await context.supabase.rpc("has_role", { _user_id: context.userId, _role: "admin" });
    if (roleError || admin) throw new Error("Student access required.");
    const course = getCourse(data.courseId);
    if (!course) throw new Error("That course couldn't be found.");
    const { data: enrollment, error: enrollmentError } = await context.supabase
      .from("course_enrollments")
      .select("current_lesson, progress_percent")
      .eq("user_id", context.userId)
      .eq("course_id", course.id)
      .maybeSingle();
    if (enrollmentError || !enrollment) throw new Error("Enrol in this course before starting its quiz.");
    if (!isLessonUnlocked(data.lesson, completedLessonCount(enrollment, course.lessons.length))) throw new Error("That lesson is locked.");

    const { issueLessonOneAttempt } = await import("@/lib/courses/ai-fundamentals-lesson-one-quiz.server");
    const secret = process.env["QUIZ_ATTEMPT_SECRET"] ?? "";
    return issueLessonOneAttempt(secret, context.userId, data.previousQuestionIds ?? []);
  });

export const submitDynamicLessonQuiz = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: unknown) => z.object({
    courseId: z.literal(dynamicQuizCourseId),
    lesson: z.literal(dynamicQuizLesson),
    token: z.string().min(1).max(24_000),
    answers: z.array(z.object({
      questionId: z.string().min(1).max(80),
      selectedOptionId: z.string().min(1).max(80),
    }).strict()).length(5),
  }).strict().parse(input))
  .handler(async ({ data, context }) => {
    const { data: admin, error: roleError } = await context.supabase.rpc("has_role", { _user_id: context.userId, _role: "admin" });
    if (roleError || admin) throw new Error("Student access required.");

    const { gradeLessonOneAttempt, verifyLessonOneAttempt } = await import("@/lib/courses/ai-fundamentals-lesson-one-quiz.server");
    const secret = process.env["QUIZ_ATTEMPT_SECRET"] ?? "";
    const attempt = await verifyLessonOneAttempt(secret, data.token, context.userId);
    const assessment = gradeLessonOneAttempt(attempt, data.answers);
    const course = getCourse(data.courseId);
    if (!course) throw new Error("That course couldn't be found.");

    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.rpc("record_quiz_result", {
      p_user_id: context.userId,
      p_course_id: course.id,
      p_lesson: data.lesson,
      p_total: course.lessons.length,
      p_passed: assessment.passed,
    });
    if (error) throw new Error("We couldn't save your quiz result. You can submit this attempt again.");
    return assessment;
  });

/** Validate answers against course content before recording the attempt and progress atomically. */
export const submitLessonQuiz = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: unknown) => z.object({ courseId: z.string().max(80), lesson: z.number().int().min(1), answers: z.array(z.number().int().min(0)).max(30) }).parse(input))
  .handler(async ({ data, context }) => {
    const { data: admin, error: roleError } = await context.supabase.rpc("has_role", { _user_id: context.userId, _role: "admin" });
    if (roleError || admin) throw new Error("Student access required.");
    const course = getCourse(data.courseId);
    const lesson = course?.lessons[data.lesson - 1];
    if (data.courseId === dynamicQuizCourseId && data.lesson === dynamicQuizLesson) throw new Error("Use the issued Lesson 1 quiz attempt.");
    if (!course || !lesson || lesson.quiz.length === 0 || data.answers.length !== lesson.quiz.length) throw new Error("Please answer every quiz question.");
    const passed = isQuizPassed(lesson, data.answers);
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.rpc("record_quiz_result", { p_user_id: context.userId, p_course_id: course.id, p_lesson: data.lesson, p_total: course.lessons.length, p_passed: passed });
    if (error) throw new Error("We couldn't save your quiz attempt. Please try again.");
    return { passed };
  });

const messageInput = z.object({
  courseId: z.string().max(80),
  lesson: z.number().int().min(1),
  body: z.string().trim().min(1).max(1000),
  parentId: z.string().uuid().nullable(),
});

export type PostMessageResult = { ok: true } | { ok: false; warning: string };

/** Posts a public lesson message only after the AI safety check allows it. */
export const postLessonMessage = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: unknown) => messageInput.parse(input))
  .handler(async ({ data, context }): Promise<PostMessageResult> => {
    const { supabase, userId } = context;
    const { data: isAdmin, error: roleError } = await supabase.rpc("has_role", { _user_id: userId, _role: "admin" });
    if (roleError) throw new Error("We couldn't check your account access. Please try again.");
    if (isAdmin === true) throw new Error("Admin accounts cannot use student discussions.");
    const course = getCourse(data.courseId);
    if (!course?.lessons[data.lesson - 1]) throw new Error("That lesson couldn't be found.");

    const [{ data: enrollment }, { data: profile }, { count }] = await Promise.all([
      supabase.from("course_enrollments").select("id").eq("user_id", userId).eq("course_id", data.courseId).maybeSingle(),
      supabase.from("profiles").select("display_name").eq("id", userId).maybeSingle(),
      supabase
        .from("lesson_messages")
        .select("id", { count: "exact", head: true })
        .eq("user_id", userId)
        .gte("created_at", new Date(Date.now() - 60_000).toISOString()),
    ]);
    if (!enrollment) return { ok: false, warning: "Enrol in this course to join its discussion." };
    if ((count ?? 0) >= 5) return { ok: false, warning: "You're posting very quickly. Please wait a minute and try again." };

    const { moderateMessage } = await import("@/lib/portal-ai.server");
    let verdict: { allowed: boolean; reason: string };
    try {
      verdict = await moderateMessage(data.body);
    } catch (error) {
      console.error("[discussion] moderation failed", error);
      throw new Error("We couldn't check your message just now. Please try again.");
    }
    if (!verdict.allowed) return { ok: false, warning: verdict.reason || "This message breaks the discussion rules." };

    // Learners cannot insert directly, so every stored message has passed the check above.
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    if (data.parentId) {
      const { data: parent } = await supabaseAdmin.from("lesson_messages").select("course_id, lesson, parent_id").eq("id", data.parentId).maybeSingle();
      if (!parent || parent.course_id !== data.courseId || parent.lesson !== data.lesson || parent.parent_id) throw new Error("That message is no longer available.");
    }
    const { error } = await supabaseAdmin.from("lesson_messages").insert({
      course_id: data.courseId,
      lesson: data.lesson,
      user_id: userId,
      author_name: profile?.display_name?.trim() || "Learner",
      body: data.body,
      parent_id: data.parentId,
    });
    if (error) {
      console.error("[discussion] insert failed", error);
      throw new Error("We couldn't post your message. Please try again.");
    }
    return { ok: true };
  });

const projectInput = z.object({ courseId: z.string().max(80), code: z.string().min(1).max(20_000) });

export type ProjectReview = { passed: boolean; summary: string; requirements: { met: boolean; note: string }[] };

/** AI-reviews a final project and issues the certificate when every lesson is done and every requirement is met. */
export const submitProject = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: unknown) => projectInput.parse(input))
  .handler(async ({ data, context }): Promise<ProjectReview> => {
    const { supabase, userId } = context;
    const { data: isAdmin, error: roleError } = await supabase.rpc("has_role", { _user_id: userId, _role: "admin" });
    if (roleError) throw new Error("We couldn't check your account access. Please try again.");
    if (isAdmin === true) throw new Error("Admin accounts cannot submit student projects.");
    const course = getCourse(data.courseId);
    if (!course) throw new Error("That course couldn't be found.");
    const { data: enrollment } = await supabase
      .from("course_enrollments")
      .select("current_lesson, progress_percent")
      .eq("user_id", userId)
      .eq("course_id", course.id)
      .maybeSingle();
    const total = course.lessons.length;
    if (!enrollment || !isCapstoneUnlocked(completedLessonCount(enrollment, total), total)) {
      throw new Error("Complete every lesson before submitting the final project.");
    }

    const { reviewCapstone } = await import("@/lib/portal-ai.server");
    let review: Awaited<ReturnType<typeof reviewCapstone>>;
    try {
      review = await reviewCapstone(course, data.code);
    } catch (error) {
      console.error("[project] review failed", error);
      throw new Error("We couldn't review your project just now. Please try again.");
    }
    const count = course.capstone.requirements.length;
    const requirements = course.capstone.requirements.map((_, index) => review.requirements[index] ?? { met: false, note: "Not reviewed." });
    const passed = isCapstonePassed(review.requirements.map((item) => item.met), count);

    if (passed) {
      const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
      const { error } = await supabaseAdmin.from("certificates").insert({ user_id: userId, course_id: course.id });
      // 23505 = certificate already issued; keep the original.
      if (error && error.code !== "23505") {
        console.error("[project] certificate failed", error);
        throw new Error("Your project passed, but we couldn't issue the certificate. Please submit again.");
      }
    }
    return { passed, summary: review.summary, requirements };
  });
