import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage'; // Adjust path if your pages folder is elsewhere

test('C1 Search by name', async ({ page }) => {
  const homePage = new HomePage(page);
  await homePage.goto();

  await homePage.searchFor('pliers');

  const titles = await homePage.productNames.allTextContents();

  // 1. Make sure at least one product came back
  expect(titles.length).toBeGreaterThan(0);

  // 2. Make sure EVERY returned product contains "pliers"
  for (const title of titles) {
    expect(title.toLowerCase()).toContain('pliers');
  }
});