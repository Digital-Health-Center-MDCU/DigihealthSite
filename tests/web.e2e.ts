import { test } from "@e2e-dev/web";
import { expect } from "e2e";

test("app opens", { platforms: ["web"] }, async ({ app, browser }) => {
  await app.open("/");
  await expect(browser.locator("body")).toBeVisible();
});

test("course descriptions and FAQ answers open on tap", {
  platforms: ["web"],
}, async ({ app, browser }) => {
  await app.open("/th");
  await browser
    .locator("summary")
    .filter({ hasText: /^Data Analytics$/ })
    .click();
  await expect(
    browser
      .locator("#courses p")
      .filter({ hasText: /^เริ่มต้นเรียนรู้กระบวนการวิเคราะห์ข้อมูล/ }),
  ).toBeVisible();
  await browser
    .locator("#faq summary")
    .filter({ hasText: /^เกณฑ์ในการสำเร็จการศึกษา/ })
    .click();
  await expect(
    browser
      .locator("#faq li")
      .filter({ hasText: /^ศึกษารายวิชาครบถ้วนตามที่กำหนดในหลักสูตร/ }),
  ).toBeVisible();
});

test("a student work entry opens its article and returns", {
  platforms: ["web"],
}, async ({ app, browser }) => {
  await app.open("/th");
  await browser
    .locator("#work a")
    .filter({ hasText: /ทีม MaMaMate/ })
    .click();
  await expect(
    browser.locator("h1").filter({ hasText: /^ทีม MaMaMate/ }),
  ).toBeVisible();
  await browser
    .locator("a")
    .filter({ hasText: /^กลับไปที่ผลงานนิสิต$/ })
    .click();
  await expect(browser.locator("#work h2")).toBeVisible();
});

// The first click gives whichever mode the test browser is not in, so this checks for a pinned mode, not for dark.
test("the mode button pins the other mode and the choice survives a reload", {
  platforms: ["web"],
}, async ({ app, browser }) => {
  await app.open("/th");
  await browser.locator("button.theme").click();
  await expect(browser.locator("html[data-theme] body")).toBeVisible();
  await app.open("/th");
  await expect(browser.locator("html[data-theme] body")).toBeVisible();
});

// e2e.config.ts marks every other test as a returning visitor; "?intro-test" leaves the visit as a first one.
const skipButton = "button.intro-skip";

test("a first visit shows the intro, Skip removes it and it does not return", {
  platforms: ["web"],
}, async ({ app, browser }) => {
  await app.open("/th?intro-test");
  await browser.locator(skipButton).filter({ hasText: /^ข้าม$/ }).click();
  await browser.locator("html:not([data-intro]) h1").waitFor();
  await app.open("/th?intro-test");
  await expect(browser.locator("h1")).toBeVisible();
  await expect(browser.locator(skipButton)).not.toBeVisible();
});

test("the intro plays and then ends by itself", {
  platforms: ["web"],
  timeout: 30_000,
}, async ({ app, browser }) => {
  await app.open("/en?intro-test");
  await browser
    .locator(skipButton)
    .filter({ hasText: /^Skip$/ })
    .waitFor();
  await browser.locator(".intro-stage canvas").waitFor();
  // Past the two seconds a failed animation is given: only a playing one keeps the cover up.
  await browser.locator("html[data-intro='']").waitFor();
  await new Promise((wait) => setTimeout(wait, 3000));
  await browser.locator("html[data-intro='']").waitFor();
  await browser.locator("html:not([data-intro]) h1").waitFor({ timeout: 9000 });
  await expect(browser.locator(skipButton)).not.toBeVisible();
});

test("the cover lifts when the site's scripts never load", {
  platforms: ["web"],
  timeout: 30_000,
}, async ({ app, browser }) => {
  await browser.route("**/_next/static/**/*.js", (route) => route.abort());
  await app.open("/th?intro-test");
  await browser.locator("html[data-intro]").waitFor();
  await browser.locator("html:not([data-intro]) h1").waitFor({ timeout: 4000 });
  await expect(browser.locator(skipButton)).not.toBeVisible();
});

test("Skip works before the site's scripts have loaded", {
  platforms: ["web"],
}, async ({ app, browser }) => {
  await browser.route("**/_next/static/**/*.js", (route) => route.abort());
  await app.open("/th?intro-test");
  await browser.locator(skipButton).click();
  await browser.locator("html:not([data-intro]) h1").waitFor({ timeout: 1500 });
  await expect(browser.locator(skipButton)).not.toBeVisible();
});

test("a keyboard visitor to a section keeps their place after the intro", {
  platforms: ["web"],
}, async ({ app, browser }) => {
  await app.open("/th?intro-test#admission");
  await browser.locator(skipButton).click();
  await browser.locator("html:not([data-intro]) h1").waitFor();
  expect(await browser.evaluate(() => document.activeElement?.id)).toBe(
    "admission",
  );
});

test("a visitor who asks for reduced motion gets no intro", {
  platforms: ["web"],
}, async ({ app, browser }) => {
  await browser.emulateMedia({ reducedMotion: "reduce" });
  await app.open("/th?intro-test");
  await expect(browser.locator("h1")).toBeVisible();
  await expect(browser.locator(skipButton)).not.toBeVisible();
  expect(await browser.evaluate(() => localStorage.getItem("intro"))).toBe(
    "seen",
  );
});

test("a browser that blocks storage gets no intro", {
  platforms: ["web"],
}, async ({ app, browser }) => {
  await browser.addInitScript(() => {
    Storage.prototype.getItem = () => {
      throw new Error("blocked");
    };
  });
  await app.open("/th?intro-test");
  await expect(browser.locator("h1")).toBeVisible();
  await expect(browser.locator(skipButton)).not.toBeVisible();
});

test("a browser that cannot write to storage gets no intro", {
  platforms: ["web"],
}, async ({ app, browser }) => {
  await browser.addInitScript(() => {
    Storage.prototype.setItem = () => {
      throw new Error("full");
    };
  });
  await app.open("/th?intro-test");
  await expect(browser.locator("h1")).toBeVisible();
  await expect(browser.locator(skipButton)).not.toBeVisible();
});

for (const lang of ["th", "en"]) {
  test(`${lang}: the program's YouTube video sits under the card stunt`, {
    platforms: ["web"],
  }, async ({ app, browser }) => {
    await app.open(`/${lang}`);
    await expect(browser.locator(".hero + #video")).toBeVisible();
    await expect(browser.locator("#video + #program")).toBeVisible();
    await expect(
      browser.locator(
        '#video iframe[src="https://www.youtube-nocookie.com/embed/4rbLItJWFps?start=85"]',
      ),
    ).toBeVisible();
  });
}
