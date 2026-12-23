import assert from "node:assert/strict";
import { test } from "node:test";
import {
  CHANGE_MS,
  CUES,
  cueAt,
  faceAt,
  maskFromAlpha,
  standLayout,
  turnAt,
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

test("faceAt shows the lettering, the field around it, and bare seats before any phrase", () => {
  const mask = [[true, false]];
  assert.equal(faceAt(0, 0, mask), "lit");
  assert.ok(["field", "stray"].includes(faceAt(1, 0, mask)));
  assert.ok(["seat", "stray"].includes(faceAt(0, 0, null)));
});

test("every cue starts each card inside the change, and finishes it by the end", () => {
  const cols = 180;
  const rows = 47;
  for (const cue of CUES) {
    for (let col = 0; col < cols; col += 7) {
      for (let row = 0; row < rows; row += 5) {
        const at = cueAt(col, row, cols, rows, cue);
        assert.ok(at >= 0 && at <= 1, `${cue} ${col},${row}: ${at}`);
        assert.equal(turnAt(0, at) < 1, true, `${cue} flips before the cue`);
        assert.equal(turnAt(CHANGE_MS, at), 1, `${cue} unfinished at the end`);
      }
    }
  }
});

test("the cues differ: a ripple leaves the centre first, a snap goes almost at once", () => {
  const cols = 180;
  const rows = 47;
  assert.ok(
    cueAt(90, 23, cols, rows, "ripple") < cueAt(0, 0, cols, rows, "ripple"),
  );
  assert.ok(cueAt(0, 0, cols, rows, "rows") < cueAt(0, 46, cols, rows, "rows"));
  for (let col = 0; col < cols; col += 9)
    assert.ok(cueAt(col, 3, cols, rows, "snap") <= 0.4);
});

test("a card is edge-on halfway through its flip", () => {
  assert.equal(turnAt(-50, 0), 0);
  assert.ok(Math.abs(turnAt(150, 0) - 0.5) < 0.01);
});
