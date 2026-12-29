import assert from "node:assert/strict";
import { test } from "node:test";
import {
  BEATS,
  CAPTIONS,
  cameraAt,
  captionsAt,
  cloud,
  flightAt,
  litAt,
  MOVE,
  SPREAD,
  stageAt,
} from "../video/film.ts";
import { SCENES, SECONDS } from "../video/script.ts";

/** Every tenth of a second of the film. */
const steps = Array.from({ length: SECONDS * 10 + 1 }, (_, i) => i / 10);

test("the points start loose and end on the logo, and every shape holds for a second", () => {
  assert.equal(BEATS[0]?.at, 0);
  assert.equal(BEATS[0]?.shape, "scatter");
  assert.equal(BEATS.at(-1)?.shape, "logo");
  BEATS.slice(1).forEach((beat, i) => {
    const whole = beat.at + MOVE + SPREAD;
    const gone = BEATS[i + 2]?.at ?? SECONDS;
    assert.ok(beat.at > (BEATS[i]?.at ?? 0), `${beat.shape} is in order`);
    assert.ok(gone - whole >= 1, `${beat.shape} holds ${gone - whole}s`);
  });
});

test("every script line is shown as words, inside its scene, for long enough to read", () => {
  for (const scene of SCENES) {
    for (const line of scene.lines) {
      const caption = CAPTIONS.find((c) => c.text === line);
      assert.ok(caption, `${line} is never shown`);
      assert.ok(caption.from >= scene.from && caption.to <= scene.to, line);
      // Time to read: a short base plus a little for every letter.
      const need = 0.6 + line.length * 0.02;
      assert.ok(caption.to - caption.from >= need, `${line} is too brief`);
    }
  }
});

test("no more than three lines of words are up at once, and the last ones stay", () => {
  for (const t of steps) assert.ok(captionsAt(t).length <= 3, `at ${t}s`);
  assert.ok(captionsAt(SECONDS).some((c) => c.role === "cta"));
});

test("the camera stays in front of the shapes and only jumps at a cut", () => {
  const cuts = new Set(SCENES.map((s) => s.from));
  steps.forEach((t, i) => {
    const { pos, look } = cameraAt(t);
    for (const n of [...pos, ...look]) assert.ok(Number.isFinite(n));
    assert.ok(pos[2] > 2, `camera at ${t}s is ${pos}`);
    if (i === 0 || cuts.has(t)) return;
    const before = cameraAt(steps[i - 1] ?? 0).pos;
    const moved = Math.hypot(...pos.map((n, axis) => n - (before[axis] ?? 0)));
    assert.ok(moved < 2, `the camera jumps ${moved}m at ${t}s`);
  });
});

test("every shape places every point inside the frame's space", () => {
  const mask = [
    [true, false, true, true],
    [false, true, false, false],
  ];
  for (const { shape } of BEATS) {
    const { pos, tint, key } = cloud(shape, 600, mask);
    assert.equal(pos.length, 1800, shape);
    let spread = 0;
    pos.forEach((n, i) => {
      assert.ok(Number.isFinite(n) && Math.abs(n) <= 20, `${shape} ${i}: ${n}`);
      spread = Math.max(spread, Math.abs(n));
    });
    assert.ok(spread > 1, `${shape} is one dot`);
    for (const n of tint) assert.ok(n <= 2, shape);
    for (const n of key) assert.ok(n >= 0 && n <= 1, shape);
  }
  // The logo's points sit on its lit cells only: the mask's top row is the top of the picture.
  const logo = cloud("logo", 600, mask).pos;
  for (let i = 0; i < 600; i++) {
    const high = (logo[i * 3 + 1] ?? 0) > 0;
    const left = (logo[i * 3] ?? 0) < -6.5;
    if (left)
      assert.ok(high, "the top-left cell is lit, the bottom-left is not");
  }
  // Without a logo the film still ends on a shape.
  assert.ok(cloud("logo", 60).pos.some((n) => n !== 0));
});

test("a point's flight runs from 0 to 1, and the lights run only where they should", () => {
  assert.equal(flightAt(0, 0), 0);
  assert.equal(flightAt(MOVE + SPREAD, 1), 1);
  assert.equal(stageAt(0).beat, 0);
  assert.equal(stageAt(SECONDS).beat, BEATS.length - 1);
  let beat = 0;
  let column = 0;
  for (const t of steps) {
    for (const key of [0.1, 0.25, 0.5, 0.75, 0.9]) {
      for (const { shape } of BEATS) {
        const lit = litAt(t, shape, key);
        assert.ok(lit >= 0 && lit <= 1);
        if (shape === "pulse") beat = Math.max(beat, lit);
        else if (shape === "columns") column = Math.max(column, lit);
        else assert.equal(lit, 0, shape);
      }
    }
  }
  assert.ok(beat > 0.5, "the heartbeat never runs");
  assert.equal(column, 1, "no course column lights up");
});
