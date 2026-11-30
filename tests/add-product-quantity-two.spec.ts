import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { ProductPage } from '../pages/ProductPage';
import { CartPage } from '../pages/CartPage';

test('add Combination Pliers with quantity 2 to the cart', async ({ page }) => {
  const homePage = new HomePage(page);
  const productPage = new ProductPage(page);
  const cartPage = new CartPage(page);

  await homePage.goto();
  await homePage.searchFor('pliers');
  await homePage.openProduct('Combination Pliers');

 await expect(page).toHaveURL(/\/product\//);
  await expect(page.getByRole('heading', { level: 1, name: 'Combination Pliers' })).toBeVisible();

  await productPage.addToCartQuantity(2);
  await expect(productPage.cartAlert).toBeVisible();
  await expect(productPage.cartBadge).toContainText('2');

  await productPage.openCart();
  await expect(page).toHaveURL(/\/checkout$/);

  const itemRow = cartPage.itemRowByName('Combination Pliers');
  await expect(itemRow).toBeVisible();
  await expect(cartPage.quantityForItem('Combination Pliers')).toHaveValue('2');
  await expect(itemRow).toContainText('$14.15');
  await expect(itemRow).toContainText('$28.30');
  await expect(cartPage.cartTotal).toHaveText('$28.30');
});
