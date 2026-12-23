"use client";

import { type JSX, useEffect, useRef, useState } from "react";
import {
  CHANGE_MS,
  CUES,
  cueAt,
  faceAt,
  type Mask,
  maskFromAlpha,
  type StandLayout,
  standLayout,
  turnAt,
} from "./stand-grid";

interface CardStandProps {
  /** Each phrase as one or two short lines; narrow stands stack them. */
  phrases: string[][];
  label: string;
  pauseLabel: string;
  playLabel: string;
}

const SCALE = 4;
const HOLD_MS = 3000;

/** Draw a phrase in the page's own typeface and read back which cards it covers. */
function rasterise(lines: string[], layout: StandLayout, family: string): Mask {
  const width = layout.cols * SCALE;
  const height = layout.rows * SCALE;
  // The stand has no size while its page is leaving (a language switch); reading an empty bitmap throws.
  if (!width || !height) return [];
  const scratch = document.createElement("canvas");
  scratch.width = width;
  scratch.height = height;
  const ctx = scratch.getContext("2d", { willReadFrequently: true });
  if (!ctx) return [];
  const text = layout.lines === 1 ? [lines.join(" ")] : lines;
  ctx.font = `700 100px ${family}`;
  const sizes = text.map((line) => ctx.measureText(line));
  const widest = Math.max(...sizes.map((m) => m.width));
  const tallest = Math.max(
    ...sizes.map((m) => m.actualBoundingBoxAscent + m.actualBoundingBoxDescent),
  );
  // Lines stack as one centred block, so two lines read as one phrase.
  const lead = 1.2;
  const block = tallest * (1 + (text.length - 1) * lead);
  const px = 100 * Math.min((width * 0.86) / widest, (height * 0.76) / block);
  const ink = (tallest * px) / 100;
  const top = (height - (block * px) / 100) / 2;
  ctx.font = `700 ${px}px ${family}`;
  ctx.textAlign = "center";
  ctx.fillStyle = "#000";
  text.forEach((line, i) => {
    const m = ctx.measureText(line);
    const own = m.actualBoundingBoxAscent + m.actualBoundingBoxDescent;
    const y = top + i * ink * lead + (ink - own) / 2;
    ctx.fillText(line, width / 2, y + m.actualBoundingBoxAscent);
  });
  const rgba = ctx.getImageData(0, 0, width, height).data;
  const alpha = new Uint8Array(width * height);
  for (let i = 0; i < alpha.length; i++) alpha[i] = rgba[i * 4 + 3];
  return maskFromAlpha(alpha, layout.cols, layout.rows, SCALE);
}

