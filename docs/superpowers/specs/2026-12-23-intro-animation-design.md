# Intro animation before the site: design

Date: 2026-12-23. Status: awaiting the owner's approval.

## Intent

A first-time visitor sees a short animation before the page: the programme joins medicine, clinical work, engineering, AI, data and bioinformatics. The owner asked for it, asked that it match the site's current look, and asked that it be made with Clayzo.

## What the visitor sees

The whole screen is one card stand in logo blue. The cards flip through six pictures, one per field, then to the logo, then the stand lifts away and the page is there.

| Beat | Picture | Field |
|---|---|---|
| 1 | capsule | medicine |
| 2 | pulse trace | clinical |
| 3 | circuit | engineering |
| 4 | linked nodes | AI |
| 5 | bar chart | data |
| 6 | DNA helix | bioinformatics |
| 7 | the Digihealth logo, held about one second | |

- About five seconds in total: roughly half a second per picture.
- Square cards only. Pictures are white and pale on blue (`--blue`, `--pale`, white from `app/globals.css`). No words, no sound, no rounded corners, no shadows, no gradients.
- The same in light and dark mode, like the hero.
- The capsule and the pulse trace stay abstract, because DESIGN.md says the site must not read as a hospital or clinic.

## Rules (owner's decisions)

- **Once per visitor.** It plays on a visitor's first visit, on whichever page they open first, in either language. After it has played or been skipped, that browser does not see it again.
- **Over the page, not a separate page.** The page is in the HTML underneath, so search engines and links are unchanged.
- **Skippable.** A visible "Skip" button (Thai: ข้าม), and any click, key press or scroll ends it at once.
- **Made with Clayzo and played live in the page** with the WebGL player, so it is sharp at every screen size.

## Rules (my calls, for the owner to check)

- **Reduced motion:** a visitor whose device asks for less motion gets no intro at all; the site opens directly and the visit counts as seen.
- **No script, no intro:** the cover is switched on by a small inline script, in the same way as the theme script, so a browser without JavaScript never sees a cover.
- **No flash:** that script runs before the first paint, so a returning visitor never sees the cover and a first-time visitor never sees the page before the cover.
- **Slow connections:** the cover is plain logo blue while the player loads. If the animation is not ready within 2 seconds, or the player cannot start, the cover lifts and the visit counts as seen.
- **The logo is not recoloured.** For the last beat the cards flip to white and the logo file (`public/brand/digihealth-logo.png`) is shown unchanged on them.
- **Keyboard and screen readers:** the Skip button takes focus when the cover appears; Escape skips; the animation is marked decorative; focus returns to the page when the cover lifts.
- **The page does not scroll under the cover.**
- **The player is loaded only when the intro will play** (about 289 KB compressed), never for returning visitors.

## Non-goals

- No separate landing page and no "Enter" button.
- No replay control, no setting to turn it back on.
- No intro for the card stand, particles or theme switch: they are unchanged.

## Anti-goals

- An applicant is never held up: nothing may prevent skipping, and a failure of the animation must open the site, not block it.
- The intro must not run at the same time as the hero card stand.

## Constraints

- DESIGN.md says motion stays at 500ms or less. The intro is a written exception: each card flip is 500ms or less, the whole piece is about five seconds. DESIGN.md gets one line saying so.
- DESIGN.md says no second moving element competes with the stand. The hero stand must not start until the cover has lifted.
- Clayzo's WebGL player must cover the document: `checkCoverage` runs as a test over the shipped document. If it fails, simplify the animation; the CanvasKit player (about 2.5 MB) is not an acceptable fallback for this site.
- The existing browser tests must keep passing; they start with the intro already marked as seen, except the new intro test.

## Approaches considered

1. **Clayzo animation played live in the page (chosen).** Sharp at every size; costs the player download for first-time visitors.
2. **Clayzo animation exported as a video.** No player, but a fixed shape that crops or blurs between phones and wide screens.
3. **Hand-coded with the existing stand code.** No new weight, but not Clayzo, which the owner asked for.

Concepts dropped: one line drawing through all six fields (Clayzo's art direction guide lists a pen drawing a line as a generic pattern); six field names collapsing into the programme name (no pictures, would not need Clayzo).

## Checks

- A browser test: a first visit shows the cover and Skip removes it; a second visit shows no cover.
- A unit test: `checkCoverage` passes for the shipped document on the WebGL player.
- `clayzo review` on the exact revision shipped, with its web playback warnings fixed.
- By hand: both languages, both modes, a phone width, reduced motion, and a slowed connection.

## Left to the builder

- The drawing of each picture and the exact timing of the flips, within the rules above.
- The stand's card count at each screen shape.
- Where the animation source and the packaged file live in the repo.
- The storage key name.
