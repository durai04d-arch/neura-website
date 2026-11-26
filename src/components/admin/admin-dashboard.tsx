import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { format } from "date-fns";
import { ShieldCheck, ShieldOff } from "lucide-react";
import { toast } from "sonner";

import { LearnFrame } from "@/components/learn/learn-frame";
import { Button } from "@/components/ui/button";
import { setAdminRole as setAdminRoleFn, type AdminRoleResult } from "@/lib/admin.functions";
import { canChangeAdminRoles } from "@/lib/admin-rules";
import { courses } from "@/lib/courses";
import { adminOverviewQueryOptions, isAdminQueryOptions, reportedMessagesQueryOptions } from "@/lib/learner";

function formatDate(value: string): string {
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "—" : format(date, "d MMM yyyy");
}

/** Admin overview: who is learning, how far they got, and who may manage the portal. */
export function AdminDashboardPage() {
  const queryClient = useQueryClient();
  const setAdminRole = useServerFn(setAdminRoleFn);
  const { data: isAdmin, isPending: checking } = useQuery(isAdminQueryOptions);
  const allowed = canChangeAdminRoles(isAdmin);
  const { data: overview, isPending, isError } = useQuery({ ...adminOverviewQueryOptions, enabled: allowed });
  const { data: reported } = useQuery({ ...reportedMessagesQueryOptions, enabled: allowed });
  const openReports = reported?.length ?? 0;

  const refresh = () => {
    void queryClient.invalidateQueries({ queryKey: adminOverviewQueryOptions.queryKey });
    void queryClient.invalidateQueries({ queryKey: isAdminQueryOptions.queryKey });
  };
  const changeRole = useMutation({
    mutationFn: async (input: { userId: string; action: "grant" | "revoke" }): Promise<AdminRoleResult> =>
      setAdminRole({ data: input }),
    onSuccess: (result) => {
      if (result.ok) {
        toast.success("Admin access updated.");
        refresh();
      } else {
        toast.error(result.error);
      }
    },
    onError: () => toast.error("We couldn't update admin access. Please try again."),
  });

  return (
    <LearnFrame portal>
      <section className="learn-band learn-band--slim">
        <div className="site-container">
          <p className="site-kicker"><span /> ADMIN</p>
          <h1 className="site-display">Learning overview</h1>
          <p className="learn-band__lead">Who is learning, how far they have got, and who may manage the portal.</p>
        </div>
      </section>

      <section className="learn-section">
        <div className="site-container">
          {checking ? (
            <p className="learn-chat__state">Checking your access…</p>
          ) : !allowed ? (
            <p className="learn-chat__state" role="alert">This page is only for admins.</p>
          ) : isPending ? (
            <p className="learn-chat__state">Loading the overview…</p>
          ) : isError ? (
            <p className="learn-chat__state" role="alert">We couldn't load the overview. Please refresh the page.</p>
          ) : (
            <>
              <div className="admin-stats">
                <article>
                  <p>Learners</p>
                  <strong>{overview.totals.learners}</strong>
                </article>
                <article>
                  <p>Registrations</p>
                  <strong>{overview.totals.registrations}</strong>
                </article>
                <article>
                  <p>Certificates</p>
                  <strong>{overview.totals.certificates}</strong>
                </article>
                <article>
                  <p>Open reports</p>
                  <strong>{openReports}</strong>
                </article>
              </div>

              <h2 className="site-display learn-heading">Courses</h2>
              <div className="admin-table-wrap">
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th scope="col">Course</th>
                      <th scope="col">Learners</th>
                      <th scope="col">Average progress</th>
                      <th scope="col">Certificates</th>
                    </tr>
                  </thead>
                  <tbody>
                    {courses.map((course) => {
                      const stat = overview.courses.find((item) => item.courseId === course.id);
                      return (
                        <tr key={course.id}>
                          <th scope="row">{course.title}</th>
                          <td>{stat?.learners ?? 0}</td>
                          <td>{stat ? `${stat.progress}%` : "—"}</td>
                          <td>{stat?.certificates ?? 0}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              <h2 className="site-display learn-heading">Learners</h2>
              {overview.learners.length === 0 ? (
                <p className="learn-chat__state">No accounts yet. Learners appear here after they sign up.</p>
              ) : (
                <div className="admin-table-wrap">
                  <table className="admin-table admin-table--people">
                    <thead>
                      <tr>
                        <th scope="col">Name</th>
                        <th scope="col">Email</th>
                        <th scope="col">Joined</th>
                        <th scope="col">Courses</th>
                        <th scope="col">Progress</th>
                        <th scope="col">Certificates</th>
                        <th scope="col">Access</th>
                      </tr>
                    </thead>
                    <tbody>
                      {overview.learners.map((learner) => (
                        <tr key={learner.id}>
                          <th scope="row">{learner.name || "—"}</th>
                          <td>{learner.email || "—"}</td>
                          <td>{formatDate(learner.joined)}</td>
                          <td>{learner.courses}</td>
                          <td>{learner.courses ? `${learner.progress}%` : "—"}</td>
                          <td>{learner.certificates}</td>
                          <td>
                            <div className="admin-access">
                              {learner.isAdmin && <span className="admin-access__badge">Admin</span>}
                              <Button
                                variant="outline"
                                size="sm"
                                disabled={changeRole.isPending}
                                onClick={() => changeRole.mutate({ userId: learner.id, action: learner.isAdmin ? "revoke" : "grant" })}
                              >
                                {learner.isAdmin ? <ShieldOff aria-hidden="true" /> : <ShieldCheck aria-hidden="true" />}
                                {learner.isAdmin ? "Remove admin" : "Make admin"}
                              </Button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              <p className="admin-note">
                Reported messages are reviewed on the <Link to="/admin/reports">reports page</Link>.
              </p>
            </>
          )}
        </div>
      </section>
    </LearnFrame>
  );
}
