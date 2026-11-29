import { expect, test } from "@playwright/test";

test("navbar booking button opens the appointment page", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: "Book Appointment", exact: true }).click();
  await expect(page).toHaveURL(/\/book-appointment$/);
});
