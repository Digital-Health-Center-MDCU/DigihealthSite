#!/usr/bin/env node
// Mirrors the old site into legacy-site/ as source material for the revamp.
//
//   node scripts/scrape-legacy-site.mjs [startUrl]
//   node scripts/scrape-legacy-site.mjs --self-test
//
// Output:
//   legacy-site/mirror/<host>/...   every page and asset, as served
//   legacy-site/text/<host>/...     plain text of each page
//   legacy-site/inventory.json      one row per URL: status, type, file, title
//
// shortcut: regex link extraction, no JavaScript rendering; content a page
// loads with client-side scripts is missed. Upgrade to a headless browser if
// inventory.json shows pages with empty text.
import assert from "node:assert/strict";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const START =
  process.argv.slice(2).find((a) => a.startsWith("http")) ??
  "https://digihealth.md.chula.ac.th/";
const OUT = "legacy-site";
const MAX_URLS = 5000;
const MAX_BYTES = 30 * 1024 * 1024;
const CONCURRENCY = 4;
const UA = "Mozilla/5.0 (compatible; site-archiver/1.0)";
// Off-site URLs are fetched only when they look like a file worth keeping.
const ASSET_EXT =
  /\.(css|png|jpe?g|gif|webp|avif|svg|ico|woff2?|ttf|otf|eot|pdf|docx?|xlsx?|pptx?|mp4|webm|mp3|zip)$/i;
const SKIP =
  /\/(wp-admin|wp-login\.php|xmlrpc\.php)|\/feed\/?$|[?&](replytocom|share|action|add-to-cart)=|[?&]C=[NMSD];O=[AD]|[?&]_=\d+$/i;

/**
 * @param {string} u
 * @param {string} kind "html", "json" or ""
 */
export function filePath(u, kind) {
  const url = new URL(u);
  const segs = url.pathname
    .split("/")
    .map((s) => {
      try {
        return decodeURIComponent(s);
      } catch {
        return s;
      }
    })
    // Decoded segments can hold separators or dots that would escape OUT.
    .map((s) => s.replace(/[\\/:*?"<>|]/g, "_").slice(0, 150))
    .filter((s) => s && s !== "." && s !== "..");
  if (kind === "html" && !/\.html?$/i.test(segs.at(-1) ?? ""))
    segs.push("index.html");
  if (!segs.length) segs.push("index");
  let last = /** @type {string} */ (segs.pop());
  if (kind === "json" && !/\.json$/i.test(last)) last += ".json";
  if (url.search) {
    const ext = path.extname(last);
    const q = url.search
      .slice(1)
      .replace(/[^\w.-]+/g, "_")
      .slice(0, 80);
    last = `${last.slice(0, last.length - ext.length)}__${q}${ext}`;
  }
  return path.join(url.host.replace(":", "_"), ...segs, last);
}

/** @param {string} s */
function decodeEntities(s) {
  return s
    .replace(/&nbsp;/g, " ")
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) =>
      String.fromCodePoint(parseInt(n, 16)),
    )
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, "&");
}

/** @param {string} html */
export function htmlToText(html) {
  return decodeEntities(
    html
      .replace(/<(script|style|noscript|svg|template)\b[\s\S]*?<\/\1>/gi, " ")
      .replace(/<!--[\s\S]*?-->/g, " ")
      .replace(
        /<\/(p|div|li|h[1-6]|tr|section|article|header|footer)>|<br\s*\/?>/gi,
        "\n",
      )
      .replace(/<[^>]+>/g, " "),
  )
    .replace(/[ \t\r\f]+/g, " ")
    .replace(/ ?\n ?/g, "\n")
    .replace(/\n{2,}/g, "\n\n")
    .trim();
}

/** @param {string} html */
export function extractLinks(html) {
  const out = [];
  for (const m of html.matchAll(
    /\b(?:href|src|data-src|data-lazy-src|poster)\s*=\s*["']([^"']+)["']/gi,
  ))
    out.push(m[1]);
  // meta content holds URLs (og:image) and plain words; keep only the URLs.
  for (const m of html.matchAll(
    /\bcontent\s*=\s*["'](https?:\/\/[^"']+)["']/gi,
  ))
    out.push(m[1]);
  for (const m of html.matchAll(
    /\b(?:srcset|data-srcset)\s*=\s*["']([^"']+)["']/gi,
  ))
    for (const part of m[1].split(",")) out.push(part.trim().split(/\s+/)[0]);
  out.push(...cssLinks(html));
  return out.map(decodeEntities).filter(Boolean);
}

