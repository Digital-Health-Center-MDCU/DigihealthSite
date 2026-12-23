import assert from "node:assert/strict";
import { test } from "node:test";
import { GRID, pictures, SAFE } from "../intro/pictures.ts";

test("six pictures in the brief's order", () => {
  assert.deepEqual(
    pictures.map((p) => p.id),
    ["medicine", "clinical", "engineering", "ai", "data", "bioinformatics"],
  );
});

test("every picture is a full grid, drawn only inside the safe zone", () => {
  for (const { id, rows } of pictures) {
    assert.equal(rows.length, GRID, id);
    rows.forEach((row, y) => {
      assert.match(row, /^[#+.]{48}$/, `${id} row ${y}`);
      [...row].forEach((cell, x) => {
        const inside =
          x >= SAFE.from && x <= SAFE.to && y >= SAFE.from && y <= SAFE.to;
        if (!inside) assert.equal(cell, ".", `${id} ${x},${y}`);
      });
    });
    assert.ok(
      rows.join("").replaceAll(".", "").length >= 40,
      `${id} is nearly empty`,
    );
  }
});
