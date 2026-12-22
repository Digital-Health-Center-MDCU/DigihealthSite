"use client";

import type { JSX } from "react";
import { useLayoutEffect } from "react";

const KEY = "theme";

const script = `try{var t=localStorage.getItem("${KEY}");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch(e){}`;

/** Applies a stored choice before first paint, so it never flashes the other mode. */
export function ThemeScript(): JSX.Element {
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

function stored(): string | null {
  try {
    const value = localStorage.getItem(KEY);
    return value === "light" || value === "dark" ? value : null;
  } catch {
    return null; // storage blocked: the page just follows the device
  }
}

function apply(theme: string | null): void {
  if (theme) document.documentElement.dataset.theme = theme;
  else delete document.documentElement.dataset.theme;
}

/** Light and dark button. No choice stored means the page follows the device setting. */
export function ThemeSwitch({
  toDark,
  toLight,
}: {
  toDark: string;
  toLight: string;
}): JSX.Element {
  useLayoutEffect(() => {
    // React clears the attribute on the dev remount; put it back. Nothing stored: leave what is there.
    const saved = stored();
    if (saved) apply(saved);
    const sync = (event: StorageEvent): void => {
      // Changed in another tab; a null key means the whole storage was cleared.
      if (event.key === KEY || event.key === null) apply(stored());
    };
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, []);

  const toggle = (): void => {
    const system = matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
    const shown = document.documentElement.dataset.theme ?? system;
    const next = shown === "dark" ? "light" : "dark";
    // Going back to what the device asks for clears the choice, so the page follows the device again.
    const choice = next === system ? null : next;
    // A slow cross-fade where the browser can do it and the visitor allows motion; an instant switch otherwise.
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (document.startViewTransition && !still) {
      document.startViewTransition(() => apply(choice));
    } else {
      apply(choice);
    }
    try {
      if (choice) localStorage.setItem(KEY, choice);
      else localStorage.removeItem(KEY);
    } catch {
      // storage blocked: the switch still works until the page is closed
    }
  };

  // Both labels are in the markup; theme.css shows the one for the current mode.
  return (
    <button type="button" className="theme" onClick={toggle}>
      <span className="to-dark">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5Z" />
        </svg>
        <span className="sr-only">{toDark}</span>
      </span>
      <span className="to-light">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9 7 7M17 17l2.1 2.1M4.9 19.1 7 17M17 7l2.1-2.1" />
        </svg>
        <span className="sr-only">{toLight}</span>
      </span>
    </button>
  );
}
