"use client";

import { type JSX, useCallback, useEffect, useRef, useState } from "react";
import { type Caption, captionsAt } from "../../video/film.ts";
import { SECONDS } from "../../video/script.ts";
import type { Film } from "./film-scene";

interface ProgramFilmProps {
  label: string;
  playLabel: string;
  pauseLabel: string;
  replayLabel: string;
}

/** `failed` is a browser that cannot draw 3D: the frame then shows the film's last words, still. */
type Status = "loading" | "idle" | "playing" | "paused" | "ended" | "failed";

/** The second shown before play is pressed: the points drawn up into a heartbeat. */
const POSTER = 5;

/** The program film: points of light in 3D, drawn live in the page. It waits for play and never loops. */
export function ProgramFilm({
  label,
  playLabel,
  pauseLabel,
  replayLabel,
}: ProgramFilmProps): JSX.Element {
  const boxRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const filmRef = useRef<Film | null>(null);
  /** The second on screen. */
  const timeRef = useRef(POSTER);
  /** The next frame of a playing film, so a jump can call it off before it draws over the jump. */
  const frameRef = useRef(0);
  const [status, setStatus] = useState<Status>("loading");
  const [words, setWords] = useState<Caption[]>([]);

  const show = useCallback((t: number): void => {
    timeRef.current = t;
    filmRef.current?.draw(t);
    setWords((before) => {
      const next = captionsAt(t);
      const same =
        next.length === before.length && next.every((c, i) => c === before[i]);
      return same ? before : next;
    });
  }, []);

  useEffect(() => {
    const box = boxRef.current;
    const canvas = canvasRef.current;
    if (!box || !canvas) return;
    let gone = false;
    const load = async (): Promise<void> => {
      try {
        // three.js is only fetched here, when the film is about to be seen.
        const { createFilm } = await import("./film-scene");
        const film = await createFilm(canvas);
        if (gone) return film.dispose();
        filmRef.current = film;
        film.resize();
        show(POSTER);
        setStatus("idle");
      } catch {
        if (gone) return;
        show(SECONDS);
        setStatus("failed");
      }
    };
    const near = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        near.disconnect();
        load();
      },
      { rootMargin: "400px" },
    );
    near.observe(box);
    const pause = (): void =>
      setStatus((now) => (now === "playing" ? "paused" : now));
    // A film nobody is looking at stops, so it never runs on behind the page.
    const away = new IntersectionObserver((entries) => {
      if (!entries[entries.length - 1].isIntersecting) pause();
    });
    away.observe(box);
    const onHide = (): void => {
      if (document.hidden) pause();
    };
    document.addEventListener("visibilitychange", onHide);
    const resize = new ResizeObserver(() => {
      filmRef.current?.resize();
      filmRef.current?.draw(timeRef.current);
    });
    resize.observe(canvas);
    // A phone can take the 3D picture away while the page is in the background; a still film must be drawn again.
    const redraw = (): void => filmRef.current?.draw(timeRef.current);
    canvas.addEventListener("webglcontextrestored", redraw);
    // For the browser tests: jump to a second without waiting for it.
    const seek = (event: Event): void => {
      const t = Number((event as CustomEvent<number>).detail) || 0;
      cancelAnimationFrame(frameRef.current);
      show(Math.min(SECONDS, Math.max(0, t)));
      setStatus((now) =>
        now === "loading" || now === "failed"
          ? now
          : t >= SECONDS
            ? "ended"
            : "paused",
      );
    };
    box.addEventListener("film:seek", seek);
    return () => {
      gone = true;
      near.disconnect();
      away.disconnect();
      resize.disconnect();
      document.removeEventListener("visibilitychange", onHide);
      box.removeEventListener("film:seek", seek);
      canvas.removeEventListener("webglcontextrestored", redraw);
      filmRef.current?.dispose();
      filmRef.current = null;
    };
  }, [show]);

  useEffect(() => {
    if (status !== "playing") return;
    const start = performance.now() - timeRef.current * 1000;
    const tick = (now: number): void => {
      const t = Math.min(SECONDS, (now - start) / 1000);
      show(t);
      if (t >= SECONDS) setStatus("ended");
      else frameRef.current = requestAnimationFrame(tick);
    };
    frameRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameRef.current);
  }, [status, show]);

  const playing = status === "playing";
  const toggle = (): void => {
    // Only a paused film goes on from where it is; the poster and the end start from the top.
    if (status !== "paused" && !playing) timeRef.current = 0;
    setStatus(playing ? "paused" : "playing");
  };

  return (
    <div className="film" ref={boxRef} data-state={status}>
      {/* biome-ignore lint/a11y/useSemanticElements: a fieldset is for form fields; this groups a picture and its one button. */}
      <div className="film-frame" role="group" aria-label={label}>
        <canvas ref={canvasRef} />
        {status !== "loading" && status !== "failed" && (
          // One button for play, pause and replay, so the keyboard focus stays on it. It is large only before the first play.
          <button
            type="button"
            className={
              status === "idle" ? "film-play" : "pin pin-button film-corner"
            }
            onClick={toggle}
          >
            {playing
              ? pauseLabel
              : status === "ended"
                ? replayLabel
                : playLabel}
          </button>
        )}
      </div>
      <div className="film-words" lang="en">
        {words.map((caption) =>
          caption.role === "cta" ? (
            <a key={caption.text} className="btn" href="#admission">
              {caption.text}
            </a>
          ) : (
            <p key={caption.text} className={`film-${caption.role}`}>
              {caption.text}
            </p>
          ),
        )}
      </div>
    </div>
  );
}
