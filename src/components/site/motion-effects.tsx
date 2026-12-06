import { useEffect } from "react";

// Delegation also covers cards mounted by navigation or a design change.
const cards = ".platform-info-card, .platform-tech-card, .showcase-card, .learn-card, .pa-card, .sf-card, .bt-cohort, .bt-mentor";

export function MotionEffects() {
  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const pointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    let active: HTMLElement | null = null;
    let frame = 0;
    let x = 0;
    let y = 0;
    const clear = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      active?.removeAttribute("data-motion-active");
      active = null;
    };
    const paint = () => {
      frame = 0;
      if (!active) return;
      const rect = active.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const horizontal = Math.max(0, Math.min(1, (x - rect.left) / rect.width));
      const vertical = Math.max(0, Math.min(1, (y - rect.top) / rect.height));
      active.style.setProperty("--motion-x", `${horizontal * 100}%`);
      active.style.setProperty("--motion-y", `${vertical * 100}%`);
      active.style.setProperty("--motion-rx", `${(0.5 - vertical) * 3}deg`);
      active.style.setProperty("--motion-ry", `${(horizontal - 0.5) * 3}deg`);
      active.setAttribute("data-motion-active", "");
    };
    const move = (event: PointerEvent) => {
      if (preference.matches || !pointer.matches || event.pointerType === "touch") return;
      const next = event.target instanceof Element ? event.target.closest<HTMLElement>(cards) : null;
      if (next !== active) { clear(); active = next; }
      if (!active) return;
      x = event.clientX;
      y = event.clientY;
      if (!frame) frame = requestAnimationFrame(paint);
    };
    document.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", clear);
    window.addEventListener("blur", clear);
    window.addEventListener("scroll", clear, { passive: true });
    preference.addEventListener("change", clear);
    return () => {
      clear();
      document.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", clear);
      window.removeEventListener("blur", clear);
      window.removeEventListener("scroll", clear);
      preference.removeEventListener("change", clear);
    };
  }, []);
  return null;
}