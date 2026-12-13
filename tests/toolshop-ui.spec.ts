import { test, expect } from "@playwright/test";
import { HomePage } from "../pages/HomePage";

test.describe("Toolshop UI Smoke Tests", () => {
  test("home page displays the expected title", async ({ page }) => {
    const homePage = new HomePage(page);
    await homePage.goto();

    await expect(page).toHaveTitle(
      "Practice Software Testing - Toolshop - v5.0",
    );
  });

  test('searching for "pliers" returns only matching pliers products', async ({
    page,
  }) => {
    const homePage = new HomePage(page);
    await homePage.goto();
    await homePage.searchFor("pliers");

    await expect(
      page.getByRole("heading", { name: "Searched for: pliers" }),
    ).toBeVisible();
    await expect(homePage.productNames).not.toHaveCount(0);
    await expect(
      homePage.productNames.filter({ hasNotText: /plier/i }),
    ).toHaveCount(0);
  });

  test('invalid login is rejected with "Invalid email or password"', async ({
    page,
  }) => {
    await page.goto("/auth/login");

    await page.getByLabel("Email address").fill("wrong.user@example.com");
    await page.getByPlaceholder("Your password").fill("WrongPassword123!");
    await page.getByRole("button", { name: "Login" }).click();

    await expect(page.getByText("Invalid email or password")).toBeVisible();
  });
});
