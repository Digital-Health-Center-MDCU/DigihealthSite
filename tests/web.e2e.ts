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
