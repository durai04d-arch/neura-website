import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Link, useNavigate } from "@tanstack/react-router";
import { BookOpen, ExternalLink, Flag, LogOut, Users, ShieldCheck } from "lucide-react";
import type { ReactNode } from "react";
import neuraLogo from "@/assets/neura-logo.webp";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { sessionQueryOptions } from "@/lib/learner";
import "./admin-frame.css";

export function AdminFrame({ children }: { children: ReactNode }) {
  const { data: learner } = useQuery(sessionQueryOptions);
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  async function signOut() {
    await queryClient.cancelQueries();
    queryClient.clear();
    await supabase.auth.signOut();
    await navigate({ to: "/auth", replace: true });
  }
  return <div className="site-shell learn-shell admin-shell">
    <header className="admin-header">
      <div className="site-container admin-header__inner">
        <Link to="/admin" className="admin-brand"><img src={neuraLogo} alt="NEURA" /><span><ShieldCheck aria-hidden="true" />Admin Console</span></Link>
        <div className="admin-header__account">
          {learner?.name && <span className="admin-header__name">{learner.name}</span>}
          <Button asChild variant="outline" size="sm"><Link to="/dashboard"><BookOpen aria-hidden="true" />Student Portal</Link></Button>
          <Button asChild variant="ghost" size="icon" title="Back to website"><Link to="/" aria-label="Back to website"><ExternalLink /></Link></Button>
          <Button variant="ghost" size="icon" title="Sign out" aria-label="Sign out" onClick={signOut}><LogOut /></Button>
        </div>
      </div>
      <nav className="site-container admin-navigation" aria-label="Admin console">
        <Button asChild variant="ghost"><Link to="/admin" activeOptions={{ exact: true }} activeProps={{ className: "is-active" }}><Users aria-hidden="true" />Learner management</Link></Button>
        <Button asChild variant="ghost"><Link to="/admin/reports" activeProps={{ className: "is-active" }}><Flag aria-hidden="true" />Message reports</Link></Button>
      </nav>
    </header>
    <main>{children}</main>
  </div>;
}