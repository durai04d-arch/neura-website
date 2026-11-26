CREATE TABLE public.lesson_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  course_id text NOT NULL,
  lesson integer NOT NULL CHECK (lesson >= 1),
  user_id uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  author_name text NOT NULL,
  body text NOT NULL CHECK (char_length(body) BETWEEN 1 AND 1000),
  parent_id uuid REFERENCES public.lesson_messages(id) ON DELETE CASCADE,
  hidden boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX lesson_messages_lesson_idx ON public.lesson_messages (course_id, lesson, created_at);
GRANT SELECT, DELETE ON public.lesson_messages TO authenticated;
GRANT ALL ON public.lesson_messages TO service_role;
ALTER TABLE public.lesson_messages ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Learners read visible messages" ON public.lesson_messages FOR SELECT TO authenticated
  USING (hidden = false OR user_id = auth.uid());
CREATE POLICY "Learners delete own messages" ON public.lesson_messages FOR DELETE TO authenticated
  USING (user_id = auth.uid());

CREATE TABLE public.message_reports (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  message_id uuid NOT NULL REFERENCES public.lesson_messages(id) ON DELETE CASCADE,
  reporter_id uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (message_id, reporter_id)
);
GRANT SELECT, INSERT ON public.message_reports TO authenticated;
GRANT ALL ON public.message_reports TO service_role;
ALTER TABLE public.message_reports ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Learners read own reports" ON public.message_reports FOR SELECT TO authenticated
  USING (reporter_id = auth.uid());
CREATE POLICY "Learners report others' messages" ON public.message_reports FOR INSERT TO authenticated
  WITH CHECK (
    reporter_id = auth.uid()
    AND EXISTS (SELECT 1 FROM public.lesson_messages m WHERE m.id = message_id AND m.user_id <> auth.uid())
  );

CREATE FUNCTION public.hide_reported_message() RETURNS trigger
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
  IF (SELECT count(*) FROM public.message_reports WHERE message_id = NEW.message_id) >= 3 THEN
    UPDATE public.lesson_messages SET hidden = true WHERE id = NEW.message_id;
  END IF;
  RETURN NEW;
END;
$$;
REVOKE EXECUTE ON FUNCTION public.hide_reported_message() FROM PUBLIC, anon, authenticated;
CREATE TRIGGER message_reports_hide AFTER INSERT ON public.message_reports
  FOR EACH ROW EXECUTE FUNCTION public.hide_reported_message();

CREATE TABLE public.certificates (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  course_id text NOT NULL,
  issued_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (user_id, course_id)
);
GRANT SELECT ON public.certificates TO authenticated;
GRANT ALL ON public.certificates TO service_role;
ALTER TABLE public.certificates ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Learners read own certificates" ON public.certificates FOR SELECT TO authenticated
  USING (user_id = auth.uid());