/** @param {string} css */
export function cssLinks(css) {
  const out = [];
  for (const m of css.matchAll(/url\(\s*["']?([^"')]+)["']?\s*\)/gi))
    out.push(m[1]);
  for (const m of css.matchAll(/@import\s+["']([^"']+)["']/gi)) out.push(m[1]);
  return out;
}

/** Absolute URLs in JSON or XML (sitemaps, the WordPress REST API). @param {string} text */
export function absoluteLinks(text) {
  return [
    ...text.replaceAll("\\/", "/").matchAll(/https?:\/\/[^\s"'<>\\)]+/g),
  ].map((m) => decodeEntities(m[0]));
}

function selfTest() {
  const f = filePath;
  assert.equal(f("https://a.b/", "html"), path.join("a.b", "index.html"));
  assert.equal(
    f("https://a.b/about", "html"),
    path.join("a.b", "about", "index.html"),
  );
  assert.equal(
    f("https://a.b/x/p.html", "html"),
    path.join("a.b", "x", "p.html"),
  );
  assert.equal(
    f("https://a.b/i/a.png?v=1&w=2", ""),
    path.join("a.b", "i", "a__v_1_w_2.png"),
  );
  assert.equal(
    f("https://a.b/wp-json/wp/v2/pages?page=2", "json"),
    path.join("a.b", "wp-json", "wp", "v2", "pages__page_2.json"),
  );
  // Traversal attempts stay inside the host folder.
  assert.equal(
    f("https://a.b/%2e%2e/%2e%2e/etc/passwd", ""),
    path.join("a.b", "etc", "passwd"),
  );
  assert.equal(f("https://a.b/a%2F..%2Fb", ""), path.join("a.b", "a_.._b"));
  assert.equal(
    htmlToText("<p>Hi &amp; <b>you</b></p><script>x()</script><p>ก&#3586;</p>"),
    "Hi & you\nกข",
  );
  assert.deepEqual(
    extractLinks(
      `<a href="/a?x=1&#038;y=2">a</a><img src='b.png' srcset="c.png 1x, d.png 2x"><meta content="width=device-width"><meta content="https://a.b/og.png"><div style="background:url('e.jpg')">`,
    ),
    ["/a?x=1&y=2", "b.png", "https://a.b/og.png", "c.png", "d.png", "e.jpg"],
  );
  assert.deepEqual(
    absoluteLinks('{"link":"https:\\/\\/a.b\\/p\\/"}<loc>https://a.b/q</loc>'),
    ["https://a.b/p/", "https://a.b/q"],
  );
  console.log("self-test ok");
}

async function main() {
  const startHost = new URL(START).host;
  const seen = new Set();
  /** @type {{url: string, from: string}[]} */
  const queue = [];
  /** @type {Record<string, any>[]} */
  const records = [];

  /** @param {string} raw @param {string} base */
  const enqueue = (raw, base) => {
    let u;
    try {
      u = new URL(raw.trim(), base);
    } catch {
      return;
    }
    if (!/^https?:$/.test(u.protocol)) return;
    u.hash = "";
    if (u.host !== startHost && !ASSET_EXT.test(u.pathname)) return;
    if (SKIP.test(u.href) || seen.has(u.href) || seen.size >= MAX_URLS) return;
    seen.add(u.href);
    queue.push({ url: u.href, from: base });
  };

  /** @param {string} rel @param {Buffer | string} data */
  const save = async (rel, data) => {
    const file = path.join(OUT, rel);
    await mkdir(path.dirname(file), { recursive: true });
    await writeFile(file, data);
  };

  /** @param {{url: string, from: string}} item */
  const visit = async ({ url, from }) => {
    /** @type {Record<string, any>} */
    const rec = { url, from };
    records.push(rec);
    try {
      await new Promise((r) => setTimeout(r, 150));
      const res = await fetch(url, {
        headers: { "user-agent": UA },
        signal: AbortSignal.timeout(60_000),
      });
      rec.status = res.status;
      rec.type = (res.headers.get("content-type") ?? "").split(";")[0].trim();
      if (res.url !== url) rec.finalUrl = res.url;
      if (!res.ok) return;
      if (Number(res.headers.get("content-length")) > MAX_BYTES) {
        rec.skipped = "over 30 MB";
        await res.body?.cancel();
        return;
      }
      const buf = Buffer.from(await res.arrayBuffer());
      rec.bytes = buf.length;
      if (buf.length > MAX_BYTES) {
        rec.skipped = "over 30 MB";
        return;
      }
      const kind = /html/.test(rec.type)
        ? "html"
        : /json/.test(rec.type)
          ? "json"
          : "";
      const rel = filePath(res.url, kind);
      rec.file = path.join("mirror", rel);
      await save(rec.file, buf);

      const onSite = new URL(res.url).host === startHost;
      if (kind === "html" && onSite) {
        const html = buf.toString("utf8");
        rec.title = decodeEntities(
          html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1] ?? "",
        ).trim();
        const text = htmlToText(html);
        rec.textChars = text.length;
        await save(path.join("text", `${rel}.txt`), text);
        for (const l of extractLinks(html)) enqueue(l, res.url);
      } else if (/css/.test(rec.type)) {
        for (const l of cssLinks(buf.toString("utf8"))) enqueue(l, res.url);
      } else if (onSite && (kind === "json" || /xml/.test(rec.type))) {
        const text = buf.toString("utf8");
        for (const l of absoluteLinks(text)) enqueue(l, res.url);
        // WordPress REST lists come 100 at a time; a full page means more.
        const u = new URL(res.url);
        if (
          u.searchParams.get("per_page") === "100" &&
          Array.isArray(JSON.parse(text)) &&
          JSON.parse(text).length === 100
        ) {
          u.searchParams.set(
            "page",
            String(Number(u.searchParams.get("page") ?? 1) + 1),
          );
          enqueue(u.href, res.url);
        }
      }
    } catch (e) {
      rec.error = String(/** @type {any} */ (e)?.cause?.message ?? e);
      console.error(`FAIL ${url}: ${rec.error}`);
    } finally {
      if (records.length % 50 === 0)
        console.log(`${records.length} fetched, ${queue.length} queued`);
    }
  };

  enqueue(START, START);
  for (const p of [
    "/sitemap.xml",
    "/sitemap_index.xml",
    "/wp-sitemap.xml",
    "/robots.txt",
    ...["pages", "posts", "media", "categories", "tags"].map(
      (t) => `/wp-json/wp/v2/${t}?per_page=100&page=1`,
    ),
  ])
    enqueue(p, START);

  await new Promise((resolve) => {
    let active = 0;
    const pump = () => {
      if (!queue.length && !active) return resolve(undefined);
      while (active < CONCURRENCY && queue.length) {
        active++;
        visit(
          /** @type {{url: string, from: string}} */ (queue.shift()),
        ).finally(() => {
          active--;
          pump();
        });
      }
    };
    pump();
  });

  records.sort((a, b) => a.url.localeCompare(b.url));
  await save("inventory.json", `${JSON.stringify(records, null, 2)}\n`);

  const saved = records.filter((r) => r.file);
  const pages = saved.filter((r) => r.title !== undefined);
  const bad = records.filter((r) => !r.file);
  const mb = saved.reduce((n, r) => n + r.bytes, 0) / 1024 / 1024;
  console.log(
    `\nDone: ${records.length} URLs, ${saved.length} saved (${pages.length} pages), ${mb.toFixed(1)} MB, ${bad.length} not saved.`,
  );
  /** @type {Record<string, number>} */
  const why = {};
  for (const r of bad) {
    const k = r.skipped ?? (r.error ? "network error" : `HTTP ${r.status}`);
    why[k] = (why[k] ?? 0) + 1;
  }
  if (bad.length) console.log("Not saved:", why);
  if (seen.size >= MAX_URLS)
    console.log(
      `Stopped at the ${MAX_URLS} URL limit; the mirror is incomplete.`,
    );
  const thin = pages.filter((r) => r.textChars < 200).length;
  if (thin)
    console.log(
      `${thin} pages have under 200 characters of text (may need a browser render).`,
    );
}

if (process.argv.includes("--self-test")) selfTest();
else await main();
