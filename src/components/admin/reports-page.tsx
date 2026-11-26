import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { format } from "date-fns";
import { toast } from "sonner";

import { LearnFrame } from "@/components/learn/learn-frame";
import { Button } from "@/components/ui/button";
import { getCourse } from "@/lib/courses";
import { deleteLessonMessage, dismissReports, isAdminQueryOptions, reportedMessagesQueryOptions } from "@/lib/learner";

/** Admin review of reported discussion messages. The database only returns reports to admin accounts. */
export function ReportsPage() {
  const queryClient = useQueryClient();
  const { data: isAdmin, isPending: checking } = useQuery(isAdminQueryOptions);
  const { data: reported, isPending, isError } = useQuery({ ...reportedMessagesQueryOptions, enabled: isAdmin === true });
  const refresh = () => queryClient.invalidateQueries({ queryKey: reportedMessagesQueryOptions.queryKey });
  const keep = useMutation({ mutationFn: dismissReports, onSuccess: () => { toast.success("Message kept; reports cleared."); void refresh(); }, onError: (error) => toast.error(error.message) });
  const remove = useMutation({ mutationFn: deleteLessonMessage, onSuccess: () => { toast.success("Message removed."); void refresh(); }, onError: (error) => toast.error(error.message) });
  const busy = keep.isPending || remove.isPending;

  return (
    <LearnFrame portal>
      <section className="learn-band learn-band--slim">
        <div className="site-container">
          <p className="site-kicker"><span /> ADMIN</p>
          <h1 className="site-display">Reported messages</h1>
          <p className="learn-band__lead">Messages students have reported in lesson discussions. Keep a message to clear its reports, or remove it for everyone.</p>
        </div>
      </section>
      <section className="learn-section">
        <div className="site-container learn-narrow">
          {checking ? <p className="learn-chat__state">Checking your access…</p> : !isAdmin ? <p className="learn-chat__state" role="alert">This page is only for admins.</p> : isPending ? <p className="learn-chat__state">Loading reports…</p> : isError ? <p className="learn-chat__state" role="alert">We couldn't load the reports. Please refresh the page.</p> : reported.length === 0 ? <p className="learn-chat__state">No reported messages. All clear.</p> : (
            <ul className="report-list">
              {reported.map((message) => (
                <li key={message.id}>
                  <p className="report-list__where">{getCourse(message.course_id)?.title ?? message.course_id} · Lesson {message.lesson} · <strong>{message.reports} {message.reports === 1 ? "report" : "reports"}</strong></p>
                  <p className="learn-chat__meta"><strong>{message.author_name}</strong><span>{format(new Date(message.created_at), "d MMM yyyy, HH:mm")}</span></p>
                  <p className="learn-chat__body">{message.body}</p>
                  <div className="report-list__actions">
                    <Button variant="outline" disabled={busy} onClick={() => keep.mutate(message.id)}>Keep message</Button>
                    <Button variant="destructive" disabled={busy} onClick={() => remove.mutate(message.id)}>Remove message</Button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
    </LearnFrame>
  );
}
