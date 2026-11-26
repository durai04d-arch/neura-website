import { useEffect, useState } from "react";

/** Google AI Studio-style opening: ambient glow, particle wave and a typed "neura" with a pulsing cursor. Shown once per browser session. */
export function IntroSplash() {
  const [phase, setPhase] = useState<"hidden" | "show" | "leave">("hidden");
  const [typed, setTyped] = useState("");

  useEffect(() => {
    if (sessionStorage.getItem("neura-intro")) return;
    sessionStorage.setItem("neura-intro", "1");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setPhase("show");
    const word = "neura";
    const timers: number[] = [];
    if (reduce) setTyped(word);
    else word.split("").forEach((_, i) => timers.push(window.setTimeout(() => setTyped(word.slice(0, i + 1)), 500 + i * 160)));
    timers.push(window.setTimeout(() => setPhase("leave"), reduce ? 900 : 2400));
    timers.push(window.setTimeout(() => setPhase("hidden"), reduce ? 1300 : 3100));
    return () => timers.forEach(clearTimeout);
  }, []);

  if (phase === "hidden") return null;
  return (
    <div className={`intro-splash${phase === "leave" ? " is-leaving" : ""}`} aria-hidden="true" onClick={() => setPhase("hidden")}>
      <div className="intro-glow" />
      <div className="intro-wave">
        {Array.from({ length: 28 }, (_, i) => (
          <span key={i} style={{ animationDelay: `${i * 0.06}s`, left: `${(i / 27) * 100}%` }} />
        ))}
      </div>
      <div className="intro-word">
        {typed}
        <i className="intro-cursor" />
      </div>
    </div>
  );
}
