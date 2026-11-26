import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { formatDistanceToNow } from "date-fns";
import { CornerDownRight, Flag, ShieldAlert, Trash2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import { AiChat } from "@/components/learn/ai-chat";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import type { Course } from "@/lib/courses";
import { deleteLessonMessage, lessonMessagesQueryOptions, reportLessonMessage, sessionQueryOptions, type LessonMessage } from "@/lib/learner";
import { postLessonMessage } from "@/lib/portal.functions";

/** Each lesson's two chats: the public class discussion and the private AI tutor. */
export function LessonChat({ course, lessonNumber }: { course: Course; lessonNumber: number }) {
  const lesson = course.lessons[lessonNumber - 1];
  return (
    <section className="learn-chat" aria-labelledby="chat-title">
      <h2 id="chat-title">Questions and discussion</h2>
      <Tabs defaultValue="public">
        <TabsList>
          <TabsTrigger value="public">Class discussion</TabsTrigger>
          <TabsTrigger value="private">Ask the AI tutor (private)</TabsTrigger>
        </TabsList>
        <TabsContent value="public"><Discussion courseId={course.id} lesson={lessonNumber} /></TabsContent>
        <TabsContent value="private">
          <AiChat
            scope={`tutor:${course.id}:${lessonNumber}`}
            request={{ kind: "tutor", courseId: course.id, lesson: lessonNumber }}
            title="NEURA AI Tutor"
            intro={`Ask anything about "${lesson?.title ?? "this lesson"}". Only you can see this chat.`}
            suggestions={["Explain this lesson in simple words", "Give me a real-life example", "Quiz me on the key points"]}
            autoFocus
          />
        </TabsContent>
      </Tabs>
    </section>
  );
}

function Discussion({ courseId, lesson }: { courseId: string; lesson: number }) {
  const queryClient = useQueryClient();
  const options = lessonMessagesQueryOptions(courseId, lesson);
  const { data, isPending, isError } = useQuery(options);
  const { data: learner } = useQuery(sessionQueryOptions);
  const post = useServerFn(postLessonMessage);
  const [body, setBody] = useState("");
  const [replyTo, setReplyTo] = useState<LessonMessage | null>(null);
  const [warning, setWarning] = useState<string | null>(null);
  const refresh = () => queryClient.invalidateQueries({ queryKey: options.queryKey });

  const send = useMutation({
    mutationFn: () => post({ data: { courseId, lesson, body, parentId: replyTo?.id ?? null } }),
    onSuccess: (result) => {
      if (result.ok) {
        setBody("");
        setReplyTo(null);
        setWarning(null);
        void refresh();
      } else {
        setWarning(result.warning);
      }
    },
    onError: (error) => toast.error(error.message),
  });
  const remove = useMutation({ mutationFn: deleteLessonMessage, onSuccess: refresh, onError: (error) => toast.error(error.message) });
  const report = useMutation({
    mutationFn: reportLessonMessage,
    onSuccess: () => { toast.success("Thanks — an admin will review this message."); void refresh(); },
    onError: (error) => toast.error(error.message),
  });

  const messages = data?.messages ?? [];
  const reported = new Set(data?.reported ?? []);
  const threads = messages.filter((message) => !message.parent_id);

  function item(message: LessonMessage, isReply: boolean) {
    const mine = message.user_id === learner?.id;
    return (
      <li key={message.id} className={isReply ? "learn-chat__message is-reply" : "learn-chat__message"}>
        <p className="learn-chat__meta">
          <strong>{mine ? "You" : message.author_name}</strong>
          <span>{formatDistanceToNow(new Date(message.created_at), { addSuffix: true })}</span>
        </p>
        <p className="learn-chat__body">{message.body}</p>
        <div className="learn-chat__actions">
          {!isReply && <button type="button" onClick={() => setReplyTo(message)}><CornerDownRight aria-hidden="true" /> Reply</button>}
          {mine ? (
            <button type="button" disabled={remove.isPending} onClick={() => remove.mutate(message.id)}><Trash2 aria-hidden="true" /> Delete</button>
          ) : reported.has(message.id) ? (
            <span><Flag aria-hidden="true" /> Reported</span>
          ) : (
            <button type="button" disabled={report.isPending} onClick={() => report.mutate(message.id)}><Flag aria-hidden="true" /> Report</button>
          )}
        </div>
        {!isReply && messages.some((reply) => reply.parent_id === message.id) && (
          <ul>{messages.filter((reply) => reply.parent_id === message.id).map((reply) => item(reply, true))}</ul>
        )}
      </li>
    );
  }

  return (
    <div className="learn-chat__public">
      <p className="learn-chat__rules">Everyone in this course can read and answer here. Be kind — an AI check stops rude or unsafe messages before they are posted.</p>
      {isPending ? <p className="learn-chat__state">Loading the discussion…</p> : isError ? <p className="learn-chat__state" role="alert">We couldn't load the discussion. Please refresh the page.</p> : threads.length === 0 ? <p className="learn-chat__state">No questions yet. Be the first to ask.</p> : <ul className="learn-chat__list">{threads.map((message) => item(message, false))}</ul>}

      <form className="learn-chat__form" onSubmit={(event) => { event.preventDefault(); if (body.trim()) send.mutate(); }}>
        {replyTo && (
          <p className="learn-chat__replying">Replying to {replyTo.user_id === learner?.id ? "your message" : replyTo.author_name} <button type="button" onClick={() => setReplyTo(null)}>Cancel</button></p>
        )}
        {warning && (
          <p className="learn-chat__warning" role="alert"><ShieldAlert aria-hidden="true" /> <span><strong>Warning — your message was not posted.</strong> {warning}</span></p>
        )}
        <Textarea value={body} onChange={(event) => setBody(event.target.value)} maxLength={1000} rows={3} placeholder={replyTo ? "Write your answer…" : "Ask a question or share something about this lesson…"} aria-label="Your message" />
        <Button type="submit" disabled={!body.trim() || send.isPending}>{send.isPending ? "Checking…" : replyTo ? "Post reply" : "Post message"}</Button>
      </form>
    </div>
  );
}
