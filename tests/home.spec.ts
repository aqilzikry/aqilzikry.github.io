import { expect, test } from "@playwright/test";

test.describe("Home page", () => {
  test("zone letters jump to their sections", async ({ page }) => {
    await page.setViewportSize({ width: 1360, height: 860 });
    await page.goto("/");

    for (const [key, zone] of [["c", "projects"], ["F", "contact"], ["a", "about"]]) {
      await page.keyboard.press(key);
      await expect(page).toHaveURL(new RegExp(`#${zone}$`));
      await expect(page.locator(`#${zone}`)).toBeInViewport();
    }
  });

  test("hero revision table links to every role", async ({ page }) => {
    await page.goto("/");

    await expect(page.getByRole("heading", { level: 1, name: "Aqilzikry Arman" })).toBeVisible();
    const rows = page.locator(".rev-table tbody a");
    await expect(rows).toHaveCount(5);
    for (let rev = 1; rev <= 5; rev++) {
      await expect(page.locator(`.rev-table a[href="#rev-${rev}"]`)).toHaveCount(1);
      await expect(page.locator(`#rev-${rev}`)).toHaveCount(1);
    }
    await expect(page.locator(".rev-table tr.current")).toContainText("RBC");
  });

  test("sticky drawing follows the role being read on desktop", async ({ page }) => {
    await page.setViewportSize({ width: 1360, height: 860 });
    await page.goto("/");

    const sheet = page.locator("[data-sheet]");
    await expect(sheet).toBeVisible();
    await expect(sheet.locator('.frame[data-rev="1"]')).toHaveClass(/\bon\b/);

    for (const rev of [4, 2, 5]) {
      await page.evaluate((n) => {
        const el = document.getElementById(`rev-${n}`)!;
        window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - window.innerHeight * 0.42);
      }, rev);
      await expect(sheet.locator(`.frame[data-rev="${rev}"]`)).toHaveClass(/\bon\b/);
      await expect(sheet.locator(".frame.on")).toHaveCount(1);
      await expect(sheet.locator(`[data-strip="${rev}"]`)).toBeVisible();
      await expect(sheet.locator(`[data-go="${rev}"]`)).toHaveClass(/\bon\b/);
      await expect(page.locator(`#rev-${rev}`)).toHaveClass(/\bactive\b/);
    }
  });

  test("phones get inline drawings and no sideways scroll", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");

    await expect(page.locator("[data-sheet]")).toBeHidden();
    await expect(page.locator("#rev-1 .mini svg")).toBeVisible();
    await expect(page.locator(".mini svg")).toHaveCount(5);

    await page.locator("#contact").scrollIntoViewIfNeeded();
    await page.waitForTimeout(700);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
  });

  test("every drawing outlines my scope", async ({ page }) => {
    await page.goto("/");
    const scopes = await page.locator("[data-sheet] svg.dw").getAttribute("data-scopes");
    const parsed = JSON.parse(scopes ?? "{}");
    expect(Object.keys(parsed)).toEqual(["1", "2", "3", "4", "5"]);
    for (const box of Object.values(parsed) as { w: number; h: number }[]) {
      expect(box.w).toBeGreaterThan(0);
      expect(box.h).toBeGreaterThan(0);
    }
  });
});
