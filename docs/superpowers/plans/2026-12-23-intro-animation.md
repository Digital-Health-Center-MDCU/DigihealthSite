# Intro Animation Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** A first-time visitor sees a five-second card-stunt intro over the page (six pictures, then the logo), once per browser, skippable.

**Architecture:** The animation is a Clayzo document authored in TypeScript under `intro/`, packaged once into `public/intro.clayzo` and committed (packaging needs the owner's Clayzo sign-in, so CI never builds it). An inline script in the layout decides before first paint whether the intro plays and sets `data-intro` on `<html>`; CSS shows a blue cover for that attribute; a client component loads the WebGL player only then, plays the document, and removes the cover.

**Tech Stack:** Next.js 16 App Router, React 19, `@clayzo/animation` and `@clayzo/webgl-player` 0.3.28 (already in `package.json`), the `clayzo` CLI 0.3.28 (signed in on the owner's machine), `node --test`, the `e2e` browser test runner.

**Spec:** `docs/superpowers/specs/2026-12-23-intro-animation-design.md`

## Global Constraints

- Colours come from the custom properties in `app/globals.css` (`--blue`, `--pale`, white). In the Clayzo document use the same hex values: blue `#2e38ff`, pale `#dce0ff`, white `#ffffff`.
- Square cards only: no rounded corners, shadows, gradients, words or sound.
- Total length 1200 ticks at 240 ticks per second, 60 fps (4 ticks per frame; every keyframe on that grid). No single card or column move lasts more than 120 ticks (500ms).
- The logo file `public/brand/digihealth-logo.png` is shown unchanged on white. Never recolour it.
- WebGL player only. `@clayzo/canvaskit-player` is never imported by site code.
- The player and `public/intro.clayzo` are fetched only when the intro will play.
- Storage: `localStorage` key `intro`, value `seen`.
- Skip label: English `Skip`, Thai `ข้าม`.
- Before any Clayzo work read `.agents/skills/clayzo-animation-authoring/SKILL.md` and the references it requires; before packaging read `.agents/skills/clayzo-animation-shipping/SKILL.md`. Before touching browser tests read `.claude/skills/e2e/SKILL.md`. Before any UI edit read `.claude/skills/impeccable/reference/craft-floor.md`.
- Git: the owner's rule is no git write without their say. Commit steps run only on the branch the owner approved, and only if they approved commits.
- `pnpm run check` passes at the end of every task.

## Review Focus

1. **Storage blocked or throwing** (private mode, disabled storage): the site opens with no cover. Pinned in Task 3, step 1.
2. **Reduced motion:** no cover, and the visit is marked seen. Pinned in Task 3, step 1.
3. **Animation file missing, player fails, or loading passes 2 seconds:** the cover lifts by itself and the visit is marked seen. Pinned in Task 3, step 7.
4. **Phone portrait:** no picture is cropped. Pinned in Task 1 (safe zone test).
5. **First visit to an anchor address** (an old-site redirect lands on `/th#admission`): after the cover lifts the page is at that section. Pinned in Task 3, step 7.

---

### Task 1: The six pictures

**Files:**
- Create: `intro/pictures.ts`
- Test: `test/intro-pictures.test.ts`

**Interfaces:**
- Produces: `export const GRID = 48` (cards per side); `export const SAFE = { from: 14, to: 33 }` (first and last row and column a picture may use: the central 20 by 20); `export const pictures: readonly { id: "medicine" | "clinical" | "engineering" | "ai" | "data" | "bioinformatics"; rows: readonly string[] }[]` in that order, each `rows` being 48 strings of 48 characters where `#` is a white card, `+` a pale card and `.` a blue card.

- [ ] **Step 1: Write the failing test**

```ts
import assert from "node:assert/strict";
import { test } from "node:test";
import { GRID, pictures, SAFE } from "../intro/pictures.ts";

test("six pictures in the brief's order", () => {
  assert.deepEqual(
    pictures.map((p) => p.id),
    ["medicine", "clinical", "engineering", "ai", "data", "bioinformatics"],
  );
});

test("every picture is a full grid, drawn only inside the safe zone", () => {
  for (const { id, rows } of pictures) {
    assert.equal(rows.length, GRID, id);
    rows.forEach((row, y) => {
      assert.match(row, /^[#+.]{48}$/, `${id} row ${y}`);
      [...row].forEach((cell, x) => {
        const inside = x >= SAFE.from && x <= SAFE.to && y >= SAFE.from && y <= SAFE.to;
        if (!inside) assert.equal(cell, ".", `${id} ${x},${y}`);
      });
    });
    assert.ok(rows.join("").replaceAll(".", "").length >= 40, `${id} is nearly empty`);
  }
});
```

- [ ] **Step 2: Run it and see it fail**

Run: `node --test test/intro-pictures.test.ts`. Expected: FAIL, cannot find `../intro/pictures.ts`.

- [ ] **Step 3: Draw the pictures in `intro/pictures.ts`**

Pixel drawings on the 20 by 20 safe zone: a capsule (medicine), a pulse trace (clinical), a circuit with right-angle traces and pads (engineering), linked nodes (AI), a bar chart (data), a DNA double helix (bioinformatics). The capsule and the pulse trace stay abstract: no cross, no hospital sign. Each must be recognisable at 20 by 20 on its own.

- [ ] **Step 4: Run the test and `pnpm run check`**. Expected: PASS, exit 0.

- [ ] **Step 5: Commit** `feat: six card pictures for the intro` (`intro/pictures.ts`, `test/intro-pictures.test.ts`).

---

### Task 2: The Clayzo document and the packaged file

**Files:**
- Create: `intro/document.ts`, `intro/build.ts`
- Create (generated, committed): `public/intro.clayzo`
- Modify: `package.json` (script `intro:build`), `.gitignore` (`intro/out/`), `AGENTS.md` and `README.md` (one line each for the new script)
- Test: `test/intro-document.test.ts`

**Interfaces:**
- Consumes: `GRID`, `pictures` from Task 1.
- Produces: `export function buildIntro(): AnimationDocument` in `intro/document.ts` (validated and revision-stamped); `export const DURATION = 1200`; the file `public/intro.clayzo`; the script `pnpm run intro:build`.

- [ ] **Step 1: Write the failing test**

`test/intro-document.test.ts` asserts, with `readClayzoBundle` from `@clayzo/animation/bundle` reading `public/intro.clayzo`:
1. `buildIntro()` passes `assertValidAnimationDocument` and its `timing.durationTicks` is `1200`, `timing.ticksPerSecond` is `240`.
2. The packaged document's stamped revision equals `buildIntro()`'s stamped revision (the shipped file is never stale).
3. `checkCoverage(bundle.document, bundle)` from `@clayzo/webgl-player` returns `supported: true`; on failure the message prints `reasons`.

If `@clayzo/webgl-player` cannot be imported under Node, move assertion 3 into the browser test of Task 3 with `browser.evaluate`, and say so in the task report.

- [ ] **Step 2: Run it and see it fail**

Run: `node --test test/intro-document.test.ts`. Expected: FAIL, cannot find `../intro/document.ts`.

- [ ] **Step 3: Write `buildIntro()` in `intro/document.ts`**

- Canvas 1920 by 1920, 48 by 48 cards of 40 units, a full-canvas blue `rect` as the first root node.
- Each picture's lit cards are merged per column into `path` nodes (one for white, one for pale, per column that has any), never one node per card and never node `opacity` on single cards.
- A change of picture is a column sweep from left to right, like the hero stand: a column's old cards flip closed and the new ones flip open (`scale.x`), columns staggered by their index. Hold each picture until the next sweep.
- Beats, in ticks: six pictures at 0, 144, 288, 432, 576, 720 (144 ticks each: sweep, then hold); at 864 the whole stand sweeps to white; the logo image (asset from `public/brand/digihealth-logo.png`, `fit: "contain"`, at most 800 units wide, centred) shows on the white cards from 960 and holds to 1200.
- One `marker` per beat, named by the picture id, plus `logo`.

- [ ] **Step 4: Write `intro/build.ts` and the `intro:build` script**

`intro/build.ts` writes `buildIntro()` to `intro/out/intro.json` with `writeFileSync`. `"intro:build": "node intro/build.ts && clayzo package intro/out/intro.json public/intro.clayzo"`.

- [ ] **Step 5: Look at it, then fix what is wrong**

Run: `node intro/build.ts && clayzo render-frame intro/out/intro.json intro/out/sheet.png --samples 8 --max-dimension 320`, open the sheet, and repeat after each change. Then `clayzo review intro/out/intro.json` and fix its web playback warnings (`references/self-review.md`).

- [ ] **Step 6: Package and run the tests**

Run: `pnpm run intro:build && node --test test/intro-document.test.ts && pnpm run check`. Expected: PASS, exit 0. If coverage fails, simplify the document; do not switch players.

- [ ] **Step 7: Commit** `feat: Clayzo intro animation document` (the files above, including `public/intro.clayzo`).

---

### Task 3: The cover on the site

**Files:**
- Create: `app/[lang]/intro.tsx`, `app/[lang]/intro.css`
- Modify: `app/[lang]/layout.tsx`, `app/[lang]/card-stand.tsx`, `app/[lang]/dictionaries/th.ts`, `app/[lang]/dictionaries/en.ts`, `e2e.config.ts`, `DESIGN.md`
- Test: `tests/web.e2e.ts`

**Interfaces:**
- Consumes: `public/intro.clayzo` and `DURATION` from Task 2.
- Produces: `export function IntroScript(): JSX.Element` and `export function Intro({ skip }: { skip: string }): JSX.Element` in `app/[lang]/intro.tsx`; the dictionary key `nav.skipIntro`; the window event `intro:done`.

- [ ] **Step 1: Write the failing browser tests** in `tests/web.e2e.ts`

Existing tests must not meet the cover: in `e2e.config.ts` give `web()` an init script (`initScripts`) that sets `localStorage.intro = "seen"` unless the address has the query `intro-test`. The new tests open `/th?intro-test`.

1. `first visit shows the intro and Skip removes it`: open `/th?intro-test`; the button named `ข้าม` is visible; click it; it is hidden and the heading of the home page is visible; open `/th?intro-test` again; the button is not visible.
2. `the intro ends by itself`: open `/en?intro-test`; the button named `Skip` is visible; within 9 seconds it is hidden without any input.
3. `reduced motion gets no intro`: `browser.emulateMedia({ reducedMotion: "reduce" })`, open `/th?intro-test`; the button is not visible; `localStorage.intro` reads `seen`.
4. `blocked storage gets no intro`: with an init script that makes `localStorage.getItem` throw, open `/th?intro-test`; the button is not visible and the home page heading is visible.

- [ ] **Step 2: Run them and see them fail**

Run: `pnpm run test:e2e`. Expected: the four new tests FAIL (no button named `ข้าม` or `Skip`); the four existing tests PASS.

- [ ] **Step 3: `IntroScript` and the cover styles**

`IntroScript` follows `ThemeScript` in `app/[lang]/theme-switch.tsx` exactly (same `type` switch, same biome-ignore). Its script, in a `try` that swallows everything: if `localStorage.intro` is unset, then when the device asks for reduced motion set it to `seen`, otherwise set `document.documentElement.dataset.intro = ""`.

`app/[lang]/intro.css`: `.intro` is `display: none`; under `html[data-intro]` it is a fixed full-screen cover on top of everything with background `var(--blue)`, and `html[data-intro]` has `overflow: hidden`. The stage inside is a square of side `max(100vw, 100vh)` centred on the screen, so the square document covers every screen shape. The Skip button sits bottom right, white text on blue, at least 2.75rem high, Anuphan 600, white focus outline (the Blue Field Rule). The cover leaves with an opacity transition of 400ms.

- [ ] **Step 4: `Intro` component**

Render order in `layout.tsx`: `<ThemeScript />`, `<IntroScript />`, `<Intro skip={t.nav.skipIntro} />`, then the rest. `Intro` always renders the cover markup (hidden by CSS). On mount, if `data-intro` is not on `<html>` it does nothing and imports nothing. Otherwise it:
- focuses the Skip button;
- loads `@clayzo/webgl-player/react` with a dynamic `import()` and fetches `/intro.clayzo` (`readClayzoBundle`), then renders `ClayzoPlayer` with `decorative`, `reducedMotion="ignore"` (reduced motion never reaches here) and no loop;
- finishes when playback reaches the end, when Skip is pressed, on any `keydown`, `pointerdown`, `wheel` or `touchmove`, when 2000ms pass before the player is ready, or on `onPlayerError` or a failed fetch.

Finishing, once only: set `localStorage.intro = "seen"` (in a `try`), start the 400ms fade, then delete `data-intro`, move focus to `document.body`, and dispatch `new Event("intro:done")` on `window`.

- [ ] **Step 5: The hero stand waits**

In `app/[lang]/card-stand.tsx`, `kick` also requires `document.documentElement.dataset.intro === undefined`, and the effect listens for `intro:done` on `window` to call `kick` (removed on cleanup).

- [ ] **Step 6: Copy and the design rule**

Add `nav.skipIntro` to both dictionaries (`Skip`, `ข้าม`); `test/home-content.test.ts` already checks the two stay in step. In `DESIGN.md`, next to "Do keep motion at 500ms or less", add: the intro (`app/[lang]/intro.tsx`) is the one exception; it runs about five seconds, each card move still 500ms or less, and the hero stand does not move until it has lifted.

- [ ] **Step 7: Run everything, then check by hand in a browser**

Run: `pnpm run check && pnpm run build && pnpm run test:e2e`. Expected: all pass, eight browser tests.

With the site running and storage cleared, check with the Playwright tools:
- `/th` and `/en`, light and dark mode: cover, six pictures, logo on white, fade, page; the hero stand starts only after.
- Width 390: no picture is cropped.
- `/intro.clayzo` blocked (route abort), and separately delayed by 5 seconds: the cover lifts within about 2.5 seconds and `localStorage.intro` is `seen`.
- `/admission` (redirects to `/th#admission`): after the cover lifts the admission section is at the top.
- The network log of a second visit holds no request for `/intro.clayzo` or the player chunk.

- [ ] **Step 8: Commit** `feat: card-stunt intro for first-time visitors`.
