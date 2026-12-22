# Student Work Articles Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Turn the home page's student work list into five illustrated entries, each linking to a static article page in Thai and English.

**Architecture:** Article data lives in typed TypeScript files next to the route: shared facts (slug, date, images) in one file, copy per language in two, with English typed against Thai. A static route `app/[lang]/work/[slug]/page.tsx` renders one article; the home page's `#work` section renders the list from the same data.

**Tech Stack:** Next.js 16 App Router (static params), React 19, TypeScript strict, plain CSS, `next/image`, `node --test`, e2e (web), pnpm, ImageMagick for one-off image conversion.

**Spec:** `docs/superpowers/specs/2026-12-23-student-work-articles-design.md`

## Global Constraints

- Every fact, name, prize and number comes from the old article under `legacy-site/`. English for `mamamate-asia-pacific-hackathon` and `siriraj-mit-hackathon` is translated from the Thai and listed in the final report; the other three use the old English articles.
- Slugs and dates exactly as in the spec's Source table; check each date against the old article's date line.
- Plain CSS, tokens only, breakpoints `45rem` and `62.5rem`, files under 300 lines, no new dependency, pnpm only.
- Touch targets 44px or more; text contrast 4.5:1 or better; one `h1` per page; no skipped heading levels.
- The dev server runs on port 3210: `APP_URL=http://localhost:3210 pnpm run test:e2e`. In e2e, find by text with `locator(sel).filter({ hasText: /^.../ })`.
- No git write commands until the owner says so.
- Before UI edits, read `.claude/skills/impeccable/reference/craft-floor.md`.

## Review Focus

1. A visitor on an article page uses the header menu: each link reaches the home page's section. (Task 3, step 1.)
2. An unknown slug, `/th/work/nope`: a 404, not a crash or an empty page. (Task 3, step 1.)
3. A poster on a phone: shown whole without sideways scroll, and the full-size link opens the file. (Task 3, step 5.)
4. A long Thai title at 320px in a home entry: wraps, no overflow. (Task 2, step 4.)
5. The English page of a translated article: same headings and paragraph count as the Thai. (Task 1, step 1.)

---

### Task 1: Article data and images

**Files:**
- Create: `app/[lang]/work/articles.ts`, `app/[lang]/work/articles-th.ts`, `app/[lang]/work/articles-en.ts`
- Create: `public/work/*.jpg`
- Test: `test/articles.test.ts`

