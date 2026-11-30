import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';

test('C3 Sort products by price (Low - High)', async ({ page }) => {
  const homePage = new HomePage(page);
  await homePage.goto();

  // Choose the sort option; sortBy waits until sorting has finished
  await homePage.sortBy('Price (Low - High)');

  // Read the prices as numbers
  const prices = await homePage.getPrices();

  // At least 2 prices, otherwise "sorted" proves nothing
  expect(prices.length).toBeGreaterThanOrEqual(2);

  // Every price is equal to or higher than the one before it
  for (let i = 1; i < prices.length; i++) {
    expect(prices[i]).toBeGreaterThanOrEqual(prices[i - 1]);
  }
});