import { Outlet, createFileRoute, redirect } from "@tanstack/react-router";

import { supabase } from "@/integrations/supabase/client";

/** Student workspace only. The parent route handles sign-in; this role gate keeps admins in their console. */
export const Route = createFileRoute("/_authenticated/_student")({
  beforeLoad: async () => {
    const { data } = await supabase.auth.getSession();
    if (!data.session) return;
    const { data: isAdmin, error } = await supabase.rpc("has_role", { _user_id: data.session.user.id, _role: "admin" });
    if (error) throw new Error("We couldn't check your account access. Please try again.");
    if (isAdmin === true) throw redirect({ to: "/admin", replace: true });
  },
  component: () => <Outlet />,
});
