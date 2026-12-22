# Home Content and Parallax Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Put the old About Program and Academic content on the home page in Thai and English, and add a scroll-linked parallax background.

**Architecture:** All copy goes into the two dictionaries (`en.ts` is typed against `th.ts`). New sections are server components in one new file, composed by `page.tsx`; long content opens with native `<details>`. The parallax is CSS only: one decorative layer driven by a scroll-driven animation, gated on browser support and on the visitor's motion setting.

**Tech Stack:** Next.js 16 App Router, React 19, TypeScript strict, plain CSS with tokens from `app/globals.css`, `node --test`, e2e (web), pnpm.

**Spec:** `docs/superpowers/specs/2026-12-22-home-content-and-parallax-design.md`

## Global Constraints

- Every added fact comes from `legacy-site/text/digihealth.md.chula.ac.th/` (`about-program/`, `academic/`, `en/about/`, `en/academics-2/`). Never invent a fact. Passages translated from Thai because the old English page lacks them are listed in the final report.
- No new pages, no committee photos, no "Curriculum structure" or "Partnerships", no change to the hero, card stand, admission section or existing copy.
- Plain CSS, tokens only (`--blue`, `--blue-deep`, `--pale`, `--grey`, `--rule`, `--muted`, `--step`, `--gutter`). Breakpoints `45rem` and `62.5rem` only.
- Tap-to-open rows have a touch target of 44px or more. Text contrast 4.5:1 or better.
- Parallax: still under `prefers-reduced-motion: reduce` and where `animation-timeline` is unsupported; hidden from assistive technology; no pointer events.
- Files under 300 lines.
- pnpm only. No git write commands: the owner decides on commits at the finish stage.
- Before any UI edit, read `.claude/skills/impeccable/reference/craft-floor.md` and run the `modern-web-guidance` skill for scroll-driven animation and `<details>`. Before touching the e2e test, read `.claude/skills/e2e/SKILL.md`.

## Review Focus

1. A long Thai course description at 320px width: no horizontal scroll, text wraps inside the row. (Task 2, step 6.)
2. A browser without scroll-driven animations: the background is still and nothing shifts. (Task 3, step 4.)
3. A visitor with motion turned off: the layer does not move. (Task 3, step 4.)
4. A keyboard user: every `<summary>` is reachable by Tab, opens with Enter and Space, and shows the focus ring. (Task 2, step 6.)
5. English copy drifting from Thai: the same number of items in every list, and the same course names. (Task 1, step 1.)

---

### Task 1: Copy in both dictionaries

**Files:**
- Modify: `app/[lang]/dictionaries/th.ts`, `app/[lang]/dictionaries/en.ts`, `app/[lang]/dictionaries.ts`
- Modify: `app/[lang]/page.tsx` (only to keep it compiling against the new course shape)
- Test: `test/home-content.test.ts`

**Interfaces:**
- Produces, on `Dictionary` (shape defined by `th.ts`):
  - `nav.faq: string`
  - `program.why: string[]` (the two rationale paragraphs, old About page lines 37 and 39)
  - `audience: { title: string; lead: string; groups: Fact[]; backgroundTitle: string; background: string; bridges: Fact[] }` with 4 groups (old FAQ 2) and 2 bridges (old FAQ 5)
  - `courses.required: Course[]` (6) and `courses.electives: Course[]` (12), `Course = { name: string; desc: string }`; `courses.electiveLabel` becomes "วิชาเลือก" / "Electives"
  - `careers: { title: string; lead: string; roles: string[] }` (9; Thai entries read "ชื่อไทย (English title)", English entries are the English title)
  - `committee: { title: string; lead: string; members: Fact[] }` (14, `term` is the name, `desc` the position, old page order)
  - `faq: { title: string; lead: string; items: { q: string; a: string; points: string[] }[] }` (3: how it differs with 5 points, graduation criteria with 3 points, background needed with 0 points)
  - `Fact = { term: string; desc: string }` as already used in `page.tsx`
- Removes: `requiredCourses` and `electiveCourses` from `dictionaries.ts`.

- [ ] **Step 1: Write the failing test** in `test/home-content.test.ts`

```ts
import assert from "node:assert/strict";
import { test } from "node:test";
import { dictionaries } from "../app/[lang]/dictionaries.ts";

for (const [lang, t] of Object.entries(dictionaries)) {
  test(`${lang}: old About and Academic content is complete`, () => {
    assert.equal(t.program.why.length, 2);
    assert.equal(t.audience.groups.length, 4);
    assert.equal(t.audience.bridges.length, 2);
    assert.equal(t.courses.required.length, 6);
    assert.equal(t.courses.electives.length, 12);
    assert.equal(t.careers.roles.length, 9);
    assert.equal(t.committee.members.length, 14);
    assert.deepEqual(
      t.faq.items.map((i) => i.points.length),
      [5, 3, 0],
    );
    for (const c of [...t.courses.required, ...t.courses.electives]) {
      assert.ok(c.desc.length > 20, c.name);
    }
  });
}

test("course names are the same in both languages", () => {
  const names = (l: "th" | "en") =>
    [...dictionaries[l].courses.required, ...dictionaries[l].courses.electives].map((c) => c.name);
  assert.deepEqual(names("en"), names("th"));
});
```

Match the import style of `test/stand-grid.test.ts` if it differs.

