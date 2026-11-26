import { useMutation, useQuery, useQueryClient, useSuspenseQuery } from "@tanstack/react-query";
import { Link, Navigate } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { format } from "date-fns";
import { ArrowLeft, ArrowRight, Award, CheckCircle2, Circle, Lock, Printer, XCircle } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";

import neuraLogo from "@/assets/neura-logo.png.asset.json";
import { CodeWorkbench, languageLabels } from "@/components/learn/code-workbench";
import { LearnFrame } from "@/components/learn/learn-frame";
import { Button } from "@/components/ui/button";
import type { CodeLanguage, Course } from "@/lib/courses";
import { completedLessonCount, isCapstoneUnlocked } from "@/lib/courses/progress";
import { certificatesQueryOptions, enrollmentsQueryOptions, sessionQueryOptions } from "@/lib/learner";
import { submitProject, type ProjectReview } from "@/lib/portal.functions";

const samples: Record<CodeLanguage, string> = {
  python: '# Try Python here. numpy is available too.\nscores = [72, 88, 95, 61]\naverage = sum(scores) / len(scores)\nprint("Average score:", average)\n',
  javascript: '// Try JavaScript here.\nconst scores = [72, 88, 95, 61];\nconst average = scores.reduce((sum, score) => sum + score, 0) / scores.length;\nconsole.log("Average score:", average);\n',
  html: '<!doctype html>\n<html lang="en">\n<head>\n  <style>\n    body { font-family: system-ui, sans-serif; margin: 2rem; }\n    button { padding: 0.5rem 1rem; }\n  </style>\n</head>\n<body>\n  <h1>Hello, NEURA!</h1>\n  <button onclick="this.textContent = \'Clicked!\'">Click me</button>\n</body>\n</html>\n',
};
const languages = Object.keys(samples) as CodeLanguage[];

/** Code kept in this browser under `key`; falls back to `initial`. */
function useSavedCode(key: string, initial: string) {
  const [code, setCode] = useState(() => localStorage.getItem(key) ?? initial);
  useEffect(() => setCode(localStorage.getItem(key) ?? initial), [key, initial]);
  const update = (next: string) => { setCode(next); localStorage.setItem(key, next); };
  return [code, update] as const;
}

export function PlaygroundPage() {
  const [language, setLanguage] = useState<CodeLanguage>(() => {
    const saved = localStorage.getItem("neura-playground:language");
    return languages.find((item) => item === saved) ?? "python";
  });
  const [code, setCode] = useSavedCode(`neura-playground:${language}`, samples[language]);

  return (
    <LearnFrame portal>
      <section className="learn-band learn-band--slim">
        <div className="site-container">
          <p className="site-kicker"><span /> PLAYGROUND</p>
          <h1 className="site-display">Write code. Run it. Learn by trying.</h1>
          <p className="learn-band__lead">Practise freely in Python, JavaScript or HTML. Your code runs in your browser and is saved only on this device.</p>
        </div>
      </section>
      <section className="learn-section">
        <div className="site-container">
          <div className="code-tabs" role="tablist" aria-label="Language">
            {languages.map((item) => (
              <button key={item} type="button" role="tab" aria-selected={item === language} className={item === language ? "is-active" : undefined} onClick={() => { setLanguage(item); localStorage.setItem("neura-playground:language", item); }}>
                {languageLabels[item]}
              </button>
            ))}
          </div>
          <CodeWorkbench language={language} code={code} onChange={setCode} onReset={() => setCode(samples[language])} />
        </div>
      </section>
    </LearnFrame>
  );
}

