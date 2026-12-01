import { expect, test, type Page } from "@playwright/test";

const viewports = [320, 375, 640, 768, 1024, 1280, 1536];

async function mockBookingApi(page: Page) {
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
}

async function assertStepLayout(page: Page, step: number) {
  await expect(page.getByRole("heading", { name: step === 1 ? "Tell us about yourself" : /./ }).first()).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  const controls = page.locator("input, [data-slot='select-trigger'], .phone-field");
  const heights = await controls.evaluateAll((items) => items.map((item) => item.getBoundingClientRect().height));
  expect(heights.every((height) => height >= 44 && height <= 64)).toBe(true);
  const continueButton = page.getByRole("button", { name: "Continue" });
  await expect(continueButton).toBeVisible();
  expect(await continueButton.evaluate((item) => item.getBoundingClientRect().height)).toBeGreaterThanOrEqual(44);
  if (step > 1) await expect(page.getByRole("button", { name: "Back" })).toBeVisible();
  await page.screenshot({
    path: `test-results/booking-ui/${await page.evaluate(() => window.innerWidth)}-step${step}.png`,
    fullPage: true,
  });
}

test.describe("booking layout geometry", () => {
  for (const width of viewports) {
    test(`step one controls fit at ${width}px`, async ({ page }) => {
      await mockBookingApi(page);
      await page.setViewportSize({ width, height: 800 });
      await page.goto("/book-appointment");
      await assertStepLayout(page, 1);
      if (width >= 1024) await expect(page.locator("nav[aria-label='Booking progress'] li span").nth(1)).toBeVisible();
    });
  }
});
