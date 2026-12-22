import assert from "node:assert/strict";
import { test } from "node:test";
import {
  makeParticles,
  particleCount,
  step,
} from "../app/[lang]/particle-field.ts";

/** A small seeded generator, so the layout is the same on every run. */
function seeded(seed: number): () => number {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

test("particleCount scales with the screen and stays between 250 and 1500", () => {
  assert.equal(particleCount(375, 812), 305);
  assert.equal(particleCount(100, 100), 250);
  assert.equal(particleCount(3000, 2000), 1500);
});

test("makeParticles keeps every dot in range and crowds the side edges", () => {
  const dots = makeParticles(1000, seeded(7));
  assert.equal(dots.length, 1000);
  for (const d of dots) {
    assert.ok(d.x >= 0 && d.x <= 1 && d.y >= 0 && d.y <= 1);
    assert.ok(d.r >= 0.6 && d.r <= 1.8);
    assert.ok(d.a >= 0.15 && d.a <= 0.7);
  }
  const atEdges = dots.filter((d) => d.x < 0.25 || d.x > 0.75).length;
  assert.ok(atEdges > 500, `${atEdges} of 1000 at the edges`);
});

test("step wraps a dot that leaves one side back in on the other", () => {
  const dot = { x: 0.999, y: 0.001, r: 1, a: 0.5, vx: 0.01, vy: -0.01 };
  step(dot, 10);
  assert.ok(dot.x >= 0 && dot.x <= 1 && dot.y >= 0 && dot.y <= 1);
  assert.ok(Math.abs(dot.x - 0.099) < 1e-9);
});
