"use client";

import type { LoadedClayzo } from "@clayzo/animation/bundle";
import type { ClayzoPlayer } from "@clayzo/webgl-player/react";
import type { JSX } from "react";
import { useEffect, useRef, useState } from "react";
import { basePath } from "../base-path";

const KEY = "intro";
/** The animation's length: 1200 ticks at 240 a second (`intro/document.ts`). */
const LENGTH = 5000;
/** A visitor waits this long for the animation after the cover appears, then gets the site. */
const PATIENCE = 2000;
/** The cover's fade in `intro.css`. */
const FADE = 400;

// The script owns the cover from start to end, so the cover lifts even when the rest of the site's scripts never load.
// It writes to storage before raising the cover: a browser that cannot remember the visit gets no intro at all.
const script = `try{var s=localStorage,r=document.documentElement;if(!s.getItem("${KEY}")){if(matchMedia("(prefers-reduced-motion: reduce)").matches)s.setItem("${KEY}","seen");else{s.setItem("${KEY}","");r.dataset.intro="";var d=0,v=["keydown","pointerdown","wheel","touchmove"],e=function(){if(d)return;d=1;try{s.setItem("${KEY}","seen")}catch(x){}v.forEach(function(n){removeEventListener(n,e)});r.dataset.intro="out";setTimeout(function(){delete r.dataset.intro;try{var h=location.hash&&document.getElementById(decodeURIComponent(location.hash.slice(1)));if(h){h.tabIndex=-1;h.focus({preventScroll:true})}}catch(x){}dispatchEvent(new Event("intro:done"))},${FADE})};v.forEach(function(n){addEventListener(n,e,{passive:true})});window.__intro={end:e,wait:setTimeout(e,${PATIENCE})}}}}catch(x){}`;

declare global {
  interface Window {
    /** Set by the inline script while the cover is up: `end` lifts it, `wait` is the timer that gives up on a slow animation. */
    __intro?: { end: () => void; wait: number };
  }
}

/** Decides before first paint whether this visit gets the intro, so neither the cover nor the page flashes. */
export function IntroScript(): JSX.Element {
  // The type differs on the client so React does not warn about a script it would never run there.
  return (
    <script
      type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
      suppressHydrationWarning
      // biome-ignore lint/security/noDangerouslySetInnerHtml: a fixed string of our own, no visitor input
      dangerouslySetInnerHTML={{ __html: script }}
    />
  );
}

/** The card-stunt intro a first-time visitor sees over the page. Hidden unless the script above asked for it. */
export function Intro({ skip }: { skip: string }): JSX.Element {
  const [stage, setStage] = useState<{
    Player: typeof ClayzoPlayer;
    bundle: LoadedClayzo;
  } | null>(null);
  const button = useRef<HTMLButtonElement>(null);
  const ready = useRef<() => void>(() => {});

  useEffect(() => {
    const intro = window.__intro;
    if (!intro || document.documentElement.dataset.intro !== "") return;
    // Aborting stops the download when the visitor skips or the page goes away, and marks this run as over.
    const controller = new AbortController();
    const { signal } = controller;
    const leave = (): void => {
      controller.abort();
      setStage(null);
    };
    window.addEventListener("intro:done", leave);
    ready.current = () => {
      ready.current = () => {};
      clearTimeout(intro.wait);
      // Not cleared on unmount: the cover must lift even if this component goes away first.
      window.setTimeout(intro.end, LENGTH);
    };
    button.current?.focus();

    Promise.all([
      import("@clayzo/webgl-player/react"),
      import("@clayzo/animation/bundle"),
      fetch(`${basePath}/intro.clayzo`, { signal }),
    ])
      .then(async ([player, { readClayzoBundle }, response]) => {
        if (!response.ok) throw new Error(`intro: ${response.status}`);
        const bundle = await readClayzoBundle(
          new Uint8Array(await response.arrayBuffer()),
        );
        if (!signal.aborted) setStage({ Player: player.ClayzoPlayer, bundle });
      })
      // Any failure opens the site: the intro must never stand between a visitor and the page.
      // An abort is not a failure: the cover is already lifting, or a remount is about to try again.
      .catch(() => {
        if (!signal.aborted) intro.end();
      });

    return () => {
      controller.abort();
      window.removeEventListener("intro:done", leave);
    };
  }, []);

  return (
    <div className="intro">
      {stage && (
        <stage.Player
          className="intro-stage"
          document={stage.bundle.document}
          options={{ loaders: stage.bundle, loop: false }}
          reducedMotion="ignore"
          decorative
          onReady={() => ready.current()}
          onPlayerError={() => window.__intro?.end()}
        />
      )}
      <button
        ref={button}
        type="button"
        className="intro-skip"
        onClick={() => window.__intro?.end()}
      >
        {skip}
      </button>
    </div>
  );
}