**Interfaces:**
- Produces, from `articles.ts`:
  - `type Block = { h: string } | { p: string } | { img: number }` (`img` is an index into the article's `images`)
  - `interface ArticleImage { src: string; width: number; height: number; poster: boolean }`
  - `interface Article { slug: string; date: string; images: ArticleImage[] }` (`date` is ISO `YYYY-MM-DD`)
  - `const articles: Article[]`, newest first
  - `interface ArticleCopy { title: string; summary: string; alts: string[]; blocks: Block[] }`
- Produces, from `articles-th.ts`: `const articlesTh: Record<Slug, ArticleCopy>` where `Slug` is the union of the five slugs; from `articles-en.ts`: `const articlesEn: Record<Slug, ArticleCopy>`.
- Image files: `public/work/<slug>-<n>.jpg`, `n` from 1; MaMaMate reuses `/photos/mamamate-team.jpg`. Photos at most 1600px wide; posters at most 1800px wide, quality high enough to read.

- [ ] **Step 1: Write the failing test** `test/articles.test.ts` (import the three files directly, with `.ts` extensions, like `test/home-content.test.ts`):
  - `articles` has the five slugs from the spec, unique, with dates in descending order.
  - For each article and each of `articlesTh`, `articlesEn`: `title` and `summary` are non-empty; `alts.length === images.length`; every alt is non-empty; every `{ img }` index is in range and each image is used exactly once; the first block is not a heading.
  - Thai and English copies of one article have the same sequence of block kinds (`h`/`p`/`img`).
  - Every `image.src` exists under `public/`.
- [ ] **Step 2: Run** `pnpm test`. Expected: FAIL (module not found).
- [ ] **Step 3: Convert the images** from `legacy-site/mirror/digihealth.md.chula.ac.th/wp-content/uploads/` into `public/work/` with ImageMagick (`-strip`, sRGB JPEG). Record real `width` and `height` in `articles.ts`.
- [ ] **Step 4: Write the data.** Thai text verbatim from the old articles (bold flattened to plain text; the date line and category line are not blocks). `summary` is the article's opening trimmed to one or two sentences. English from the old `en/` articles for three, translated for two.
- [ ] **Step 5: Run** `pnpm run check`. Expected: PASS.

### Task 2: Home page entries

**Files:**
- Modify: `app/[lang]/sections.tsx`, `app/[lang]/page.tsx`, `app/[lang]/sections.css`, `app/[lang]/dictionaries/th.ts`, `app/[lang]/dictionaries/en.ts`
- Test: `tests/web.e2e.ts`

**Interfaces:**
- Consumes: `articles`, `articlesTh`, `articlesEn` from Task 1.
- Produces: `Work({ t, lang }: { t: Dictionary; lang: Locale }): JSX.Element` in `sections.tsx`, rendering `<section className="section" id="work">` with `<ul className="entries">`; each `<li>` holds one `<a href={`/${lang}/work/${slug}`}>` wrapping the image, a `<time dateTime={date}>`, the title as `<h3>`, and the summary.
- Produces: `formatDate(date: string, lang: Locale): string` exported from `app/[lang]/work/articles.ts`, using `Intl.DateTimeFormat` with `th-TH-u-ca-buddhist` for Thai and `en-GB` for English, `dateStyle: "long"`, `timeZone: "UTC"`.
- Dictionary: remove `work.items`, `work.photoAlt`, `work.photoCaption`; keep `work.title`, `work.lead`, `work.workshopAlt`, `work.workshopCaption`; add `work.back: string` ("กลับไปที่ผลงานนิสิต" / "Back to student work") and `work.fullSize: string` ("เปิดภาพขนาดเต็ม" / "Open the full-size image").

- [ ] **Step 1: Write the failing e2e test:** open `/th`, click the `#work` entry whose title starts with "ทีม MaMaMate", expect an `h1` starting with "ทีม MaMaMate" to be visible; click the back link, expect `#work h2` to be visible.
- [ ] **Step 2: Add a unit test** for `formatDate`: `formatDate("2026-09-22", "th")` contains "2569" and `formatDate("2026-09-22", "en")` equals "22 September 2026". Run `pnpm test`. Expected: FAIL.
- [ ] **Step 3: Build `Work` and `formatDate`,** replace the old `#work` markup in `page.tsx`, update the dictionaries. Entry image: 16:9 box, `object-fit: cover`, `object-position: top` for posters; first image of the article.
- [ ] **Step 4: Verify in the browser** at 320px and 1440px on `/th` and `/en`: no sideways scroll, entries read as links (visible focus ring, hover state), title wraps.
- [ ] **Step 5: Run** `pnpm run check`. Expected: PASS (the e2e test still fails until Task 3).

### Task 3: Article page

**Files:**
- Create: `app/[lang]/work/[slug]/page.tsx`, `app/[lang]/work/article.css`
- Modify: `app/[lang]/layout.tsx`

**Interfaces:**
- Consumes: everything from Tasks 1 and 2.
- Produces: default export `ArticlePage`, `generateStaticParams` returning every `{ slug }`, `dynamicParams = false`, `generateMetadata` with the article title and summary.

- [ ] **Step 1: Header links.** In `layout.tsx` change the menu hrefs from `#x` to `/${lang}#x` so they work from an article page. An unknown slug or language calls `notFound()`.
- [ ] **Step 2: Build the page:** `<article>` with `h1` title, `<time>`, then the blocks: `h` as `h2`, `p` as `<p>`, `img` as a `<figure>` with `next/image`; a poster is wrapped in `<a href={src} target="_blank" rel="noreferrer">` with `work.fullSize` as visible text under it. End with a link to `/${lang}#work` labelled `work.back`. Import `../../sections.css`, `../../parallax.css` and `../article.css`.
- [ ] **Step 3: Style** in `article.css`: one text column at 62ch, images at column width, the same heading scale as the home page.
- [ ] **Step 4: Run** `APP_URL=http://localhost:3210 pnpm run test:e2e`. Expected: all PASS.
- [ ] **Step 5: Verify in the browser** at 375px and 1440px, `/th/work/afsn-2026` and `/en/work/siriraj-mit-hackathon`: no sideways scroll, poster whole, full-size link opens the file, menu link "FAQ" lands on the home page's FAQ, `/th/work/nope` returns 404, no console errors.

### Task 4: Whole check and docs

- [ ] **Step 1: Run** `pnpm run check`, `pnpm run build` (expect 10 static article pages plus `/th` and `/en`), and the e2e tests.
- [ ] **Step 2: Dispatch the `content-reviewer` agent** on the three article files against the old articles; fix every claim it cannot trace.
- [ ] **Step 3: Update** `DESIGN.md` (entry list, article page) and `AGENTS.md` ("Current state": the site now has article pages). Run `trail check`.
- [ ] **Step 4: Final code review** by a fresh reviewer, then report: what was built, evidence, translated passages, what the owner still has to confirm.
