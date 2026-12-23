import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import {
  assertValidAnimationDocument,
  readClayzoBundle,
} from "@clayzo/animation/authoring";
import { checkCoverage } from "@clayzo/webgl-player";
import { buildIntro, DURATION } from "../intro/document.ts";

const shipped = (): Promise<Awaited<ReturnType<typeof readClayzoBundle>>> =>
  readClayzoBundle(new Uint8Array(readFileSync("public/intro.clayzo")));

test("the intro is a valid five-second document", () => {
  const document = buildIntro();
  assertValidAnimationDocument(document);
  assert.equal(DURATION, 1200);
  assert.equal(document.timing.durationTicks, 1200);
  assert.equal(document.timing.ticksPerSecond, 240);
});

test("the packaged file is built from the current source", async () => {
  const bundle = await shipped();
  assert.equal(
    bundle.document.revision,
    buildIntro().revision,
    "run `pnpm run intro:build`",
  );
});

test("the WebGL player can draw the packaged file", async () => {
  const bundle = await shipped();
  const coverage = await checkCoverage(bundle.document, bundle);
  assert.equal(coverage.supported, true, JSON.stringify(coverage.reasons));
});
