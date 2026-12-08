DROP POLICY IF EXISTS "Anyone reads explicitly shared certificates" ON public.certificate_shares;
REVOKE SELECT ON public.certificate_shares FROM anon, authenticated;
CREATE OR REPLACE FUNCTION public.get_shared_certificate(p_certificate_id uuid)
RETURNS TABLE(certificate_id uuid, learner_name text, course_id text, issued_at timestamptz)
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT s.certificate_id, s.learner_name, s.course_id, s.issued_at FROM public.certificate_shares s WHERE s.certificate_id = p_certificate_id
$$;
REVOKE EXECUTE ON FUNCTION public.get_shared_certificate(uuid) FROM public;
GRANT EXECUTE ON FUNCTION public.get_shared_certificate(uuid) TO anon, authenticated, service_role;