export function ProjectPage({ course }: { course: Course }) {
  const queryClient = useQueryClient();
  const { data: enrollments } = useSuspenseQuery(enrollmentsQueryOptions);
  const { data: certificates } = useSuspenseQuery(certificatesQueryOptions);
  const submit = useServerFn(submitProject);
  const { capstone } = course;
  const [code, setCode] = useSavedCode(`neura-project:${course.id}`, capstone.starterCode);
  const [review, setReview] = useState<ProjectReview | null>(null);

  const check = useMutation({
    mutationFn: () => submit({ data: { courseId: course.id, code } }),
    onSuccess: (result) => {
      setReview(result);
      if (result.passed) void queryClient.invalidateQueries({ queryKey: certificatesQueryOptions.queryKey });
    },
    onError: (error) => toast.error(error.message),
  });

  const enrollment = enrollments.find((item) => item.course_id === course.id);
  if (!enrollment) return <Navigate to="/courses/$courseId" params={{ courseId: course.id }} replace />;
  const total = course.lessons.length;
  const completed = completedLessonCount(enrollment, total);
  const unlocked = isCapstoneUnlocked(completed, total);
  const certified = certificates.some((item) => item.course_id === course.id);

  return (
    <LearnFrame portal>
      <div className="learn-player">
        <div className="site-container">
          <Link to="/courses/$courseId" params={{ courseId: course.id }} className="learn-back"><ArrowLeft aria-hidden="true" /> {course.title}</Link>
          <p className="learn-player__count">Final project · {languageLabels[capstone.language]}</p>
          <h1 className="site-display project-title">{capstone.title}</h1>
          <p className="learn-player__summary">{capstone.brief}</p>

          {!unlocked ? (
            <div className="project-locked">
              <Lock aria-hidden="true" />
              <p>The final project opens when you finish all {total} lessons. You have completed {completed}.</p>
              <Button asChild><Link to="/learn/$courseId/$lesson" params={{ courseId: course.id, lesson: String(Math.min(completed + 1, total)) }}>Continue lessons <ArrowRight aria-hidden="true" /></Link></Button>
            </div>
          ) : (
            <>
              {certified && (
                <div className="project-passed" role="status">
                  <Award aria-hidden="true" />
                  <p><strong>Project passed.</strong> Your certificate is ready.</p>
                  <Button asChild><Link to="/certificate/$courseId" params={{ courseId: course.id }}>View certificate <ArrowRight aria-hidden="true" /></Link></Button>
                </div>
              )}
              <section className="learn-notes" aria-labelledby="requirements-title">
                <h2 id="requirements-title">What your project must do</h2>
                <ol className="project-requirements">
                  {capstone.requirements.map((requirement, index) => {
                    const result = review?.requirements[index];
                    const Icon = !result ? Circle : result.met ? CheckCircle2 : XCircle;
                    return (
                      <li key={requirement} className={!result ? undefined : result.met ? "is-met" : "is-missing"}>
                        <Icon aria-hidden="true" />
                        <span>{requirement}{result && <small>{result.met ? "Met" : "Not yet"} — {result.note}</small>}</span>
                      </li>
                    );
                  })}
                </ol>
                {review && <p className="project-summary" role="status"><strong>{review.passed ? "Passed." : "Not passed yet."}</strong> {review.summary}</p>}
              </section>

              <CodeWorkbench language={capstone.language} code={code} onChange={setCode} onReset={() => setCode(capstone.starterCode)} />
              <div className="project-submit">
                <p>Run your code until it works, then submit it. The AI checks it against every requirement; you can submit again as often as you need.</p>
                <Button size="lg" disabled={check.isPending || !code.trim()} onClick={() => check.mutate()}>{check.isPending ? "Checking your project…" : certified ? "Check again" : "Submit for checking"}</Button>
              </div>
            </>
          )}
        </div>
      </div>
    </LearnFrame>
  );
}

export function CertificatePage({ course }: { course: Course }) {
  const { data: certificates } = useSuspenseQuery(certificatesQueryOptions);
  const { data: learner } = useQuery(sessionQueryOptions);
  const certificate = certificates.find((item) => item.course_id === course.id);

  if (!certificate) {
    return (
      <LearnFrame portal>
        <div className="learn-empty">
          <Lock aria-hidden="true" />
          <h1 className="site-display">This certificate isn't unlocked yet.</h1>
          <p>Finish every lesson and pass the final project to earn it.</p>
          <Button asChild><Link to="/learn/$courseId/project" params={{ courseId: course.id }}>Go to the final project</Link></Button>
        </div>
      </LearnFrame>
    );
  }

  return (
    <LearnFrame portal>
      <div className="certificate-page">
        <div className="certificate-page__actions">
          <Link to="/dashboard" className="learn-back"><ArrowLeft aria-hidden="true" /> My learning</Link>
          <Button onClick={() => window.print()}><Printer aria-hidden="true" /> Print or save as PDF</Button>
        </div>
        <article className="certificate" aria-label={`Certificate for ${course.title}`}>
          <img src={neuraLogo.url} alt="NEURA" />
          <p className="certificate__kicker">Certificate of completion</p>
          <p className="certificate__line">This certifies that</p>
          <h1>{learner?.name ?? "Learner"}</h1>
          <p className="certificate__line">has completed every lesson and passed the final project of</p>
          <h2>{course.title}</h2>
          <p className="certificate__project">Final project: {course.capstone.title}</p>
          <dl>
            <div><dt>Date issued</dt><dd>{format(new Date(certificate.issued_at), "d MMMM yyyy")}</dd></div>
            <div><dt>Certificate ID</dt><dd>{certificate.id.slice(0, 8).toUpperCase()}</dd></div>
          </dl>
        </article>
      </div>
    </LearnFrame>
  );
}
