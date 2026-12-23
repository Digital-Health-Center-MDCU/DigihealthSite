import assert from "node:assert/strict";
import { test } from "node:test";
import { articles } from "../app/[lang]/work/articles.ts";
import { oldAddresses } from "../next.config.ts";

test("every old address is listed once and lands on a page that exists", () => {
  const slugs: string[] = articles.map((a) => a.slug);
  const sections = /^\/(th|en)(#(program|courses|format|work|faq|admission))?$/;
  const from = oldAddresses.map(([source]) => source);
  assert.equal(new Set(from).size, from.length);
  for (const [source, to] of oldAddresses) {
    const slug = to.match(/^\/(th|en)\/work\/(.+)$/)?.[2];
    assert.ok(slug ? slugs.includes(slug) : sections.test(to), source);
  }
});
