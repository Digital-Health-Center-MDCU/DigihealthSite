import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { test } from "node:test";
// Imported one by one: node cannot resolve the extensionless imports in dictionaries.ts.
import { en } from "../app/[lang]/dictionaries/en.ts";
import { th } from "../app/[lang]/dictionaries/th.ts";

for (const [lang, t] of Object.entries({ th, en })) {
  test(`${lang}: old About and Academic content is complete`, () => {
    assert.equal(t.program.why.length, 2);
    assert.equal(t.audience.groups.length, 4);
    assert.equal(t.audience.bridges.length, 2);
    assert.equal(t.courses.required.length, 6);
    assert.equal(t.courses.electives.length, 12);
    assert.equal(t.careers.roles.length, 9);
    assert.equal(t.committee.members.length, 14);
    assert.deepEqual(
      t.faq.items.map((item) => item.points.length),
      [5, 3, 0],
    );
    for (const course of [...t.courses.required, ...t.courses.electives]) {
      assert.ok(course.desc.length > 20, course.name);
    }
  });
}

test("every committee member has a portrait, in the same order in both languages", () => {
  const names = (t: typeof th): string[] =>
    t.committee.members.map((m) => m.term);
  assert.deepEqual(names(en), names(th));
  th.committee.members.forEach((_, i) => {
    const file = `public/committee/${String(i + 1).padStart(2, "0")}.jpg`;
    assert.ok(existsSync(file), file);
  });
});

test("course names are the same in both languages", () => {
  const names = (t: typeof th): string[] =>
    [...t.courses.required, ...t.courses.electives].map((c) => c.name);
  assert.deepEqual(names(en), names(th));
});

test("the video block has a heading in both languages", () => {
  assert.equal(en.video.title, "Introduction to the program");
  assert.ok(th.video.title.length > 0);
});

test("every admission step has a date, and both languages give the same year and documents", () => {
  assert.equal(th.admission.stages.length, 8);
  assert.equal(en.admission.stages.length, 8);
  // 2570 in the Buddhist calendar is 2027.
  for (const stage of th.admission.stages) assert.match(stage.desc, /2570$/);
  for (const stage of en.admission.stages) assert.match(stage.desc, /2027$/);
  assert.equal(th.admission.docs.length, 3);
  assert.deepEqual(
    en.admission.docs.map((doc) => doc.href),
    th.admission.docs.map((doc) => doc.href),
  );
});
