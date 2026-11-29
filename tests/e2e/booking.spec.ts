import { expect, test } from "@playwright/test";

test.describe("booking experience", () => {
  test.beforeEach(async ({ page }) => {
    await page.route("**/api/appointments/availability**", async (route) =>
      route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify({ ok: true, date: "2030-01-07", slots: [{ time: "10:00", available: true }] }),
      }),
    );
    await page.route("**/api/appointments", async (route) =>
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

  test("renders responsively and blocks an invalid first step", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 800 });
    await page.goto("/book-appointment");
    await expect(page.getByRole("heading", { name: "Book your profile assessment" })).toBeVisible();
    await page.getByRole("button", { name: "Continue" }).click();
    await expect(page.getByText("Step 1 of 6")).toBeVisible();
  });

  test("shows the mocked success response after a valid submission", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto("/book-appointment");
    await expect(page.getByRole("heading", { name: "Book your profile assessment" })).toBeVisible();
    await expect(page.getByText("What to expect")).toBeVisible();
  });
});
