---
name: Digi Health
description: A card-stunt stand over a quiet field of dots, in the logo's blue and grey, with light type, in a light and a dark mode.
colors:
  paper: "#fff"
  ink: "#14163a"
  muted: "#4b5070"
  blue: "#2e38ff"
  blue-deep: "#1f28d1"
  grey: "#4a4a4a"
  pale: "#dce0ff"
  rule: "#d0d4e4"
typography:
  display:
    fontFamily: "Anuphan, sans-serif"
    fontSize: "clamp(2.125rem, 3.6vw, 3.5rem)"
    fontWeight: 300
    lineHeight: 1.22
    letterSpacing: "-0.01em"
  headline:
    fontFamily: "Anuphan, sans-serif"
    fontSize: "clamp(1.75rem, 3.2vw, 2.875rem)"
    fontWeight: 300
    lineHeight: 1.25
  statement:
    fontFamily: "Anuphan, sans-serif"
    fontSize: "clamp(1.5rem, 2.65vw, 2.375rem)"
    fontWeight: 300
    lineHeight: 1.4
  list-item:
    fontFamily: "Anuphan, sans-serif"
    fontSize: "1.1875rem"
    fontWeight: 400
    lineHeight: 1.45
  body:
    fontFamily: "Anuphan, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.65
    fontFeature: "\"tnum\""
  button:
    fontFamily: "Anuphan, sans-serif"
    fontSize: "1.1875rem"
    fontWeight: 600
    lineHeight: 1.3
  label:
    fontFamily: "Anuphan, sans-serif"
    fontSize: "1rem"
    fontWeight: 600
  small:
    fontFamily: "Anuphan, sans-serif"
    fontSize: "0.9375rem"
spacing:
  step: "1.25rem"
  gutter: "clamp(1.25rem, 9.17vw, 8.25rem)"
components:
  button-primary:
    backgroundColor: "{colors.blue}"
    textColor: "{colors.paper}"
    typography: "{typography.button}"
    padding: "0.75rem 1.5rem"
    height: "3.25rem"
  button-primary-hover:
    backgroundColor: "{colors.blue-deep}"
  button-primary-active:
    backgroundColor: "{colors.ink}"
  pin:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.small}"
    padding: "0.125rem 0.625rem"
    height: "2rem"
  pin-button:
    height: "2.75rem"
  pin-button-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
  marker:
    backgroundColor: "{colors.blue}"
    size: "{spacing.step}"
---

# Design System: Digi Health

## Overview

**Creative North Star: "The Card-Stunt Stand"**

The world is the flip-card stand of the Chulalongkorn and Thammasat football match. A field of small square cards spells a message, then flips to the next one. Around that field the page is calm: a plain ground with a slow field of small dots, large light type, hairline rules and solid square blocks of the logo's blue. The owner replaced the earlier graph paper and drifting cards on 2026-12-23 because they competed with the text.

The square is the only shape in the content (the dots of the background are the one exception). It is the card in the stand, the marker beside a list row, the band of cards on top of the closing blue field, and the corner of every button and label.

