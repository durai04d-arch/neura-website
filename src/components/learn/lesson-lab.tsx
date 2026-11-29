import { lazy, Suspense, useState } from "react";
import { CircuitBoard, Code2, Orbit, Lightbulb } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CodeWorkbench } from "./code-workbench";
import type { Course } from "@/lib/courses";
import { checkPracticeOutput, circuitReading, lessonPractice, type CircuitMode } from "@/lib/courses/practice";
import "./lesson-lab.css";

const PhysicsLab = lazy(() => import("./physics-lab"));

function CircuitLab() {
  const [voltage, setVoltage] = useState(5);
  const [r1, setR1] = useState(100);
  const [r2, setR2] = useState(100);
  const [mode, setMode] = useState<CircuitMode>("series");
  const [closed, setClosed] = useState(true);
  const result = circuitReading(voltage, r1, r2, mode, closed);
  return <div>
    <h3>DC resistor circuit</h3>
    <div className="lab-actions" aria-label="Circuit arrangement">{(["series", "parallel"] as const).map((item) => <Button key={item} variant={mode === item ? "default" : "outline"} aria-pressed={mode === item} onClick={() => setMode(item)}>{item === "series" ? "Series" : "Parallel"}</Button>)}<Button variant="outline" aria-pressed={closed} onClick={() => setClosed((current) => !current)}>{closed ? "Open switch" : "Close switch"}</Button></div>
    <svg viewBox="0 0 600 300" className="lab-diagram" role="img" aria-label={`${mode} circuit, switch ${closed ? "closed" : "open"}`}>
      <path d="M80 120 V60 H160 M520 60 V240 H80 V160" /><path d={closed ? "M160 60 H205" : "M160 60 L205 35"} />
      <path d="M55 120 H105 M65 140 H95 M55 160 H105" />
      {mode === "series" ? <><path d="M205 60 H250 M330 60 H370 M450 60 H520" /><path className="lab-resistor" d="M250 60 l10 -12 l20 24 l20 -24 l20 24 l10 -12 M370 60 l10 -12 l20 24 l20 -24 l20 24 l10 -12" /><text x="265" y="105">R1 {r1} Ω</text><text x="385" y="105">R2 {r2} Ω</text></> : <><path d="M205 60 H280 M360 60 H520 M230 60 V170 H280 M360 170 H470 V60" /><path className="lab-resistor" d="M280 60 l10 -12 l20 24 l20 -24 l20 24 l10 -12 M280 170 l10 -12 l20 24 l20 -24 l20 24 l10 -12" /><text x="290" y="105">R1 {r1} Ω</text><text x="290" y="210">R2 {r2} Ω</text></>}
      <text x="22" y="200">{voltage} V</text>
      {closed && voltage > 0 && <circle cx="480" cy="240" r="6" />}
    </svg>
    <div className="lab-controls">{[{ label: "Voltage", value: voltage, max: 12, min: 0, step: .5, unit: "V", set: setVoltage }, { label: "Resistance 1", value: r1, max: 1000, min: 10, step: 10, unit: "Ω", set: setR1 }, { label: "Resistance 2", value: r2, max: 1000, min: 10, step: 10, unit: "Ω", set: setR2 }].map((control) => <label key={control.label}>{control.label} · {control.value} {control.unit}<input type="range" aria-label={control.label} min={control.min} max={control.max} step={control.step} value={control.value} onChange={(event) => control.set(Number(event.target.value))} /></label>)}</div>
    <dl className="lab-readings" aria-live="polite"><div><dt>Total resistance</dt><dd>{result.resistance.toFixed(1)} Ω</dd></div><div><dt>Current</dt><dd>{(result.current * 1000).toFixed(1)} mA</dd></div><div><dt>Power</dt><dd>{result.power.toFixed(3)} W</dd></div></dl>
    <p className="lab-hint">Experiment: keep both resistors at 100 Ω and compare series with parallel. An open switch stops current; a parallel path lowers total resistance. Ideal DC model: I = V / R.</p>
  </div>;
}

export function LessonLab({ course, lessonNumber }: { course: Course; lessonNumber: number }) {
  const practice = lessonPractice(course, lessonNumber);
  const [tab, setTab] = useState("code");
  const [code, setCode] = useState(practice.starter);
  const [pageCode, setPageCode] = useState('<!doctype html>\n<html lang="en"><body>\n<h1>My lesson experiment</h1>\n<button onclick="this.textContent = \'Experiment complete\'">Try it</button>\n</body></html>');
  const [livePage, setLivePage] = useState(false);
  const [feedback, setFeedback] = useState("");
  const [passed, setPassed] = useState(false);
  const [hint, setHint] = useState(false);
  return <section className="lesson-lab" aria-label="Lesson lab">
    <h2>Lesson lab</h2>
    <div className="lab-tabs" role="tablist" aria-label="Experiments">{[{ id: "code", label: "Coding", icon: Code2 }, { id: "circuit", label: "Circuit", icon: CircuitBoard }, { id: "physics", label: "Physics", icon: Orbit }].map(({ id, label, icon: Icon }) => <Button id={`lab-tab-${id}`} role="tab" aria-selected={tab === id} aria-controls={`lab-panel-${id}`} variant={tab === id ? "default" : "outline"} key={id} onClick={() => setTab(id)}><Icon />{label}</Button>)}</div>
    <div id={`lab-panel-${tab}`} role="tabpanel" aria-labelledby={`lab-tab-${tab}`}>
      {tab === "circuit" ? <CircuitLab /> : tab === "physics" ? <Suspense fallback={<p>Loading experiment…</p>}><PhysicsLab /></Suspense> : <>
        <div className="lab-actions"><Button variant={!livePage ? "default" : "outline"} aria-pressed={!livePage} onClick={() => setLivePage(false)}>Practice task</Button><Button variant={livePage ? "default" : "outline"} aria-pressed={livePage} onClick={() => setLivePage(true)}>Live HTML</Button></div>
        {livePage ? <CodeWorkbench language="html" code={pageCode} onChange={setPageCode} livePreview /> : <>
          <h3>{course.lessons[lessonNumber - 1]?.title}</h3><p className="lab-feedback">{practice.task}</p>
          <CodeWorkbench language="javascript" code={code} onChange={(value) => { setCode(value); setFeedback(""); setPassed(false); }} onReset={() => { setCode(practice.starter); setFeedback(""); setPassed(false); }} onOutput={(lines, hasError) => { const ok = !hasError && checkPracticeOutput(lines, practice.expected); setPassed(ok); setFeedback(ok ? "Practice passed · your output matches the expected result." : `Not yet · expected output: ${practice.expected}. Review the result and try again.`); }} />
          {feedback && <p role="status" className={`lab-feedback${passed ? " is-passed" : ""}`}>{feedback}</p>}
          <Button variant="ghost" aria-expanded={hint} onClick={() => setHint((current) => !current)}><Lightbulb />{hint ? "Hide hint" : "Get a hint"}</Button>{hint && <p className="lab-hint">{practice.hint}</p>}
        </>}
      </>}
    </div>
  </section>;
}