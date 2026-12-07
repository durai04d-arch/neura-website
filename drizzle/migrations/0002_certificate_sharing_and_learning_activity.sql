CREATE TABLE public.certificate_shares (
 certificate_id uuid PRIMARY KEY REFERENCES public.certificates(id) ON DELETE CASCADE,
 learner_name text NOT NULL,
 course_id text NOT NULL,
 issued_at timestamptz NOT NULL
);
GRANT SELECT ON public.certificate_shares TO anon, authenticated;
GRANT ALL ON public.certificate_shares TO service_role;
ALTER TABLE public.certificate_shares ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone reads explicitly shared certificates" ON public.certificate_shares FOR SELECT TO anon, authenticated USING (true);

CREATE TABLE public.learning_activity (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 user_id uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
 kind text NOT NULL,
 subject text NOT NULL,
 xp smallint NOT NULL DEFAULT 0,
 occurred_at timestamptz NOT NULL DEFAULT now(),
 UNIQUE(user_id, kind, subject)
);
GRANT SELECT ON public.learning_activity TO authenticated;
GRANT ALL ON public.learning_activity TO service_role;
ALTER TABLE public.learning_activity ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Learners read their own achievements" ON public.learning_activity FOR SELECT TO authenticated USING (user_id = (select auth.uid()) AND NOT (select public.has_role((select auth.uid()), 'admin')));
CREATE INDEX learning_activity_user_date_idx ON public.learning_activity(user_id, occurred_at DESC);

CREATE FUNCTION public.set_certificate_sharing(p_certificate_id uuid, p_enabled boolean) RETURNS boolean
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE c public.certificates; n text;
BEGIN
 IF auth.uid() IS NULL OR public.has_role(auth.uid(), 'admin') THEN RAISE EXCEPTION 'Student access required'; END IF;
 SELECT * INTO c FROM public.certificates WHERE id = p_certificate_id AND user_id = auth.uid();
 IF c.id IS NULL THEN RAISE EXCEPTION 'Certificate not found'; END IF;
 IF p_enabled THEN
  SELECT COALESCE(NULLIF(trim(display_name), ''), 'Learner') INTO n FROM public.profiles WHERE id = auth.uid();
  INSERT INTO public.certificate_shares(certificate_id, learner_name, course_id, issued_at) VALUES(c.id, COALESCE(n, 'Learner'), c.course_id, c.issued_at)
  ON CONFLICT(certificate_id) DO UPDATE SET learner_name = EXCLUDED.learner_name;
 ELSE
  DELETE FROM public.certificate_shares WHERE certificate_id = c.id;
 END IF;
 RETURN p_enabled;
END $$;
REVOKE EXECUTE ON FUNCTION public.set_certificate_sharing(uuid, boolean) FROM public, anon;
GRANT EXECUTE ON FUNCTION public.set_certificate_sharing(uuid, boolean) TO authenticated;

CREATE FUNCTION public.record_learning_action(p_kind text) RETURNS void
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE u uuid := auth.uid(); n integer; d text := to_char(now() AT TIME ZONE 'UTC', 'YYYY-MM-DD');
BEGIN
 IF u IS NULL OR public.has_role(u, 'admin') THEN RAISE EXCEPTION 'Student access required'; END IF;
 IF p_kind NOT IN ('lab', 'tutor') THEN RAISE EXCEPTION 'Unknown action'; END IF;
 PERFORM pg_advisory_xact_lock(hashtextextended(u::text, 0));
 IF p_kind = 'lab' THEN
  INSERT INTO public.learning_activity(user_id,kind,subject,xp) VALUES(u,'lab','first',25) ON CONFLICT DO NOTHING;
 ELSE
  SELECT count(*) INTO n FROM public.learning_activity WHERE user_id=u AND kind='tutor';
  IF n < 5 THEN INSERT INTO public.learning_activity(user_id,kind,subject,xp) VALUES(u,'tutor',(n+1)::text,5) ON CONFLICT DO NOTHING; END IF;
 END IF;
 INSERT INTO public.learning_activity(user_id,kind,subject,xp) VALUES(u,'study',d,5) ON CONFLICT DO NOTHING;
END $$;
REVOKE EXECUTE ON FUNCTION public.record_learning_action(text) FROM public, anon;
GRANT EXECUTE ON FUNCTION public.record_learning_action(text) TO authenticated;

CREATE FUNCTION public.record_quiz_result(p_user_id uuid, p_course_id text, p_lesson integer, p_total integer, p_passed boolean) RETURNS void
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE e public.course_enrollments; first_attempt boolean; done integer; s text := p_course_id || ':' || p_lesson::text;
BEGIN
 IF public.has_role(p_user_id,'admin') THEN RAISE EXCEPTION 'Student access required'; END IF;
 PERFORM pg_advisory_xact_lock(hashtextextended(p_user_id::text, 0));
 SELECT * INTO e FROM public.course_enrollments WHERE user_id=p_user_id AND course_id=p_course_id FOR UPDATE;
 IF e.id IS NULL OR p_lesson < 1 OR p_lesson > p_total THEN RAISE EXCEPTION 'Invalid lesson'; END IF;
 done := CASE WHEN e.progress_percent>=100 THEN p_total ELSE greatest(e.current_lesson-1,0) END;
 IF p_lesson > done+1 THEN RAISE EXCEPTION 'Lesson locked'; END IF;
 first_attempt := NOT EXISTS(SELECT 1 FROM public.learning_activity WHERE user_id=p_user_id AND kind='quiz_attempt' AND subject=s);
 INSERT INTO public.learning_activity(user_id,kind,subject) VALUES(p_user_id,'quiz_attempt',s) ON CONFLICT DO NOTHING;
 IF p_passed THEN
  IF first_attempt AND p_lesson > done THEN
   INSERT INTO public.learning_activity(user_id,kind,subject,xp) VALUES(p_user_id,'quiz_ace',s,25) ON CONFLICT DO NOTHING;
  END IF;
  done := greatest(done,p_lesson);
  UPDATE public.course_enrollments SET current_lesson=least(done+1,p_total), progress_percent=round(done::numeric/p_total*100), updated_at=now() WHERE id=e.id;
  INSERT INTO public.learning_activity(user_id,kind,subject) VALUES(p_user_id,'lesson',s) ON CONFLICT DO NOTHING;
 END IF;
 INSERT INTO public.learning_activity(user_id,kind,subject,xp) VALUES(p_user_id,'study',to_char(now() AT TIME ZONE 'UTC','YYYY-MM-DD'),5) ON CONFLICT DO NOTHING;
END $$;
REVOKE EXECUTE ON FUNCTION public.record_quiz_result(uuid,text,integer,integer,boolean) FROM public, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.record_quiz_result(uuid,text,integer,integer,boolean) TO service_role;

CREATE FUNCTION public.record_certificate_achievement() RETURNS trigger
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
 INSERT INTO public.learning_activity(user_id,kind,subject,xp,occurred_at) VALUES(NEW.user_id,'capstone',NEW.course_id,200,NEW.issued_at) ON CONFLICT DO NOTHING;
 RETURN NEW;
END $$;
REVOKE EXECUTE ON FUNCTION public.record_certificate_achievement() FROM public, anon, authenticated;
CREATE TRIGGER certificate_achievement AFTER INSERT ON public.certificates FOR EACH ROW EXECUTE FUNCTION public.record_certificate_achievement();
INSERT INTO public.learning_activity(user_id,kind,subject,xp,occurred_at) SELECT user_id,'capstone',course_id,200,issued_at FROM public.certificates ON CONFLICT DO NOTHING;