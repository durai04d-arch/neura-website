-- Lock student course progression to the trusted server-side quiz workflow.
-- This migration also revokes direct client execution of the SECURITY DEFINER quiz RPC.
-- Drop both historical Drizzle policy names and the names currently present in production.

DROP POLICY IF EXISTS "Learners can update their own course progress" ON public.course_enrollments;
DROP POLICY IF EXISTS "Learners update own progress" ON public.course_enrollments;

REVOKE UPDATE ON TABLE public.course_enrollments FROM anon, authenticated, PUBLIC;
REVOKE UPDATE (current_lesson, progress_percent) ON TABLE public.course_enrollments FROM anon, authenticated, PUBLIC;

DROP POLICY IF EXISTS "Learners can register themselves for a course" ON public.course_enrollments;
DROP POLICY IF EXISTS "Learners register themselves" ON public.course_enrollments;

CREATE POLICY "Learners can register themselves for a course"
ON public.course_enrollments
FOR INSERT
TO authenticated
WITH CHECK (
  (SELECT auth.uid()) = user_id
  AND NOT public.has_role((SELECT auth.uid()), 'admin'::app_role)
  AND current_lesson = 1
  AND progress_percent = 0
);

REVOKE EXECUTE ON FUNCTION public.record_quiz_result(uuid, text, integer, integer, boolean)
FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.record_quiz_result(uuid, text, integer, integer, boolean)
TO service_role;

NOTIFY pgrst, 'reload schema';
