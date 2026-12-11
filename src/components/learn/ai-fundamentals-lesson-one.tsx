import { useState, type ReactNode } from "react";
import { RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { classifySpamByKeyword } from "@/lib/courses/practice";
import "./ai-fundamentals-lesson-one.css";

const initialMessage = "A free prize is waiting for you";
const initialKeyword = "free";

const examples = [
  {
    label: "Expected match",
    message: "A free prize is waiting for you",
    keyword: "free",
    note: "Keyword found: the rule labels it spam.",
  },
  {
    label: "False positive",
    message: "I am free after class if you want to study",
    keyword: "free",
    note: "Normal message: the rule still labels it spam.",
  },
  {
    label: "False negative",
    message: "A gift is waiting for you",
    keyword: "free",
    note: "Spam-like message: the rule misses it because the keyword is absent.",
  },
] as const;

function highlightKeyword(message: string, keyword: string): ReactNode {
  if (!keyword) return message;

  const lowerMessage = message.toLowerCase();
  const lowerKeyword = keyword.toLowerCase();
  const parts: ReactNode[] = [];
  let cursor = 0;
  let match = lowerMessage.indexOf(lowerKeyword, cursor);

  while (match !== -1) {
    if (match > cursor) parts.push(message.slice(cursor, match));
    parts.push(
      <mark key={`${match}-${cursor}`}>{message.slice(match, match + keyword.length)}</mark>,
    );
    cursor = match + keyword.length;
    match = lowerMessage.indexOf(lowerKeyword, cursor);
  }

  if (cursor < message.length) parts.push(message.slice(cursor));
  return parts;
}

export function AiFundamentalsLessonOne() {
  const [message, setMessage] = useState(initialMessage);
  const [keyword, setKeyword] = useState(initialKeyword);
  const result = classifySpamByKeyword(message, keyword);

  function reset() {
    setMessage(initialMessage);
    setKeyword(initialKeyword);
  }

  return (
    <section className="ai-lesson-one" aria-label="Programming and machine learning activities">
      <section className="ai-lesson-one__comparison" aria-labelledby="ai-comparison-title">
        <p className="ai-lesson-one__eyebrow">Two ways to produce an output</p>
        <h2 id="ai-comparison-title">Rules written by people, patterns learned from data</h2>
        <div className="ai-lesson-one__flows">
          <article className="ai-lesson-one__flow ai-lesson-one__flow--rules">
            <h3>Traditional programming</h3>
            <p>A person writes the instructions that decide what to do.</p>
            <div
              className="ai-lesson-one__sequence"
              aria-label="Input data plus human-written rules produces an output"
            >
              <span>Input data</span>
              <b aria-hidden="true">+</b>
              <span>Human-written rules</span>
              <b aria-hidden="true">→</b>
              <strong>Output</strong>
            </div>
          </article>
          <article className="ai-lesson-one__flow ai-lesson-one__flow--learning">
            <h3>Machine learning</h3>
            <p>
              An algorithm adjusts a model using examples, rather than a person writing every
              decision rule.
            </p>
            <div
              className="ai-lesson-one__sequence"
              aria-label="Training data plus a learning algorithm produces a trained model"
            >
              <span>Training data</span>
              <b aria-hidden="true">+</b>
              <span>Learning algorithm</span>
              <b aria-hidden="true">→</b>
              <strong>Trained model</strong>
            </div>
          </article>
        </div>
        <div
          className="ai-lesson-one__prediction"
          aria-label="Prediction uses new input and a trained model to produce predicted output"
        >
          <span>
            <strong>Prediction</strong>
            <small>Use what training produced</small>
          </span>
          <span>New input</span>
          <b aria-hidden="true">+</b>
          <span>Trained model</span>
          <b aria-hidden="true">→</b>
          <strong>Predicted output</strong>
        </div>
        <dl className="ai-lesson-one__terms">
          <div>
            <dt>Data</dt>
            <dd>Examples or inputs a system receives.</dd>
          </div>
          <div>
            <dt>Training</dt>
            <dd>The process of learning patterns from training examples.</dd>
          </div>
          <div>
            <dt>Model</dt>
            <dd>The learned pattern used to make predictions.</dd>
          </div>
          <div>
            <dt>Prediction</dt>
            <dd>The model's output for new input.</dd>
          </div>
        </dl>
      </section>

      <section className="ai-lesson-one__tester" aria-labelledby="spam-tester-title">
        <div className="ai-lesson-one__tester-heading">
          <div>
            <p className="ai-lesson-one__eyebrow">Interactive demonstration</p>
            <h2 id="spam-tester-title">Test a keyword rule</h2>
          </div>
          <Button type="button" variant="outline" onClick={reset}>
            <RotateCcw aria-hidden="true" /> Reset
          </Button>
        </div>
        <p className="ai-lesson-one__rule-label">
          Rule-based demonstration, not a trained AI classifier.
        </p>
        <p className="ai-lesson-one__rule">
          If the message contains the keyword, classify it as spam. Otherwise, classify it as
          normal.
        </p>

        <div className="ai-lesson-one__inputs">
          <label>
            Message
            <textarea
              aria-label="Message to test"
              rows={3}
              value={message}
              onChange={(event) => setMessage(event.target.value)}
            />
          </label>
          <label>
            Keyword
            <input
              aria-label="Rule keyword"
              value={keyword}
              onChange={(event) => setKeyword(event.target.value)}
            />
          </label>
        </div>

        <div
          className={`ai-lesson-one__result${result.isSpam ? " is-spam" : " is-normal"}`}
          role="status"
          aria-live="polite"
        >
          <strong>Classification: {result.label}</strong>
          <p>Message: {highlightKeyword(message, result.keyword)}</p>
          <small>
            {result.keyword
              ? `Rule checks for “${result.keyword}”.`
              : "Enter a keyword to test the rule."}
          </small>
        </div>

        <div className="ai-lesson-one__examples" aria-label="Example messages">
          {examples.map((example) => (
            <button
              key={example.label}
              type="button"
              onClick={() => {
                setMessage(example.message);
                setKeyword(example.keyword);
              }}
            >
              <strong>{example.label}</strong>
              <span>{example.note}</span>
            </button>
          ))}
        </div>
        <p className="ai-lesson-one__limitation">
          A fixed keyword can flag harmless messages and miss spam phrased in other ways. Matching a
          word is a hand-written rule; no examples are used to train a model.
        </p>
      </section>
    </section>
  );
}
