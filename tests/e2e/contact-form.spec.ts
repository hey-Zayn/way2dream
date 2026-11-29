import { expect, test } from "@playwright/test";

test("contact page loads with a single h1", async ({ page }) => {
  await page.goto("/contact");
  await expect(page).toHaveURL(/\/contact$/);
  await expect(page.locator("h1")).toHaveText("Let’s make your next step clearer.");
  await expect(page.locator("h1")).toHaveCount(1);
});

test("invalid submit shows inline errors", async ({ page }) => {
  await page.goto("/contact");
  await page.getByRole("button", { name: "Send message" }).last().click();
  await expect(page.getByRole("alert").first()).toBeVisible();
});

test("mocked contact submission shows success", async ({ page }) => {
  await page.route("**/api/contact", async (route) => route.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify({ ok: true, message: "Thanks, we will reply soon." }) }));
  await page.goto("/contact");
  await page.getByLabel("Name *").fill("Aisha Khan");
  await page.getByLabel("Email *").fill("aisha@example.com");
  await page.getByLabel("Subject *").fill("Student visa guidance");
  await page.getByLabel("Message *").fill("I would like to understand the next steps for my application.");
  await page.getByRole("button", { name: "Send message" }).last().click();
  await expect(page.getByText("Thanks, we will reply soon.")).toBeVisible();
});
