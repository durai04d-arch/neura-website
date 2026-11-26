import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { canRevokeAdmin } from "@/lib/admin-rules";

const roleInput = z.object({
  userId: z.string().uuid(),
  action: z.enum(["grant", "revoke"]),
});

export type AdminRoleResult = { ok: true } | { ok: false; error: string };

/**
 * Grants or revokes admin access. The caller's own admin status is checked against the
 * database here, never in the browser, and the write goes through the privileged client
 * so learners cannot edit the role table themselves.
 */
export const setAdminRole = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((value: unknown) => roleInput.parse(value))
  .handler(async ({ data, context }): Promise<AdminRoleResult> => {
    const { supabase, userId } = context;
    const { data: callerIsAdmin } = await supabase.rpc("has_role", { _user_id: userId, _role: "admin" });
    if (callerIsAdmin !== true) return { ok: false, error: "Only an admin can change admin access." };

    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data: admins, error: adminsError } = await supabaseAdmin.from("user_roles").select("user_id").eq("role", "admin");
    if (adminsError) {
      console.error("[admin] could not read admins", adminsError);
      return { ok: false, error: "We couldn't check the admin list. Please try again." };
    }
    const adminIds = (admins ?? []).map((row) => row.user_id);

    if (data.action === "grant") {
      const { error } = await supabaseAdmin.from("user_roles").insert({ user_id: data.userId, role: "admin" });
      // 23505 = already an admin; that is the state we wanted anyway.
      if (error && error.code !== "23505") {
        console.error("[admin] grant failed", error);
        return { ok: false, error: "We couldn't give that account admin access. Please try again." };
      }
      return { ok: true };
    }

    if (!canRevokeAdmin(adminIds, data.userId)) {
      return { ok: false, error: "You can't remove the last remaining admin." };
    }
    const { error } = await supabaseAdmin.from("user_roles").delete().eq("user_id", data.userId).eq("role", "admin");
    if (error) {
      console.error("[admin] revoke failed", error);
      return { ok: false, error: "We couldn't remove that account's admin access. Please try again." };
    }
    return { ok: true };
  });
