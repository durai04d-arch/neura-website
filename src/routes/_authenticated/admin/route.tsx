import { Outlet, createFileRoute, redirect } from "@tanstack/react-router";

import { supabase } from "@/integrations/supabase/client";

/** Admin console only; students are returned to their own dashboard. */
export const Route = createFileRoute("/_authenticated/admin")({
  beforeLoad: async () => {
    const { data } = await supabase.auth.getSession();
    if (!data.session) return;
    const { data: isAdmin, error } = await supabase.rpc("has_role", { _user_id: data.session.user.id, _role: "admin" });
    if (error) throw new Error("We couldn't check your account access. Please try again.");
    if (isAdmin !== true) throw redirect({ to: "/dashboard", replace: true });
  },
  component: () => <Outlet />,
});
