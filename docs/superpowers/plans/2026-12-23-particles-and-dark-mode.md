# Particles and Dark Mode Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the drifting squares and graph paper with a light particle canvas, and give the site a light and a dark mode with a header switch.

**Architecture:** Colour tokens in `app/globals.css` become `light-dark()` pairs; `color-scheme` on `:root` is `light dark` by default and forced by `html[data-theme]`. A small client button sets the attribute and stores it; a tiny inline script applies the stored value before paint. A client canvas component in the layout draws the dots, with its maths in a pure module that is unit-tested.

**Tech Stack:** Next.js 16 App Router, React 19, TypeScript strict, plain CSS (`light-dark()`, `color-scheme`), Canvas 2D, `node --test`, e2e (web), pnpm.

**Spec:** `docs/superpowers/specs/2026-12-23-particles-and-dark-mode-design.md`

## Global Constraints

- Logo, `--blue` #2e38ff and `--grey` #4a4a4a do not change. The hero stand and admission band stay blue in both modes. The header and footer stay white in dark mode.
- Text contrast 4.5:1 or better in both modes; icons and focus rings 3:1 or better.
- Dots: 250 to 1,500 by screen area, about 30 frames a second, paused when the tab is hidden, drawn once and still under `prefers-reduced-motion: reduce`.
- No new dependency, no WebGL. Files under 300 lines. pnpm only. No git write commands until the owner says so.
- Read `node_modules/next/dist/docs/` before using a Next.js API for the inline script.
- Dev server: port 3210. e2e: `APP_URL=http://localhost:3210 pnpm run test:e2e`.

## Review Focus

1. A visitor who chose dark reloads the page: no flash of light mode. (Task 2, step 4.)
2. A visitor with the device in dark mode and no stored choice: dark on first paint, button shows the right state. (Task 2, step 4.)
3. Storage blocked (private mode): the button still switches for the session, no error. (Task 2, step 3.)
4. Text over dots in dark mode on a phone: body text stays readable. (Task 3, step 4.)
5. A background tab or a long visit: the canvas stops drawing when hidden and does not leak listeners across page changes. (Task 3, step 3.)

---

### Task 1: Tokens for two modes

**Files:**
- Modify: `app/globals.css`, `app/[lang]/sections.css`, `app/[lang]/hero.css`, `app/[lang]/work/*.css` as needed
- Delete: `app/[lang]/parallax.css` and its imports in `app/[lang]/page.tsx` and `app/[lang]/work/[slug]/page.tsx`

**Interfaces:**
- Produces tokens: `--paper`, `--ink`, `--muted`, `--rule` as `light-dark()` pairs; new `--accent` (`light-dark(var(--blue), <lighter blue>)`) for blue used as text, icon or outline; new `--dot` for the particle colour. `--blue`, `--blue-deep`, `--grey`, `--pale` unchanged. `--grid` removed with the graph paper.
- Produces: `:root { color-scheme: light dark }`, `:root[data-theme="light"] { color-scheme: light }`, `:root[data-theme="dark"] { color-scheme: dark }`, `.site-header, .site-footer { color-scheme: light }`.

- [ ] **Step 1: Convert the tokens** and remove the body graph-paper background and `parallax.css`.
- [ ] **Step 2: Replace `var(--blue)` with `var(--accent)`** where blue is a foreground on the page ground: focus outline, fold-row plus and hover, link hover. Leave fields, buttons, markers and everything inside `.admission`.
- [ ] **Step 3: Verify in the browser** with `data-theme="dark"` set by hand on `/th` and an article page: no dark-on-dark or light-on-light text; header and footer white; computed contrast of body text, muted text and `--accent` on `--paper` at or above 4.5:1.
- [ ] **Step 4: Run** `pnpm run check`. Expected: PASS.

### Task 2: Mode button

**Files:**
- Create: `app/[lang]/theme-switch.tsx`
- Modify: `app/[lang]/layout.tsx`, `app/globals.css`, `app/[lang]/dictionaries/th.ts`, `app/[lang]/dictionaries/en.ts`
- Test: `tests/web.e2e.ts`

