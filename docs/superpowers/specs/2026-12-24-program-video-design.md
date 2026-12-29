# Program film on the home page

Status: built on 2026-12-24. The owner chose the direction in steps (below); the finished look still waits for the owner's eye.

## What the owner asked for

1. A short video presentation of the master's program.
2. On the home page, in its own block under the card stunt. English only, 16:9. Shown on both the Thai and the English page.
3. After seeing a first flat cut (cards and text, exported as an MP4): "an animation or something that looks more like a cinematic movie".
4. The card stunt as a real 3D place, with generated Chulalongkorn students rather than photos of real ones.
5. No cost: no paid picture or video generation. Drawn with three.js in the browser.
6. After seeing the 3D card stunt version: not the card stunt again. The owner picked "data becoming care": points of light that form a heartbeat, a network, a city of hospitals, then the logo.

## What was built

A 45-second film drawn live in the page with three.js. Nothing is exported: there is no video file.

- **The picture:** 16,000 points of light on the ink (7,000 on a phone), in the logo blue, white and pale. They fly from one shape to the next and glow where they crowd. No people are shown.
- **Six scenes**, one slow camera move each, cut on the scene change:
  1. Offer (0–7s): loose points gather into a heartbeat line, with a beat running along it.
  2. Faculties (7–14s): two spheres, one blue and one pale, become one.
  3. Audience (14–21s): a network of people, each joined to the two nearest.
  4. Courses (21–31s): six columns; each lights up as its course name appears.
  5. Work (31–38s): a city drawn as building outlines, its hospitals white with a cross on the roof.
  6. Close (38–45s): the points form the Digihealth logo; the program name, the button to admission and the site address stay up.
- **Words:** every line is a whole string of the English home page copy, read from `app/[lang]/dictionaries/en.ts`. The one new string is the site address. No date, fee or ranking. All of them are real text over the picture (under it on a phone).
- **Player:** a still frame until play is pressed. Never starts alone, never loops, no sound, no scrub bar. One button plays, pauses and replays. It pauses when scrolled away or when the tab is hidden.
- **Cost to the page:** three.js (about 138 KB compressed) is fetched only when the block comes near the screen.
- **No 3D:** a still blue card with the last words and the link to admission. The fold row under the film always holds every word.

## Where it lives

| File | What it holds |
|---|---|
| `video/script.ts` | The six scenes, their seconds and their lines |
| `video/film.ts` | The direction: the shapes and when the points fly to each, camera moves, captions, which points light up. No drawing, so `node --test` runs it |
| `app/[lang]/film-scene.ts` | The three.js points; draws one frame for a given second |
| `app/[lang]/program-film.tsx` | The frame, the button, the clock and the words |
| `app/[lang]/program-video.tsx`, `.css` | The page block, its heading and the fold row |
| `test/video-script.test.ts`, `test/video-film.test.ts`, `tests/web.e2e.ts` | The checks |

## Decided along the way

- A first 3D version filmed the card stunt as a stand of students. It worked, but it repeated the hero right above it and said little about the program, so the owner asked for another subject.
- Shapes with an inside (the city) are drawn as their edges. Filled with points they were a blur.
- The film is one function of time: `draw(seconds)`. Pause, replay and the tests' jump to a second all come from that.
- `film:seek` (a DOM event on `.film` with the second as its detail) exists for the browser tests only.

## Open for the owner

- The look of the shapes.
- The Thai labels: `หลักสูตรใน 45 วินาที`, `วิดีโอเป็นภาษาอังกฤษ`, `อ่านข้อความในวิดีโอ`, `เล่นวิดีโอ`, `หยุดวิดีโอชั่วคราว`, `เล่นอีกครั้ง`.
- The English labels: `The program in 45 seconds`, `Read what the video says`, `Play the film`, `Pause the film`, `Play again`.
