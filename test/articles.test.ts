import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { test } from "node:test";
import { articles, formatDate } from "../app/[lang]/work/articles.ts";
import { articlesEn } from "../app/[lang]/work/articles-en.ts";
import { articlesTh } from "../app/[lang]/work/articles-th.ts";

const kind = (block: object): string => Object.keys(block)[0];

test("the five articles are listed once each, newest first", () => {
  assert.deepEqual(
    articles.map((a) => a.slug),
    [
      "afsn-2026",
      "siriraj-mit-hackathon",
      "ieee-embs-bhi-2026",
      "mamamate-asia-pacific-hackathon",
      "ieee-healthcom-2026",
    ],
  );
  const dates = articles.map((a) => a.date);
  assert.deepEqual(dates, [...dates].sort().reverse());
});

for (const [lang, copies] of Object.entries({
  th: articlesTh,
  en: articlesEn,
})) {
  for (const { slug, images } of articles) {
    test(`${lang}/${slug}: copy is complete and uses every image once`, () => {
      const copy = copies[slug];
      assert.ok(copy.title);
      assert.ok(copy.summary);
      assert.equal(copy.alts.length, images.length);
      assert.ok(copy.alts.every(Boolean));
      assert.notEqual(kind(copy.blocks[0]), "h");
      const used = copy.blocks.flatMap((b) => ("img" in b ? [b.img] : []));
      assert.deepEqual(
        used,
        images.map((_, i) => i),
      );
    });
  }
}

test("Thai and English articles have the same structure", () => {
  for (const { slug } of articles) {
    // Same kinds in the same order and no empty text. Line breaks are not compared: the old site breaks some lists differently per language.
    const shape = (copy: (typeof articlesTh)[typeof slug]): string[] =>
      copy.blocks.map((b) => {
        const text = "h" in b ? b.h : "p" in b ? b.p : "-";
        assert.ok(text.trim(), slug);
        return kind(b);
      });
    assert.deepEqual(shape(articlesEn[slug]), shape(articlesTh[slug]), slug);
  }
});

test("every article image file exists", () => {
  for (const { images } of articles) {
    for (const { src } of images) assert.ok(existsSync(`public${src}`), src);
  }
});

test("formatDate gives the Buddhist year in Thai and the common year in English", () => {
  assert.match(formatDate("2026-09-22", "th"), /2569/);
  assert.equal(formatDate("2026-09-22", "en"), "22 September 2026");
});