**Interfaces:**
- Produces: `ThemeSwitch({ label }: { label: string }): JSX.Element`, a client `<button type="button" className="theme" aria-label={label} aria-pressed={dark}>`. On click it sets `document.documentElement.dataset.theme` to `"dark"` or `"light"` and writes the same value to `localStorage["theme"]` inside `try/catch`.
- Produces: an inline script in the document head that reads `localStorage["theme"]` and, when it is `"light"` or `"dark"`, sets `data-theme` before first paint.
- Dictionary: `nav.theme` ("สลับโหมดสว่างและมืด" / "Switch between light and dark mode").

- [ ] **Step 1: Write the failing e2e test:** open `/th`, click the button with that label, expect `html[data-theme="dark"]` to exist; reload, expect it still to exist.
- [ ] **Step 2: Run** the e2e tests. Expected: the new test FAILS.
- [ ] **Step 3: Build the button and the inline script.** The button's icon is an authored SVG in `currentColor`. Initial pressed state is read on mount from the attribute, else from `matchMedia("(prefers-color-scheme: dark)")`.
- [ ] **Step 4: Verify in the browser:** stored dark plus reload shows dark at first paint (screenshot right after navigation); with emulated `colorScheme: dark` and no stored value the page is dark and the button is pressed; no hydration warning in the console.
- [ ] **Step 5: Run** `pnpm run check` and the e2e tests. Expected: PASS.

### Task 3: Particle canvas

**Files:**
- Create: `app/[lang]/particle-field.ts`, `app/[lang]/particles.tsx`
- Modify: `app/[lang]/layout.tsx`, `app/globals.css`
- Test: `test/particle-field.test.ts`

**Interfaces:**
- Produces, from `particle-field.ts`:
  - `particleCount(width: number, height: number): number`: `width * height / 1000`, rounded, clamped to 250..1500.
  - `interface Particle { x: number; y: number; r: number; a: number; vx: number; vy: number }` with `x`, `y` as fractions 0..1 of the canvas, `r` in CSS px, `a` opacity.
  - `makeParticles(count: number, random: () => number): Particle[]`: `x` biased toward 0 and 1, `r` in 0.6..1.8, `a` in 0.15..0.7, slow velocities.
  - `step(p: Particle, dt: number): void`: moves by velocity and wraps into 0..1.
- Produces: `Particles(): JSX.Element`, a client `<canvas className="particles" aria-hidden="true">` fixed behind the content.

- [ ] **Step 1: Write the failing tests** in `test/particle-field.test.ts`:
  - `particleCount(375, 812)` is 305; `particleCount(100, 100)` is 250; `particleCount(3000, 2000)` is 1500.
  - With a seeded generator, `makeParticles(1000, rand)` returns 1000 particles, all with `x`, `y` in 0..1, `r` in 0.6..1.8, `a` in 0.15..0.7, and more than half with `x < 0.25 || x > 0.75`.
  - `step` on a particle at `x = 0.999` with positive `vx` and a large `dt` leaves `x` in 0..1.
- [ ] **Step 2: Run** `pnpm test`. Expected: FAIL (module not found).
- [ ] **Step 3: Build the module and the component.** The component sizes the canvas to the viewport with the device pixel ratio capped at 2, reads `--dot` from the root's computed style, redraws on resize and when the mode changes (attribute change or `prefers-color-scheme` change), throttles to about 30 frames a second, stops on `visibilitychange` when hidden, draws once without animating under reduced motion, and removes every listener on unmount.
- [ ] **Step 4: Verify in the browser** in both modes at 375px and 1440px on `/th` and an article page: dots visible but quiet, text readable, no sideways scroll, no console errors; with reduced motion two screenshots a second apart are identical; a rough frame-cost check (time spent in the draw loop per second).
- [ ] **Step 5: Run** `pnpm run check`. Expected: PASS.

### Task 4: Whole check and docs

- [ ] **Step 1: Run** `pnpm run check`, `pnpm run build`, the e2e tests.
- [ ] **Step 2: Update `DESIGN.md`** (page ground, dark values, particle layer, mode button; remove the drifting cards and the "no dark theme" line) and record the decision in the Project Brain. Run `trail check`.
- [ ] **Step 3: Final code review** by a fresh reviewer, then report.
