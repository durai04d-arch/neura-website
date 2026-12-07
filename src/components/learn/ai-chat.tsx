import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { learningActivityQueryOptions, recordLearningAction } from "@/lib/achievements.functions";
import { Trash2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";

import neuraLogo from "@/assets/neura-logo.webp";
import { Conversation, ConversationContent, ConversationScrollButton } from "@/components/ai-elements/conversation";
import { Message, MessageContent, MessageResponse } from "@/components/ai-elements/message";
import { PromptInput, PromptInputFooter, PromptInputSubmit, PromptInputTextarea } from "@/components/ai-elements/prompt-input";
import { Shimmer } from "@/components/ai-elements/shimmer";
import { supabase } from "@/integrations/supabase/client";
import { sessionQueryOptions } from "@/lib/learner";
import { getCourse } from "@/lib/courses";
import { localLessonAnswer } from "@/lib/courses/practice";
import { Button } from "@/components/ui/button";

type ChatMessage = { id: string; role: "user" | "assistant"; text: string };
type ChatStatus = "ready" | "submitted" | "streaming";
export type ChatRequest = { kind: "help" } | { kind: "tutor"; courseId: string; lesson: number };

function readStored(key: string): ChatMessage[] {
  try {
    const stored: unknown = JSON.parse(localStorage.getItem(key) ?? "[]");
    return Array.isArray(stored) ? (stored as ChatMessage[]) : [];
  } catch {
    return [];
  }
}

/**
 * One private conversation with the NEURA assistant. The conversation is kept in this
 * browser only (per learner and per `scope`); the reply is streamed from the server.
 */
export function AiChat({ scope, request, title, intro, suggestions, autoFocus = false }: { scope: string; request: ChatRequest; title: string; intro: string; suggestions: readonly string[]; autoFocus?: boolean }) {
  const record = useServerFn(recordLearningAction);
  const queryClient = useQueryClient();
  const { data: learner } = useQuery(sessionQueryOptions);
  const storageKey = learner ? `neura-chat:${learner.id}:${scope}` : null;
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [loadedKey, setLoadedKey] = useState<string | null>(null);
  const [status, setStatus] = useState<ChatStatus>("ready");
  const [mode, setMode] = useState<"local" | "ai">("local");
  const abortRef = useRef<AbortController | null>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (!storageKey) return;
    setMessages(readStored(storageKey));
    setLoadedKey(storageKey);
    return () => abortRef.current?.abort();
  }, [storageKey]);

  // Save finished turns only, so a half-streamed reply is never stored.
  useEffect(() => {
    if (storageKey && loadedKey === storageKey && status === "ready") localStorage.setItem(storageKey, JSON.stringify(messages.slice(-60)));
  }, [messages, status, storageKey, loadedKey]);

  useEffect(() => {
    if (status === "ready" && autoFocus) inputRef.current?.focus({ preventScroll: true });
  }, [status, autoFocus]);

  async function send(raw: string) {
    const text = raw.trim().slice(0, 4000);
    if (!text || status !== "ready") return;
    void record({ data: "tutor" }).then(() => queryClient.invalidateQueries({ queryKey: learningActivityQueryOptions.queryKey })).catch(() => toast.error("Your question can continue, but the achievement couldn't be saved."));
    const history: ChatMessage[] = [...messages, { id: crypto.randomUUID(), role: "user", text }];
    setMessages(history);
    setStatus("submitted");
    const controller = new AbortController();
    abortRef.current = controller;
    const replyId = crypto.randomUUID();
    let reply = "";
    try {
      if (mode === "local") {
        const lesson = request.kind === "tutor" ? getCourse(request.courseId)?.lessons[request.lesson - 1] : undefined;
        reply = localLessonAnswer(lesson, text);
        setMessages([...history, { id: replyId, role: "assistant", text: reply }]);
        return;
      }
      const { data } = await supabase.auth.getSession();
      const response = await fetch("/api/chat", {
        method: "POST",
        signal: controller.signal,
        headers: { "content-type": "application/json", authorization: `Bearer ${data.session?.access_token ?? ""}` },
        body: JSON.stringify({ ...request, messages: history.slice(-30).map((message) => ({ role: message.role, text: message.text })) }),
      });
      if (!response.ok || !response.body) throw new Error((await response.text()) || "The assistant couldn't answer. Please try again.");
      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        reply += decoder.decode(value, { stream: true });
        setStatus("streaming");
        setMessages([...history, { id: replyId, role: "assistant", text: reply }]);
      }
      if (!reply) throw new Error("The assistant gave no answer. Please try again.");
    } catch (error) {
      // Stopping keeps whatever was already written; anything else is reported.
      if (!controller.signal.aborted) {
        toast.error(error instanceof Error ? error.message : "The assistant couldn't answer. Please try again.");
        const lesson = request.kind === "tutor" ? getCourse(request.courseId)?.lessons[request.lesson - 1] : undefined;
        setMessages([...history, { id: replyId, role: "assistant", text: `AI is unavailable. Here is the course guide instead:\n\n${localLessonAnswer(lesson, text)}` }]);
      }
    } finally {
      setStatus("ready");
    }
  }

  return (
    <div className="ai-chat">
      <div className="ai-chat__head">
        <img src={neuraLogo} alt="" />
        <div>
          <strong>{mode === "local" ? "NEURA Course guide" : title}</strong>
          <span>Private · saved only in this browser</span>
        </div>
        {messages.length > 0 && (
          <Button variant="ghost" type="button" onClick={() => { abortRef.current?.abort(); setMessages([]); }} aria-label="Clear this conversation">
            <Trash2 aria-hidden="true" /> Clear
          </Button>
        )}
      </div>
      <div className="flex flex-wrap gap-2 p-3" aria-label="Assistant mode">
        <Button size="sm" variant={mode === "local" ? "default" : "outline"} aria-pressed={mode === "local"} disabled={status !== "ready"} onClick={() => setMode("local")}>Course guide · no key</Button>
        <Button size="sm" variant={mode === "ai" ? "default" : "outline"} aria-pressed={mode === "ai"} disabled={status !== "ready"} onClick={() => setMode("ai")}>AI tutor</Button>
      </div>
      <Conversation className="ai-chat__log">
        <ConversationContent className="gap-5">
          {messages.length === 0 ? (
            <div className="ai-chat__empty">
              <p>{intro}</p>
              <div>
                {suggestions.map((suggestion) => (
                  <Button variant="outline" className="h-auto whitespace-normal text-left" key={suggestion} type="button" onClick={() => void send(suggestion)}>{suggestion}</Button>
                ))}
              </div>
            </div>
          ) : (
            messages.map((message) => (
              <Message key={message.id} from={message.role}>
                <MessageContent className="group-[.is-user]:bg-secondary group-[.is-user]:text-secondary-foreground">
                  {message.role === "assistant" ? <MessageResponse>{message.text}</MessageResponse> : message.text}
                </MessageContent>
              </Message>
            ))
          )}
          {status === "submitted" && <Shimmer className="text-sm">Thinking…</Shimmer>}
        </ConversationContent>
        <ConversationScrollButton />
      </Conversation>
      <PromptInput onSubmit={(message) => void send(message.text ?? "")} className="ai-chat__composer">
        <PromptInputTextarea ref={inputRef} placeholder="Type your question…" maxLength={4000} autoFocus={autoFocus} />
        <PromptInputFooter className="justify-end">
          <PromptInputSubmit status={status} onStop={() => abortRef.current?.abort()} />
        </PromptInputFooter>
      </PromptInput>
    </div>
  );
}