The logo (`public/brand/digihealth-logo.png`) is fixed, and its blue (#2E38FF) and grey (#4A4A4A) are the brand colours. The owner set these two constraints; everything else was open to design.

The site must not feel too casual for Chulalongkorn, like a hospital or clinic, or like a generic university site.

**Key Characteristics:**
- A plain ground, white in light mode and deep navy in dark mode, with a slow dot field behind it.
- One typeface, Anuphan, for Thai and Latin; large type is light.
- Square corners and no shadows.
- Two moving elements: the card stand, and the slow dot field behind the page.
- One solid blue field, at the page's destination.

### Not yet decided
- The site icon (`app/icon.svg`) is a placeholder.
- Only the home page exists, so there are no rules yet for forms, inputs, cards, dialogs or other page types.

## Colors

The logo's blue and grey on white, with a blue-black ink and a few pale tints for lines and states. Names match the custom properties in `app/globals.css`.

### Light and dark
Paper, ink, muted, rule, accent and dot are `light-dark()` pairs. The page follows the device setting; the button in the header pins the other mode by setting `data-theme` on `<html>` (stored on the device as `theme`), and switching back to the device's own mode clears the choice. The values in the front matter are the light ones. Dark: paper `#0b0d24`, ink `#eef0ff`, muted `#a9aecf`, rule `#2a2e55`, accent `#9aa0ff`.
- The header and footer stay white in dark mode (`color-scheme: light`), so the logo and the faculty crest are shown as they are. The pairs are declared again on those two bars, because the build fixes each pair where it is declared.
- The card stand, the main button and the admission field keep the logo blue in both modes. Photos and posters are not altered.

### Primary
- **Logo blue** (`--blue`): the main button, the stand field, the admission field and text selection.
- **Accent** (`--accent`): blue used as a mark, text or outline on the page ground: list markers, the fold-row plus and hover, the focus outline. Logo blue in light mode, a lighter blue in dark mode, where the logo blue is too dim on navy.
- **Deep blue** (`--blue-deep`): button hover and the 1px seams between cards.
- **Pale blue** (`--pale`): stray cards; secondary text on the blue field.

### Neutral
- **Paper** (`--paper`): page, header and footer ground; lit cards.
- **Dot** (`--dot`): the background dot field.
- **Ink** (`--ink`): text, the pin border, the footer's top rule, the skip link and the pressed button.
- **Muted** (`--muted`): section leads, the inactive language, opened fold rows, the stand label.
- **Logo grey** (`--grey`): cards not yet flipped. It is a card colour, not a text colour.
- **Rule** (`--rule`): hairlines in the header and between list rows.

### Named Rules
**The Logo Colours Rule.** Blue #2E38FF and grey #4A4A4A come from the fixed logo and do not change.

**The Blue Field Rule.** On the blue field, text is white or pale, rules are white at 40% opacity, and the focus outline and selection turn white.

## Typography

**Family:** Anuphan through `next/font` (`--font-anuphan`, Thai and Latin subsets), with a `sans-serif` fallback. It is the only typeface. Text is antialiased and figures are tabular.

The contrast is between light 300 headings and semibold 600 controls and terms.

### Hierarchy
- **Display** (300, `clamp(2.125rem, 3.6vw, 3.5rem)`, 1.22, -0.01em): the page headline. Each headline line is its own block and balances by itself.
- **Headline** (300, `clamp(1.75rem, 3.2vw, 2.875rem)`, 1.25, balanced): section titles.
- **Statement** (300, `clamp(1.5rem, 2.65vw, 2.375rem)`, 1.4, pretty wrap, up to 88rem): the one large sentence under the stand.
- **List item** (400, 1.1875rem, 1.45): course and student-work rows.
- **Body** (400, 1.0625rem, 1.65): running text. Definitions and notes stop at 62ch.
- **Button** (600, 1.1875rem, 1.3): the main action.
- **Label** (600, 1rem): sub-headings and table captions. Sentence case, not tracked, not uppercased.
- **Small** (0.9375rem): footer, stand label, status text, pins (pins at weight 500).

Navigation is 1rem. Fact terms are body size at 600. Text links are 500. The stand draws its lettering at weight 700.

### Named Rules
**The Light Large Rule.** Headline sizes are weight 300. Weight does the work only on small things.

## Layout

The page is mobile-first and full width. Sides are set by `--gutter`; there is no centred container. Text is held by its own measure (28rem, 30rem, 34rem, 62ch).

- **Breakpoints:** 45rem and 62.5rem.
- **Sections:** top padding `clamp(4rem, 8vw, 7.5rem)`, 2rem between heading and content. From 62.5rem they split `5fr / 7fr` with a `2.5rem 4rem` gap, and the heading column is sticky at 2rem.
- **Top of page:** one column; from 62.5rem, headline and action split `1.8fr / 1fr` with a 3rem gap. The stand runs edge to edge below.
- **Fact lists:** stacked; from 45rem a 13rem term column.
- **Header:** logo and language on the first row and navigation on a second row; one row from 62.5rem, with 4rem-high links.
- **Footer:** stacked; from 45rem `auto 1fr 1fr`. It touches the blue field with no gap.
- **Touch targets:** buttons and navigation links are at least 2.75rem high.

## Elevation & Depth

The system is flat. There are no shadows. Separation comes from 1px rules, from the white header and footer bars, and from the one solid blue field. Photo captions sit on top of the photo as bordered paper pins, without a shadow.

## Shapes

All corners are square. No element sets a border radius.

The repeated form is a square cell:
- **Stand cards:** 4px below 45rem and 8px from 45rem (`--card`), each with a 1px seam.
- **List marker:** one 1.25rem (`--step`) square in the accent colour.
- **Admission edge:** three rows of 8px cards, repeating along the top of the blue field.

## Components

### Buttons
Solid and rectangular.
- **Primary:** blue fill, white text, at least 3.25rem high, `0.75rem 1.5rem` padding.
- **Hover / Active:** deep blue, then ink. Background fades over 0.18s with `cubic-bezier(0.16, 1, 0.3, 1)`.
- **Focus:** 3px blue outline, 3px offset (the global focus style).

### Text links
The secondary action beside the button: weight 500, underline 1.5px at 0.3em offset, 3px on hover. On the blue field the link is white.

### Pins
A small bordered paper label: 1px ink border, weight 500, at least 2rem high. It captions photos at 0.75rem from the bottom left. As a button (`.pin-button`, the stand's pause control) it is at least 2.75rem high and inverts to ink on hover.

### Navigation
Plain ink text, underlined 2px at 0.35em offset on hover. The language switch is muted; the current language is ink at 600. A skip link in ink drops in on focus.

### Lists and tables
- **Marker rows:** blue square, 0.875rem gap, 0.875rem vertical padding, hairline above.
- **Fact list:** semibold term, 1rem vertical padding, hairline above.
- **Fold row:** a native `<details>` row for course descriptions and FAQ answers. The summary is at least 2.75rem high with a blue plus drawn from two 2px bars; the upright bar goes when the row is open. The answer is muted, 62ch wide.
- **Admission field:** one column at every width, in halves from 45rem. The title is at display size with the lead beside it from 62.5rem.
- **Tracks:** the two backgrounds the program takes, side by side at statement size (weight 300), each under a hairline. The other conditions follow as a fact list, two to a row, the term above its text.
- **Stages timeline:** an ordered list with one rule down the left and a 0.5rem white square per step. The date leads at statement size (weight 300); the step's name sits on the second half's edge, or under the date below 45rem.
- **Document tiles:** one bordered square-cornered tile per document, three in a row from 45rem. The whole tile is the link; under the pointer it turns white with blue text.

### Entry list
Student work on the home page: one link per article with a 16:9 picture (a poster shows its top), the date in muted small text, the title in semibold and a muted summary, with a hairline above each. Picture beside the text from 45rem. Styles in `app/[lang]/work/entries.css`.

### Article page
`app/[lang]/work/[slug]`: one reading column on small screens; from 62.5rem the home page's 5fr/7fr split, with the title, date and back link held (sticky) on the left and the story on the right. 62ch text, a light `h1` at the headline size on wide screens, semibold `h2`. Photos run at column width; a poster is capped at 32rem and has a text link to the full-size file. Styles in `app/[lang]/work/article.css`.

### People list
Committee members: a 5rem square portrait, unframed and with no radius, then the name in semibold over the position, with a hairline above each row. Portraits are 240px square crops in `public/committee/`, numbered in list order.

### Photos
Full column width, unframed, square, with a pin for the caption.

### Program video
The program's own intro video from YouTube, 16:9, in its own block after the stand's statement on both language pages (`app/[lang]/program-video.tsx`). The owner chose it on 2026-12-29 in place of the 3D film drawn in the page.
- **Player:** YouTube's own, from `youtube-nocookie.com`, starting at 1:25. It never starts by itself and is fetched only when the block comes near the screen.
- **Size:** one column at every width, up to 72rem, and never taller than 80% of the screen.

### Card stand (signature)
A canvas of square flip cards on a blue field, spelling one short phrase at a time in the page's typeface.
- **Card colours:** white (lit), blue (field), pale (stray), grey (not yet flipped), deep blue seams. The canvas reads the tokens; only white is written in the script.
- **Size:** 21rem high, 28rem from 45rem, 23.5rem from 62.5rem. Phrases stack on two lines below 62.5rem (`--lines`).
- **Motion:** every card on the stand flips on its own, also one that keeps its colour (300ms, seen edge-on halfway), each a little off the beat. A cue decides which cards go first, and the cues rotate: a ripple from the centre, a snap all at once, a diagonal, row by row. A whole change takes 800ms, then a 3s hold. Never a wipe. It stops when off screen or paused.
- **Below the field:** a visible label naming the current phrase, and the pause button.
- **Accessibility:** the canvas and label are hidden from screen readers; the offer is given as hidden text inside the headline. With `prefers-reduced-motion`, the first phrase is shown still and there is no pause button.

### Dot field (background)
One fixed canvas behind every page (`app/[lang]/particles.tsx`, maths in `particle-field.ts`, styles in `theme.css`): small round dots, 0.6 to 1.8px, drifting a few px a second. It replaced the drifting cards.
- **Count:** one dot per 1000 square px of screen, between 250 and 1500.
- **Placement:** crowded toward the left and right edges, sparse in the middle, so text stays easy to read.
- **Colour:** `--dot`, faint logo blue on white and a lighter blue on navy.
- **Motion:** about 30 frames a second, stopped while the tab is hidden. Drawn once and still under `prefers-reduced-motion`.
- **Accessibility:** hidden from assistive technology, no pointer events.

### Mode button
A 44px icon button at the end of the header (`app/[lang]/theme-switch.tsx`): a moon offers dark, a sun offers light, each with a hidden text label. CSS shows the one for the current mode, so the button is right before any script runs. The change is a 0.6s cross-fade of the whole page (a view transition); it is instant under `prefers-reduced-motion` and in browsers without view transitions.

## Do's and Don'ts

### Do:
- **Do** take colours from the custom properties in `app/globals.css`.
- **Do** build new marks and dividers from square cells and 1px rules.
- **Do** set large type in Anuphan 300 and controls in 600.
- **Do** keep touch targets at least 2.75rem high, and write CSS mobile-first in rem with the 45rem and 62.5rem breakpoints.
- **Do** keep motion at 500ms or less and honour `prefers-reduced-motion`. On the stand that limit is per card: one flip is 300ms, and a change crosses the whole stand in 800ms. The one exception is the intro (`app/[lang]/intro.tsx`): about five seconds for a first-time visitor, each card move still 500ms or less, skippable, and the hero stand does not move until it has lifted. The second exception is the program film: 45 seconds, started only by the visitor. Its points take up to two seconds to fly to a new shape, and its camera moves slowly through each whole scene, as a film camera does.

### Don't:
- **Don't** change or recolour the logo or its two brand colours.
- **Don't** round corners or add shadows.
- **Don't** add a second typeface.
- **Don't** add a second moving element that competes with the stand.
- **Don't** let the site read as too casual for Chulalongkorn, as a hospital or clinic, or as a generic university site.
