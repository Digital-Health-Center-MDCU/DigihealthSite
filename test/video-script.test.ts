import assert from "node:assert/strict";
import { test } from "node:test";
import { en } from "../app/[lang]/dictionaries/en.ts";
import { NEW_STRINGS, SCENES, SECONDS, transcript } from "../video/script.ts";

/** Every string in a nested value. */
const stringsOf = (value: unknown): string[] =>
  typeof value === "string"
    ? [value]
    : value && typeof value === "object"
      ? Object.values(value).flatMap(stringsOf)
      : [];

test("six scenes fill 45 seconds with no gap", () => {
  assert.deepEqual(
    SCENES.map((s) => s.id),
    ["offer", "faculties", "audience", "courses", "work", "close"],
  );
  assert.equal(SCENES[0]?.from, 0);
  assert.equal(SCENES.at(-1)?.to, SECONDS);
  SCENES.slice(1).forEach((s, i) => {
    assert.equal(s.from, SCENES[i]?.to);
  });
});

test("every line is a whole string of the English page copy, or a listed new string", () => {
  const page = new Set(stringsOf(en));
  assert.ok(transcript().length > 0);
  for (const line of transcript()) {
    assert.ok(page.has(line) || NEW_STRINGS.includes(line), line);
  }
});

test("no line holds a date, a fee or a year", () => {
  for (const line of transcript()) {
    assert.doesNotMatch(line, /\b(20|25)\d\d\b|baht|฿|THB/i, line);
  }
});