- [ ] **Step 2: Run** `pnpm test`. Expected: the new tests FAIL (`why` undefined).
- [ ] **Step 3: Add the copy.** Thai verbatim from the old Thai pages (tidy line breaks only). English from the old English pages; where a passage is missing there, translate the Thai and note it for the report. Elective names and order follow the old Academic page (12).
- [ ] **Step 4: Point `page.tsx` at `t.courses.required` / `t.courses.electives`** (names only for now) and delete the two arrays from `dictionaries.ts`.
- [ ] **Step 5: Run** `pnpm run check`. Expected: lint, typecheck and all tests PASS.

### Task 2: New sections, tap-to-open rows, menu item

**Files:**
- Create: `app/[lang]/sections.tsx`
- Modify: `app/[lang]/page.tsx`, `app/[lang]/layout.tsx`, `app/[lang]/sections.css`
- Test: `tests/web.e2e.ts`

**Interfaces:**
- Consumes: the `Dictionary` keys from Task 1.
- Produces, from `sections.tsx` (server components, explicit `JSX.Element` return types): `FactList`, `SectionHead` (moved from `page.tsx`, unchanged), `CourseList({ items: Course[] })`, `Audience`, `Careers`, `Committee`, `Faq` (each takes `{ t: Dictionary }`).
- Section ids: `#for`, `#careers`, `#committee`, `#faq`. Order in `page.tsx`: hero, `#program`, `#for`, `#courses`, `#format`, `#careers`, `#committee`, `#work`, `#faq`, `#admission`.

- [ ] **Step 1: Write the failing e2e test** in `tests/web.e2e.ts`: open `/th`, click the summary named "Data Analytics", expect its description text (first words from `th.courses.required[2].desc`) to be visible; click the first FAQ question, expect its first point to be visible.
- [ ] **Step 2: Run** `pnpm run dev` in the background, then `pnpm run test:e2e`. Expected: the new test FAILS (no summary).
- [ ] **Step 3: Build the sections.** `CourseList` renders one `<details>` per course inside the existing `.courses` list look (blue card marker kept), `<summary>` is the course name with `lang="en"`, the description follows the page language. Required and elective lists both use it; the old inline `.electives` style is removed. `Faq` renders `<details>` with the answer paragraph and its points as a list. `Audience`, `Careers`, `Committee` reuse `FactList` and the `.work-list` row look where they fit. `program.why` renders as paragraphs after the program facts. Heading levels: `h2` per section, `h3` for sub-labels.
- [ ] **Step 4: Add `["#faq", t.nav.faq]` to the menu in `layout.tsx`** before `#admission`.
- [ ] **Step 5: Style** in `sections.css`: summary rows with a 44px minimum height, a visible open/closed marker, focus ring from the global rule, description at `max-width: 62ch`.
- [ ] **Step 6: Verify in the browser** at 320px, 375px and 1440px, `/th` and `/en`: no horizontal scroll with every row open; Tab reaches each summary; Enter and Space open it; the menu still fits. Fix what fails.
- [ ] **Step 7: Run** `pnpm run check` and `pnpm run test:e2e`. Expected: PASS.

### Task 3: Parallax background

**Files:**
- Create: `app/[lang]/parallax.css` (imported where `hero.css` and `sections.css` are)
- Modify: `app/[lang]/layout.tsx` or `page.tsx` only if a decorative element is needed (prefer a pseudo-element, which needs no markup)

**Interfaces:**
- Produces: one decorative layer behind the content, and a slower drift on the admission band's card rows. No props, no script.

- [ ] **Step 1: Load guidance.** Run `modern-web-guidance` for scroll-driven animations and read impeccable's `reference/animate.md` and `craft-floor.md`.
- [ ] **Step 2: Build the layer.** A sparse field of the stand's cards (`--blue`, `--pale`, `--grey` squares on the `--step` grid) fixed behind the content, moved with `transform` by an animation whose timeline is the page scroll. Everything that moves sits inside `@media (prefers-reduced-motion: no-preference)` and `@supports (animation-timeline: scroll())`; outside them the layer is drawn still. `pointer-events: none`; no element that assistive technology can reach.
- [ ] **Step 3: Admission band.** Give its existing card rows a slower horizontal or vertical drift under the same two gates, without changing the band's colours.
- [ ] **Step 4: Verify in the browser.** Scroll `/th` at 375px and 1440px: the layer drifts slower than the content and never sits under body text at a strength that drops contrast below 4.5:1. Emulate `prefers-reduced-motion: reduce`: the computed `animation-name` of the layer is `none`. Check the console for errors. Confirm no layout shift and no horizontal scroll.
- [ ] **Step 5: Run** `pnpm run check`. Expected: PASS.

### Task 4: Whole-page check and docs

**Files:**
- Modify: `DESIGN.md` (one entry each for the tap-to-open row and the parallax layer), `AGENTS.md` only if its "Current state" is now wrong

- [ ] **Step 1: Run** `pnpm run check`, `pnpm run build`, `pnpm run test:e2e`. Expected: all PASS, static `/th` and `/en`.
- [ ] **Step 2: Run the impeccable detector** on `app/` and take shots of `/th` and `/en` at phone and desktop widths. Fix findings.
- [ ] **Step 3: Dispatch the `content-reviewer` agent** on the changed dictionaries; fix every claim it cannot trace to `legacy-site/`.
- [ ] **Step 4: Update `DESIGN.md`**, then run `trail check`.
- [ ] **Step 5: Report** what was built, the evidence, the translated passages, and what the owner still has to confirm.
