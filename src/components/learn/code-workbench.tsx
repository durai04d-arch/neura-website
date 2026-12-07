import { Play, RotateCcw, Square } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { toast } from "sonner";
import { learningActivityQueryOptions, recordLearningAction } from "@/lib/achievements.functions";

import { Button } from "@/components/ui/button";
import type { CodeLanguage } from "@/lib/courses";

export const languageLabels: Record<CodeLanguage, string> = { python: "Python", javascript: "JavaScript", html: "HTML page" };

type Line = { kind: "out" | "err" | "info"; text: string };

const PYODIDE = "https://cdn.jsdelivr.net/pyodide/v0.26.4/full/";
const pythonWorkerSource = `
importScripts("${PYODIDE}pyodide.js");
const ready = loadPyodide({ indexURL: "${PYODIDE}" });
onmessage = async (event) => {
  try {
    const py = await ready;
    py.setStdout({ batched: (text) => postMessage({ kind: "out", text }) });
    py.setStderr({ batched: (text) => postMessage({ kind: "err", text }) });
    await py.loadPackagesFromImports(event.data);
    const scope = py.globals.get("dict")();
    try { await py.runPythonAsync(event.data, { globals: scope }); } finally { scope.destroy(); }
  } catch (error) {
    postMessage({ kind: "err", text: String((error && error.message) || error) });
  }
  postMessage({ kind: "done" });
};`;
const javascriptWorkerSource = `
const show = (value) => { if (typeof value === "string") return value; try { return JSON.stringify(value) ?? String(value); } catch { return String(value); } };
const send = (kind) => (...values) => postMessage({ kind, text: values.map(show).join(" ") });
console.log = console.info = console.debug = send("out");
console.warn = console.error = send("err");
const AsyncFunction = Object.getPrototypeOf(async function () {}).constructor;
onmessage = async (event) => {
  try { await new AsyncFunction(event.data)(); } catch (error) { postMessage({ kind: "err", text: String(error) }); }
  postMessage({ kind: "done" });
};`;

// Python takes a few seconds to load, so its worker is kept between runs.
let warmPython: Worker | null = null;
const makeWorker = (source: string) => new Worker(URL.createObjectURL(new Blob([source], { type: "text/javascript" })));

/**
 * Editor plus runner. Code runs entirely in the learner's browser, inside a
 * worker (Python, JavaScript) or a sandboxed frame (HTML), never on the server.
 */
export function CodeWorkbench({ language, code, onChange, onReset, onOutput, livePreview = false }: { language: CodeLanguage; code: string; onChange: (code: string) => void; onReset?: () => void; onOutput?: (lines: string[], hasError: boolean) => void; livePreview?: boolean }) {
  const record = useServerFn(recordLearningAction);
  const queryClient = useQueryClient();
  const [lines, setLines] = useState<Line[]>([]);
  const [running, setRunning] = useState(false);
  const [preview, setPreview] = useState<string | null>(null);
  const stopRef = useRef<(() => void) | null>(null);

  useEffect(() => () => stopRef.current?.(), []);
  useEffect(() => { stopRef.current?.(); setLines([]); setPreview(null); }, [language]);
  useEffect(() => {
    if (language !== "html" || !livePreview) return;
    const timer = setTimeout(() => setPreview(code), 300);
    return () => clearTimeout(timer);
  }, [code, language, livePreview]);

  function run() {
    void record({ data: "lab" }).then(() => queryClient.invalidateQueries({ queryKey: learningActivityQueryOptions.queryKey })).catch(() => toast.error("Your code can run, but the achievement couldn't be saved."));
    stopRef.current?.();
    if (language === "html") {
      setPreview(code);
      return;
    }
    const isPython = language === "python";
    setLines(isPython && !warmPython ? [{ kind: "info", text: "Loading Python — the first run takes a few seconds…" }] : []);
    setRunning(true);
    const worker = isPython ? (warmPython ??= makeWorker(pythonWorkerSource)) : makeWorker(javascriptWorkerSource);
    const output: string[] = [];
    let hasError = false;
    const finish = (kill: boolean, note?: string) => {
      clearTimeout(timer);
      worker.onmessage = null;
      worker.onerror = null;
      if (kill || !isPython) {
        worker.terminate();
        if (isPython) warmPython = null;
      }
      if (note) setLines((current) => [...current, { kind: "info", text: note }]);
      onOutput?.(output, hasError || kill);
      setRunning(false);
      stopRef.current = null;
    };
    const timer = setTimeout(() => finish(true, "Stopped: the program ran for too long."), isPython ? 60_000 : 10_000);
    worker.onmessage = (event: MessageEvent<{ kind: "out" | "err" | "done"; text?: string }>) => {
      const { kind, text } = event.data;
      if (kind === "done") finish(false);
      else {
        if (kind === "err") hasError = true;
        else output.push(text ?? "");
        setLines((current) => [...current.filter((line) => line.kind !== "info"), { kind, text: text ?? "" }].slice(-500));
      }
    };
    worker.onerror = () => finish(true, "The code runner couldn't start. Check your internet connection and try again.");
    stopRef.current = () => finish(true, "Stopped.");
    worker.postMessage(code);
  }

  return (
    <div className="code-bench">
      <div className="code-bench__bar">
        <span>{languageLabels[language]}</span>
        <div>
          {onReset && <Button type="button" size="sm" variant="ghost" onClick={onReset}><RotateCcw aria-hidden="true" /> Reset</Button>}
          {running ? (
            <Button type="button" size="sm" variant="outline" onClick={() => stopRef.current?.()}><Square aria-hidden="true" /> Stop</Button>
          ) : (
            <Button type="button" size="sm" onClick={run}><Play aria-hidden="true" /> Run</Button>
          )}
        </div>
      </div>
      <div className="code-bench__panes">
        <textarea
          className="code-bench__editor"
          value={code}
          spellCheck={false}
          autoCapitalize="off"
          autoCorrect="off"
          aria-label={`${languageLabels[language]} code editor`}
          onChange={(event) => onChange(event.target.value)}
          onKeyDown={(event) => {
            if (event.key !== "Tab" || event.shiftKey) return;
            event.preventDefault();
            const area = event.currentTarget;
            const { selectionStart, selectionEnd } = area;
            const indent = language === "python" ? "    " : "  ";
            onChange(code.slice(0, selectionStart) + indent + code.slice(selectionEnd));
            requestAnimationFrame(() => area.setSelectionRange(selectionStart + indent.length, selectionStart + indent.length));
          }}
        />
        {language === "html" ? (
          preview === null ? <p className="code-bench__output code-bench__hint">Press Run to see your page here.</p> : <iframe className="code-bench__preview" title="Page preview" sandbox="allow-scripts allow-forms allow-modals" srcDoc={preview} />
        ) : (
          <pre className="code-bench__output" aria-label="Program output" aria-live="polite">
            {lines.length === 0 ? <span className="code-bench__hint">{running ? "Running…" : "Press Run to see the output here."}</span> : lines.map((line, index) => <span key={index} className={`is-${line.kind}`}>{line.text}{"\n"}</span>)}
          </pre>
        )}
      </div>
    </div>
  );
}
