import { useState } from "react";
import { Lightbulb, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CodeWorkbench } from "./code-workbench";
import type { Course } from "@/lib/courses";
import { checkPracticeOutput, lessonPractice } from "@/lib/courses/practice";
import { sensorReading, cloudEstimate, type LessonLabDefinition } from "@/lib/courses/lesson-labs";
import "./lesson-lab.css";

function SensorLab({ definition }: { definition: LessonLabDefinition }) {
  const [temp, setTemp] = useState(25);
  const [threshold, setThreshold] = useState(30);
  const result = sensorReading(temp, threshold);

  return (
    <div className="lab-sensor">
      <h3>IoT Sensor & Actuator Simulator</h3>
      <p className="lab-feedback">{definition.task}</p>
      <div className="lab-controls">
        <label>
          Ambient Temperature · {temp} °C
          <input
            type="range"
            aria-label="Ambient Temperature"
            min={0}
            max={80}
            step={1}
            value={temp}
            onChange={(e) => setTemp(Number(e.target.value))}
          />
        </label>
        <label>
          Actuator Threshold · {threshold} °C
          <input
            type="range"
            aria-label="Actuator Threshold"
            min={10}
            max={60}
            step={1}
            value={threshold}
            onChange={(e) => setThreshold(Number(e.target.value))}
          />
        </label>
      </div>
      <dl className="lab-readings" aria-live="polite">
        <div>
          <dt>Sensor Output</dt>
          <dd>{result.voltage.toFixed(2)} V</dd>
        </div>
        <div>
          <dt>12-bit ADC Reading</dt>
          <dd>{result.adc} / 4095</dd>
        </div>
        <div>
          <dt>Cooling Fan Actuator</dt>
          <dd style={{ color: result.fanOn ? "var(--site-cyan)" : "var(--site-muted)" }}>
            {result.fanOn ? "ACTIVE (HIGH)" : "STANDBY (LOW)"}
          </dd>
        </div>
      </dl>
      <p className="lab-hint">{definition.hint}</p>
    </div>
  );
}

function CloudCalcLab({ definition }: { definition: LessonLabDefinition }) {
  const isEc2 = definition.scenario === "ec2";
  const isS3 = definition.scenario === "s3";

  const [instances, setInstances] = useState(isEc2 ? 2 : isS3 ? 500 : 5);
  const [hours, setHours] = useState(isEc2 ? 720 : isS3 ? 1 : 200);
  const [rate, setRate] = useState(isEc2 ? 0.0416 : isS3 ? 0.023 : 0.0000166667);

  const total = cloudEstimate(instances, hours, rate);

  return (
    <div className="lab-cloud">
      <h3>AWS Cloud Cost Estimator ({definition.scenario?.toUpperCase()})</h3>
      <p className="lab-feedback">{definition.task}</p>
      <div className="lab-controls">
        <label>
          {isEc2 ? "Instances" : isS3 ? "Storage (GB)" : "Invocations (Millions)"} · {instances}
          <input
            type="range"
            aria-label="Units"
            min={1}
            max={isS3 ? 5000 : 50}
            step={isS3 ? 50 : 1}
            value={instances}
            onChange={(e) => setInstances(Number(e.target.value))}
          />
        </label>
        <label>
          {isEc2 ? "Running Hours / Month" : isS3 ? "Billing Months" : "Avg Duration (ms)"} · {hours}
          <input
            type="range"
            aria-label="Usage"
            min={1}
            max={isEc2 ? 720 : 1000}
            step={isEc2 ? 24 : 10}
            value={hours}
            onChange={(e) => setHours(Number(e.target.value))}
          />
        </label>
        <label>
          Base Rate ($) · {rate}
          <input
            type="range"
            aria-label="Rate"
            min={rate * 0.5}
            max={rate * 2}
            step={rate * 0.1}
            value={rate}
            onChange={(e) => setRate(Number(e.target.value))}
          />
        </label>
      </div>
      <dl className="lab-readings" aria-live="polite">
        <div>
          <dt>Estimated Monthly Spend</dt>
          <dd>${total.toFixed(2)} USD</dd>
        </div>
      </dl>
      <p className="lab-hint">{definition.hint}</p>
    </div>
  );
}

export function LessonLab({ course, lessonNumber }: { course: Course; lessonNumber: number }) {
  const lab = lessonPractice(course, lessonNumber);
  const lesson = course.lessons[lessonNumber - 1];

  const [code, setCode] = useState(lab.starter);
  const [htmlCode, setHtmlCode] = useState(lab.starter);
  const [feedback, setFeedback] = useState("");
  const [passed, setPassed] = useState(false);
  const [hint, setHint] = useState(false);

  return (
    <section className="lesson-lab" aria-label="Lesson lab">
      <h2>Interactive Practice Lab</h2>

      {lab.kind === "sensor" ? (
        <SensorLab definition={lab} />
      ) : lab.kind === "cloud-calc" ? (
        <CloudCalcLab definition={lab} />
      ) : lab.kind === "live-html" ? (
        <div className="lab-html">
          <h3>{lesson?.title}</h3>
          <p className="lab-feedback">{lab.task}</p>
          <CodeWorkbench language="html" code={htmlCode} onChange={setHtmlCode} livePreview />
          <Button variant="ghost" aria-expanded={hint} onClick={() => setHint((curr) => !curr)}>
            <Lightbulb />
            {hint ? "Hide hint" : "Get a hint"}
          </Button>
          {hint && <p className="lab-hint">{lab.hint}</p>}
        </div>
      ) : (
        <div className="lab-code">
          <h3>{lesson?.title}</h3>
          <p className="lab-feedback">{lab.task}</p>
          <CodeWorkbench
            language={lab.language}
            code={code}
            onChange={(value) => {
              setCode(value);
              setFeedback("");
              setPassed(false);
            }}
            onReset={() => {
              setCode(lab.starter);
              setFeedback("");
              setPassed(false);
            }}
            onOutput={(lines, hasError) => {
              const ok = !hasError && checkPracticeOutput(lines, lab.expected);
              setPassed(ok);
              setFeedback(
                ok
                  ? "Practice passed · your output matches the expected result."
                  : `Not yet · expected output: "${lab.expected}". Review the result and try again.`
              );
            }}
          />
          {feedback && (
            <p role="status" className={`lab-feedback${passed ? " is-passed" : ""}`}>
              {feedback}
            </p>
          )}
          <Button variant="ghost" aria-expanded={hint} onClick={() => setHint((curr) => !curr)}>
            <Lightbulb />
            {hint ? "Hide hint" : "Get a hint"}
          </Button>
          {hint && <p className="lab-hint">{lab.hint}</p>}
        </div>
      )}
    </section>
  );
}
