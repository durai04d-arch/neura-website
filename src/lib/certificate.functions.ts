import { createClient } from "@supabase/supabase-js";
import { queryOptions } from "@tanstack/react-query";
import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import type { Database } from "@/integrations/supabase/types";
import { getCourse } from "@/lib/courses";

export const setCertificateSharing = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: unknown) => z.object({ id: z.string().uuid(), enabled: z.boolean() }).parse(input))
  .handler(async ({ data, context }) => {
    const { error } = await context.supabase.rpc("set_certificate_sharing", { p_certificate_id: data.id, p_enabled: data.enabled });
    if (error) throw new Error("We couldn't change certificate sharing. Please try again.");
    return data.enabled;
  });

export const getSharedCertificate = createServerFn({ method: "GET" })
  .inputValidator((input: unknown) => z.string().uuid().parse(input))
  .handler(async ({ data }) => {
    const url = process.env["SUPABASE_URL"];
    const key = process.env["SUPABASE_PUBLISHABLE_KEY"];
    if (!url || !key) throw new Error("Certificate verification is temporarily unavailable.");
    const client = createClient<Database>(url, key, {
      auth: { persistSession: false, autoRefreshToken: false },
      global: { fetch: (input, init) => {
        const headers = new Headers(init?.headers);
        if (key.startsWith("sb_") && headers.get("Authorization") === `Bearer ${key}`) headers.delete("Authorization");
        headers.set("apikey", key);
        return fetch(input, { ...init, headers });
      } },
    });
    const { data: certificate, error } = await client.from("certificate_shares").select("certificate_id,learner_name,course_id,issued_at").eq("certificate_id", data).maybeSingle();
    if (error) throw new Error("Certificate verification is temporarily unavailable.");
    if (!certificate) return null;
    const course = getCourse(certificate.course_id);
    if (!course) return null;
    return { ...certificate, courseTitle: course.title, skills: course.lessons.map((lesson) => lesson.title) };
  });

export const sharedCertificateQueryOptions = (id: string) => queryOptions({ queryKey: ["shared-certificate", id], queryFn: () => getSharedCertificate({ data: id }), staleTime: 0 });