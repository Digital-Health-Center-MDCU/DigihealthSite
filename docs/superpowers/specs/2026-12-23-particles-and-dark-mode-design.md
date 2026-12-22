# Particle background and light/dark mode

Date: 2026-12-23. Status: approved by the owner in chat ("yes proceed"). Size: a small project (short design).

## Intent

The owner finds that the drifting squares and graph paper blend with the text and make it hard to read. They want a particle background in the spirit of https://futuristic-creative-82.aura.build/ (a slow cloud of tiny glowing dots behind the text), without its weight, and the site in a light and a dark mode.

This reverses two earlier points in `DESIGN.md`: "white graph paper" as the page ground, and "There is no dark theme".

## Goals

- Text is easy to read over the background in both modes (4.5:1 or better for text).
- A slow field of small dots behind every page, light on the device.
- Light and dark mode: the site follows the device setting on first visit; a button in the header switches; the choice is remembered on that device.

## Non-goals

- No WebGL, no 3D, no pointer interaction, no controls for the particles.
- No recolouring of the logo, its blue (#2E38FF) or grey (#4A4A4A).
- No change to the card stand in the hero or to the admission band: both stay blue in both modes.
- Photos and posters are not altered in dark mode.

## Anti-goals

- A background that again competes with the text.
- Motion for visitors who turned motion off, or a busy main thread on phones.
- A flash of the wrong mode on load for a visitor who chose one.

## What the visitor gets

Background: the drifting squares and the graph-paper lines are removed. One full-page layer of small soft dots, about 250 on a phone up to 1,500 on a large screen (the reference uses 120,000), drifts slowly. Dots are denser toward the left and right edges so the text sits in the calmer middle. Dots are the logo's blue family: faint blue on white in light mode, a glowing lighter blue on deep navy in dark mode.

Dark mode: deep navy page, near-white text, a lighter blue for links, markers and focus rings so they stay readable. The hero stand and admission band keep the logo blue.

Logo (owner's choice, 2026-12-23): the header stays a white bar in dark mode so the logo is shown exactly as it is. The footer, which carries the faculty crest, stays white for the same reason (my call).

Mode button: one button in the header, beside the language links, with a text label for screen readers.

## Approaches

The owner handed over the how; these are my calls.

Particles:
- **One 2D canvas, capped at about 30 frames a second (picked).** Small, no dependency, pauses when the tab is hidden, still under reduced motion.
- WebGL like the reference. Handles 100,000+ points, but needs a library or much more code, and is the weight the owner asked to avoid.
- Pure CSS dots. No script, but cannot give hundreds of independently drifting dots.

Light and dark:
- **CSS `light-dark()` on the existing tokens, with `color-scheme` switched by a `data-theme` attribute (picked).** One value pair per token, no duplicated rule blocks; the header and footer opt out with `color-scheme: light`.
- Two full token blocks under a media query and an attribute. Works everywhere, but every dark value is written twice.

## Constraints

- Tokens stay in `app/globals.css`; new foreground token `--accent` for blue used as text, icon or outline. `--blue` remains the field and button colour.
- Plain CSS, files under 300 lines, pnpm, no new dependency.
- `prefers-reduced-motion`: the dots are drawn once and do not move.
- `DESIGN.md` is updated to match: page ground, dark theme, particle layer, the removed drifting cards.

## Left to the builder

- Exact dark values, dot sizes, opacity and speed, checked by eye and by contrast.
- How the stored mode is applied before first paint.
- Tests: unit tests for the particle maths; a browser test that the button switches the mode and it survives a reload.
