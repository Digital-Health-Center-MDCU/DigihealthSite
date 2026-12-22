# Home page: old About and Academic content, plus a parallax background

Date: 2026-12-22. Status: awaiting owner approval. Size: a small change (short design).

## Intent

The owner likes the redesigned home page and wants two additions:

1. A parallax background, to make the page more fascinating.
2. The content of the old site's About Program and Academic pages, because it is important to applicants and the home page lacks most of it.

The owner decided (2026-12-22) that all of this content lives on the home page, not on new pages.

## Goals

- Every piece of text content from the two old pages that the home page lacks is on the home page, in Thai and English.
- The page stays scannable despite the added length.
- The background gains depth on scroll without competing with the card stand or hurting legibility.

## Non-goals

- No new pages or routes.
- Committee photos were first left out (my call). The owner asked for them on 2026-12-22 after seeing the build: each member now has a small square portrait from the old site beside the name.
- "Curriculum structure" and "Partnerships" are not carried over. The old site has them only as pictures with no text; the owner can supply text later.
- No change to the hero, the card stand, the admission section or existing copy.

## Anti-goals

- A fact with no source in `legacy-site/`. Everything added is a draft the owner confirms before launch, same as existing copy.
- Motion that makes text harder to read, or that runs for visitors who turned motion off.

## Source

- Thai: `legacy-site/text/digihealth.md.chula.ac.th/about-program/index.html.txt` and `academic/index.html.txt`.
- English: `legacy-site/text/digihealth.md.chula.ac.th/en/about/index.html.txt` and `en/academics-2/index.html.txt`. Where the old English page lacks a passage, translate from the Thai and list it in the final report for owner approval.

## Content and order

Sections top to bottom. New ones are marked.

1. Hero. Unchanged.
2. Program (`#program`). Existing facts, plus the old page's rationale ("why this program") as a short paragraph.
3. **Who it is for** (`#for`). The four groups from the old FAQ 2 (health professionals; engineers, health-tech developers and data scientists; HealthTech entrepreneurs; hospital and health-organisation executives), then the "no medical or AI background needed" answer with its two bridges (tech background gets medical basics; health background gets AI and data basics).
4. Courses (`#courses`). Each of the 6 required courses and all 12 electives from the old page gets its description, opened on tap. Course names stay in English; descriptions follow the page language.
5. Study schedule (`#format`). Unchanged.
6. **Career paths** (`#careers`). The nine roles, Thai name with the English title.
7. **Program Committee** (`#committee`). 14 people, name and position, in the old page's order.
8. Student work (`#work`). Unchanged.
9. **FAQ** (`#faq`). Three questions, opened on tap: how the program differs (5 points), graduation criteria (3 criteria), and whether a background is needed (short answer linking up to section 3). The old FAQ 1 and 2 are not repeated because sections 2 and 3 carry their content (my call).
10. Admission. Unchanged, still the last section.

Header menu: add one item, FAQ. The other new sections are reached by scrolling (my call: the menu already wraps on phones).

## Parallax

A decorative layer behind the content: a sparse field of the stand's cards (blue, pale, grey squares on the graph-paper step) that drifts more slowly than the page as it scrolls. A second, slower drift on the admission band's card rows.

- Lives behind text, at low contrast, never under body copy at a strength that reduces legibility. Text contrast stays at 4.5:1 or better.
- Hidden from assistive technology; takes no pointer events.
- Still under `prefers-reduced-motion: reduce`, and still in browsers without support.

## Approaches

The owner handed over the how; these are my calls.

Parallax:
- **CSS scroll-driven animation (picked).** No script, runs off the main thread, falls back to a still background where unsupported.
- A scroll listener in script. Works in every browser, but more code and a risk of jank on phones.
- `background-attachment: fixed`. Cheapest, but unreliable on iOS.

Opening content on tap:
- **Native `<details>` (picked).** Keyboard and screen-reader behaviour for free, content stays findable with in-page search, no script.
- A scripted accordion. More control over animation, more code, nothing the page needs.

## Constraints

- Copy lives in `app/[lang]/dictionaries/th.ts` and `en.ts`; `en.ts` is typed against `th.ts`.
- Plain CSS with the tokens in `app/globals.css`; `DESIGN.md` rules apply (motion at 500ms or less applies to timed motion; scroll-linked drift has no duration).
- `app/[lang]/page.tsx` is 186 lines. Keep files under 300 lines; move the new sections to their own file if needed.
- Touch targets 44px or more on the tap-to-open rows.
- Design work runs through the impeccable skill; verify in the browser at phone and desktop widths, in both languages.

## Left to the builder

- Exact look, density and speed of the parallax layer.
- Layout of the committee and career lists within the existing section grid.
- Wording of new section titles and leads.
- Tests: extend the e2e test to open a course description and an FAQ answer.

## Process note

`AGENTS.md` asks for an OpenSpec change before a feature. This design doc stands in for it on this change (my call; the owner can ask for an OpenSpec change instead).
