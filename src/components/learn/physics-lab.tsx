import { Pause, Play, RotateCcw } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";

export default function PhysicsLab() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [gravity, setGravity] = useState(1);
  const [bounce, setBounce] = useState(0.7);
  const [running, setRunning] = useState(false);
  const runningRef = useRef(false);
  useEffect(() => { runningRef.current = running; }, [running]);
  const [reset, setReset] = useState(0);
  const [height, setHeight] = useState(0);
  const [error, setError] = useState("");
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    let cancelled = false;
    let frame = 0;
    let cleanup = () => {};
    void import("matter-js").then(({ default: Matter }) => {
      if (cancelled) return;
      const context = canvas.getContext("2d");
      if (!context) return;
      const engine = Matter.Engine.create();
      engine.gravity.y = gravity;
      const ball = Matter.Bodies.circle(180, 45, 18, { restitution: bounce, frictionAir: 0, friction: 0 });
      const floor = Matter.Bodies.rectangle(300, 290, 620, 20, { isStatic: true });
      Matter.Composite.add(engine.world, [ball, floor]);
      const css = getComputedStyle(canvas);
      // Convert themed colors through a DOM element because canvas support for oklch varies.
      const color = (token: string) => {
        const probe = document.createElement("span");
        probe.style.color = `var(${token})`; canvas.parentElement?.append(probe);
        const resolved = getComputedStyle(probe).color; probe.remove(); return resolved;
      };
      const ballColor = color("--site-orange");
      const floorColor = color("--site-cyan");
      let previous = 0;
      let elapsed = 0;
      const draw = (now: number) => {
        if (cancelled) return;
        const delta = previous ? Math.min(now - previous, 1000 / 60) : 1000 / 60;
        previous = now;
        if (runningRef.current) Matter.Engine.update(engine, delta);
        context.clearRect(0, 0, 600, 300);
        context.fillStyle = css.backgroundColor;
        context.fillRect(0, 0, 600, 300);
        context.fillStyle = floorColor; context.fillRect(0, 280, 600, 20);
        context.fillStyle = ballColor; context.beginPath(); context.arc(ball.position.x, ball.position.y, 18, 0, Math.PI * 2); context.fill();
        elapsed += delta;
        if (elapsed >= 200) { setHeight(Math.max(0, Math.round(280 - ball.position.y - 18))); elapsed = 0; }
        frame = requestAnimationFrame(draw);
      };
      frame = requestAnimationFrame(draw);
      cleanup = () => { cancelAnimationFrame(frame); Matter.Engine.clear(engine); Matter.Composite.clear(engine.world, false); };
    }).catch(() => setError("The physics experiment could not load. Please refresh and try again."));
    return () => { cancelled = true; cancelAnimationFrame(frame); cleanup(); };
  }, [gravity, bounce, reset]);
  return <div>
    <h3>Gravity & collisions</h3>
    <div className="lab-controls">
      <label>Gravity scale · {gravity.toFixed(1)}<input aria-label="Gravity scale" type="range" min="0" max="2" step="0.1" value={gravity} onChange={(event) => setGravity(Number(event.target.value))} /></label>
      <label>Restitution · {bounce.toFixed(1)}<input aria-label="Restitution" type="range" min="0" max="1" step="0.1" value={bounce} onChange={(event) => setBounce(Number(event.target.value))} /></label>
    </div>
    <canvas ref={canvasRef} width="600" height="300" className="lab-physics" aria-label="Ball falling and bouncing on a floor" />
    <div className="lab-actions"><Button onClick={() => setRunning((current) => !current)}>{running ? <Pause /> : <Play />}{running ? "Pause" : "Start"}</Button><Button variant="outline" onClick={() => { setRunning(false); setReset((current) => current + 1); }}><RotateCcw />Reset</Button></div>
    <p className="lab-feedback" role="status">{error || `Height above floor: ${height} simulation units · ${running ? "Running" : "Paused"}`}</p>
    <p className="lab-hint">Experiment: compare restitution 0 with 0.9. A higher restitution keeps more motion after a collision. Changing settings restarts the drop.</p>
  </div>;
}