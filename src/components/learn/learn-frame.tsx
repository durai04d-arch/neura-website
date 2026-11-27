import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Link, useNavigate } from "@tanstack/react-router";
import { BookOpen, Code2, ExternalLink, Flag, GraduationCap, LayoutDashboard, LifeBuoy, LogOut, ShieldCheck } from "lucide-react";
import type { ReactNode } from "react";

import neuraLogo from "@/assets/neura-logo.webp";
import { SiteFooter, SiteHeader } from "@/components/site/site-frame";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { isAdminQueryOptions, sessionQueryOptions } from "@/lib/learner";

/** The signed-in learner's own bar: portal links only, no public website navigation. */
function PortalHeader({ name }: { name: string | undefined }) {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { data: isAdmin } = useQuery(isAdminQueryOptions);

  async function signOut() {
    await queryClient.cancelQueries();
    queryClient.clear();
    await supabase.auth.signOut();
    await navigate({ to: "/auth", replace: true });
  }

  return (
    <header className="portal-header">
      <div className="site-container portal-header__inner">
        <Link to="/dashboard" className="portal-header__brand" aria-label="My learning home">
          <img src={neuraLogo} alt="NEURA" />
          <span>Learning Portal</span>
        </Link>
        <nav className="portal-header__nav" aria-label="Learning portal">
          <Link to="/dashboard" activeProps={{ className: "is-active" }}>
            <LayoutDashboard aria-hidden="true" /> <span>My learning</span>
          </Link>
          <Link to="/courses" activeProps={{ className: "is-active" }}>
            <BookOpen aria-hidden="true" /> <span>Courses</span>
          </Link>
          <Link to="/grades" activeProps={{ className: "is-active" }}>
            <GraduationCap aria-hidden="true" /> <span>My grades</span>
          </Link>
          <Link to="/playground" activeProps={{ className: "is-active" }} aria-label="Playground">
            <Code2 aria-hidden="true" /> <span>Playground</span>
          </Link>
          <Link to="/help" activeProps={{ className: "is-active" }} aria-label="Help">
            <LifeBuoy aria-hidden="true" /> <span>Help</span>
          </Link>
          {isAdmin && (
            <Link to="/admin" activeProps={{ className: "is-active" }} aria-label="Admin overview">
              <ShieldCheck aria-hidden="true" /> <span>Admin</span>
            </Link>
          )}
          {isAdmin && (
            <Link to="/admin/reports" activeProps={{ className: "is-active" }} aria-label="Reports">
              <Flag aria-hidden="true" /> <span>Reports</span>
            </Link>
          )}
        </nav>
        <div className="portal-header__account">
          {name && <span className="portal-header__name">{name}</span>}
          <Link to="/" className="portal-header__site" aria-label="Back to website">
            <ExternalLink aria-hidden="true" /> <span>Back to website</span>
          </Link>
          <Button type="button" variant="ghost" className="portal-header__signout" aria-label="Sign out" onClick={signOut}>
            <LogOut aria-hidden="true" /> <span>Sign out</span>
          </Button>
        </div>
      </div>
    </header>
  );
}

/**
 * Signed-in learners get the separate portal workspace (no website menu or footer);
 * visitors keep the public website frame. `portal` forces the workspace on pages
 * that are only reachable after sign-in.
 */
export function LearnFrame({ children, portal = false }: { children: ReactNode; portal?: boolean }) {
  const { data: learner } = useQuery(sessionQueryOptions);
  const inPortal = portal || Boolean(learner);
  return (
    <div className={inPortal ? "site-shell learn-shell learn-shell--portal" : "site-shell learn-shell"}>
      {inPortal ? <PortalHeader name={learner?.name} /> : <SiteHeader />}
      <main>{children}</main>
      {!inPortal && <SiteFooter />}
    </div>
  );
}

export function ProgressBar({ percent, label }: { percent: number; label: string }) {
  return (
    <div className="learn-progress">
      <div className="learn-progress__track" role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={100} aria-valuenow={percent}>
        <span style={{ width: `${percent}%` }} />
      </div>
      <span className="learn-progress__value">{percent}%</span>
    </div>
  );
}
