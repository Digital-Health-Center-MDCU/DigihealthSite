"use client";

import type { JSX } from "react";
import { useEffect, useRef } from "react";
import {
  makeParticles,
  type Particle,
  particleCount,
  step,
} from "./particle-field";

// About 30 frames a second is plenty for a slow drift. Just under two 60Hz frames, so rounding never waits for a third.
const FRAME = 1000 / 30 - 4;

/** The page background: a slow field of small dots behind the content. Decoration only. */
export function Particles(): JSX.Element {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const scheme = matchMedia("(prefers-color-scheme: dark)");
    let dots: Particle[] = [];
    let width = 0;
    let height = 0;
    let frame = 0;
    let last = 0;
    // The canvas's own text colour is --dot, already resolved for the current mode.
    let color = getComputedStyle(canvas).color;

    const draw = (): void => {
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = color;
      for (const d of dots) {
        ctx.globalAlpha = d.a;
        ctx.beginPath();
        ctx.arc(d.x * width, d.y * height, d.r, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const size = (): void => {
      // A resize that leaves the canvas as it was (a phone's address bar) must not clear it.
      if (canvas.clientWidth === width && canvas.clientHeight === height)
        return;
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      // Keep the dots already on screen; only add or drop the difference.
      const count = particleCount(width, height);
      dots =
        count <= dots.length
          ? dots.slice(0, count)
          : dots.concat(makeParticles(count - dots.length, Math.random));
      draw();
    };

    const tick = (now: number): void => {
      frame = requestAnimationFrame(tick);
      if (now - last < FRAME) return;
      const dt = Math.min(now - last, 100) / 1000; // no jump after a pause
      last = now;
      for (const d of dots) step(d, dt);
      draw();
    };

    // Runs only while the tab is visible and the visitor has not turned motion off.
    const run = (): void => {
      cancelAnimationFrame(frame);
      if (document.hidden || motion.matches) return;
      last = performance.now();
      frame = requestAnimationFrame(tick);
    };

    // Read on a mode change only, not on every frame.
    const recolor = (): void => {
      color = getComputedStyle(canvas).color;
      draw();
    };

    size();
    run();
    const themed = new MutationObserver(recolor);
    themed.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });
    window.addEventListener("resize", size);
    document.addEventListener("visibilitychange", run);
    motion.addEventListener("change", run);
    scheme.addEventListener("change", recolor);
    return () => {
      cancelAnimationFrame(frame);
      themed.disconnect();
      window.removeEventListener("resize", size);
      document.removeEventListener("visibilitychange", run);
      motion.removeEventListener("change", run);
      scheme.removeEventListener("change", recolor);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="particles"
      aria-hidden="true"
      tabIndex={-1}
    />
  );
}
