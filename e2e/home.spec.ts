import { test, expect } from "@playwright/test";

test("homepage has title and buttons", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: /next\.js \+ tailwind \+ shadcn\/ui/i })).toBeVisible();
  await expect(page.getByRole("button", { name: /primary/i })).toBeVisible();
});