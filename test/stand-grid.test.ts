import assert from "node:assert/strict";
import { test } from "node:test";
import {
  BAND,
  cardAt,
  maskFromAlpha,
  standLayout,
} from "../app/[lang]/stand-grid.ts";

test("standLayout counts whole cards for the stand box", () => {
  assert.deepEqual(standLayout(1440, 376, 8, 1), {
    cell: 8,
    cols: 180,
    rows: 47,
    lines: 1,
  });
  assert.deepEqual(standLayout(390, 336, 6, 2), {
    cell: 6,
    cols: 65,
    rows: 56,
    lines: 2,
  });
});

test("maskFromAlpha lights a card only when the text covers enough of it", () => {
  // Two cards side by side, 2 × 2 pixels each: the left fully covered, the right one pixel in four.
  const alpha = [255, 255, 255, 0, 255, 255, 0, 0];
  assert.deepEqual(maskFromAlpha(alpha, 2, 1, 2), [[true, false]]);
  assert.deepEqual(maskFromAlpha(alpha, 2, 1, 2, 0.2), [[true, true]]);
});

test("cardAt shows the next phrase behind the sweep and the current one ahead of it", () => {
  const cols = 40;
  const next = [Array.from({ length: cols }, () => true)];
  const current = [Array.from({ length: cols }, () => false)];
  assert.equal(cardAt(3, 0, 10, current, next), "lit");
  assert.equal(cardAt(10, 0, 10, current, next), "flip");
  assert.equal(cardAt(10 + BAND - 1, 0, 10, current, next), "flip");
  assert.notEqual(cardAt(39, 0, 10, current, next), "lit");
  assert.ok(["seat", "flip"].includes(cardAt(39, 0, 10, null, next)));
});