/** The card-stunt stand: a field of flip cards that spells the offer one phrase at a time. */
export function CardStand({
  phrases,
  label,
  pauseLabel,
  playLabel,
}: CardStandProps): JSX.Element {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pausedRef = useRef(false);
  const kickRef = useRef<() => void>(() => {});
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [animated, setAnimated] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    const box = canvas?.parentElement;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !box || !ctx) return;
    const style = getComputedStyle(canvas);
    const colour = (name: string): string =>
      style.getPropertyValue(name).trim();
    const colours = {
      lit: "#fff",
      field: colour("--blue"),
      stray: colour("--pale"),
      seat: colour("--grey"),
    };
    const seam = colour("--blue-deep");
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let reduced = motion.matches;
    setAnimated(!reduced);

    const measure = (): StandLayout => {
      const cell = Number.parseFloat(style.getPropertyValue("--card")) || 8;
      const lines = style.getPropertyValue("--lines").trim() === "2" ? 2 : 1;
      return standLayout(box.clientWidth, box.clientHeight, cell, lines);
    };
    let layout = measure();
    let masks: Mask[] = [];
    let from = -1; // -1: bare seats, before the first phrase
    let to = 0;
    let sweepStart = 0;
    let holdUntil = 0;
    let frame = 0;
    let visible = true;
    let disposed = false;

    /** Paints the stand `elapsed` ms into the change to phrase `to`; Infinity is the settled phrase. */
    const paint = (elapsed: number): void => {
      const { cell, cols, rows } = layout;
      // The seam between cards stays dark, so lit letters still read as separate cards.
      ctx.fillStyle = seam;
      ctx.fillRect(0, 0, cols * cell, rows * cell);
      const current = from < 0 ? null : masks[from];
      const cue = from < 0 ? CUES[0] : CUES[to % CUES.length];
      const size = cell - 1;
      for (let col = 0; col < cols; col++) {
        for (let row = 0; row < rows; row++) {
          const before = faceAt(col, row, current);
          const after = faceAt(col, row, masks[to]);
          // Every card turns on the cue, also one that keeps its colour: the whole stand moves, not only the letters.
          const turn = turnAt(elapsed, cueAt(col, row, cols, rows, cue));
          // A turning card is seen edge-on halfway: it thins to a line, then opens in the new colour.
          const open = turn === 1 ? 1 : Math.abs(Math.cos(turn * Math.PI));
          ctx.globalAlpha = 0.55 + 0.45 * open;
          ctx.fillStyle = colours[turn < 0.5 ? before : after];
          ctx.fillRect(
            col * cell,
            row * cell + (size * (1 - open)) / 2,
            size,
            size * open,
          );
        }
      }
      ctx.globalAlpha = 1;
    };

    const build = (): void => {
      layout = measure();
      const dpr = window.devicePixelRatio || 1;
      canvas.width = layout.cols * layout.cell * dpr;
      canvas.height = layout.rows * layout.cell * dpr;
      // Sized to whole cards, so the bitmap is never squeezed; .stand clips the overhang.
      canvas.style.width = `${layout.cols * layout.cell}px`;
      canvas.style.height = `${layout.rows * layout.cell}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      masks = phrases.map((lines) =>
        rasterise(lines, layout, style.fontFamily),
      );
    };

    const tick = (now: number): void => {
      frame = 0;
      if (disposed) return;
      if (from !== to) {
        if (!sweepStart) sweepStart = now;
        const elapsed = now - sweepStart;
        paint(elapsed);
        if (elapsed >= CHANGE_MS) {
          from = to;
          sweepStart = 0;
          holdUntil = now + HOLD_MS;
          setIndex(to);
        }
      } else if (now >= holdUntil && !pausedRef.current && visible) {
        to = (from + 1) % phrases.length;
      }
      if (from !== to || (!pausedRef.current && visible))
        frame = requestAnimationFrame(tick);
    };
    const kick = (): void => {
      // No masks until the typeface has loaded; the on-screen watcher can call this first.
      // Nor while the intro covers the page: it and the stand never move at the same time.
      if (
        !frame &&
        !reduced &&
        !disposed &&
        masks.length &&
        document.documentElement.dataset.intro === undefined
      )
        frame = requestAnimationFrame(tick);
    };
    kickRef.current = kick;
    window.addEventListener("intro:done", kick);

    const start = (): void => {
      if (disposed) return;
      build();
      if (reduced) {
        cancelAnimationFrame(frame);
        frame = 0;
        to = 0;
        from = 0;
        paint(Number.POSITIVE_INFINITY);
      } else {
        paint(from === to ? Number.POSITIVE_INFINITY : 0);
        kick();
      }
    };

    // Lettering needs the real typeface; a fallback face would draw the wrong letterforms.
    document.fonts
      .load(`700 100px ${style.fontFamily}`, phrases.flat().join(""))
      .then(start, start);

    const resize = new ResizeObserver(() => {
      const next = measure();
      if (
        masks.length &&
        (next.cols !== layout.cols || next.rows !== layout.rows)
      )
        start();
    });
    resize.observe(box);
    const watch = new IntersectionObserver((entries) => {
      visible = entries[entries.length - 1].isIntersecting;
      if (visible) kick();
    });
    watch.observe(box);
    const onMotion = (): void => {
      reduced = motion.matches;
      setAnimated(!reduced);
      if (masks.length) start();
    };
    motion.addEventListener("change", onMotion);

    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      window.removeEventListener("intro:done", kick);
      motion.removeEventListener("change", onMotion);
      resize.disconnect();
      watch.disconnect();
    };
  }, [phrases]);

  const toggle = (): void => {
    pausedRef.current = !paused;
    setPaused(!paused);
    kickRef.current();
  };

  return (
    <div className="stand-wrap">
      <div className="stand" aria-hidden="true">
        <canvas ref={canvasRef} />
      </div>
      <div className="stand-meta">
        <p className="stand-label" aria-hidden="true">
          {label}: {phrases[index].join(" ")}
        </p>
        {animated && (
          <button type="button" className="pin pin-button" onClick={toggle}>
            {paused ? playLabel : pauseLabel}
          </button>
        )}
      </div>
    </div>
  );
}
