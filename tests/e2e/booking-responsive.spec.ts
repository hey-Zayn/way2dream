import { expect, test } from "@playwright/test";

const viewports = [320, 360, 375, 414, 768, 1024, 1280, 1536];

test.describe("booking responsive shell", () => {
  test.beforeEach(async ({ page }) => {
    await page.route("**/api/appointments/availability**", (route) =>
      route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify({ ok: true, date: "2030-01-07", slots: [{ time: "10:00", available: true }] }),
      }),
    );
    await page.route("**/api/appointments", (route) =>
      route.fulfill({
        status: 201,
        contentType: "application/json",
        body: JSON.stringify({
          ok: true,
          referenceCode: "W2D-ABC234",
          appointment: { date: "2030-01-07", timeSlot: "10:00", consultationType: "VIDEO", planId: "CONSULTATION" },
        }),
      }),
    );
  });

  for (const width of viewports) {
    test(`fits ${width}px without horizontal overflow`, async ({ page }) => {
      await page.setViewportSize({ width, height: 800 });
      await page.goto("/book-appointment");
      await expect(page.getByRole("heading", { name: "Book your profile assessment" })).toBeVisible();
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
      await expect(page.getByRole("button", { name: "Continue" })).toBeVisible();
      const fontSize = await page
        .locator("input")
        .first()
        .evaluate((element) => Number.parseFloat(getComputedStyle(element).fontSize));
      expect(fontSize).toBeGreaterThanOrEqual(16);
      await page.screenshot({ path: `test-results/booking-ui/${width}-step1.png`, fullPage: true });
    });
  }
});

test.describe("Pakistan timezone", () => {
  test.use({ timezoneId: "Asia/Karachi" });

  test("focuses the current step heading", async ({ page }) => {
    await page.goto("/book-appointment");
    await expect(page.getByText("Step 1 of 6")).toBeVisible();
    await expect(page.getByRole("heading", { name: "Tell us about yourself" })).toBeFocused();
  });
});
