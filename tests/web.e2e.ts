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
