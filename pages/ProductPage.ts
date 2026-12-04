import { Page, Locator, expect } from '@playwright/test';

export class ProductPage {
  readonly page: Page;
  readonly quantity: Locator;
  readonly increaseQuantity: Locator;
  readonly decreaseQuantity: Locator;
  readonly addToCart: Locator;
  readonly cartLink: Locator;
  readonly cartBadge: Locator;
  readonly cartAlert: Locator;

  constructor(page: Page) {
    this.page = page;
    this.quantity = page.getByRole('spinbutton', { name: 'Quantity' });
    this.increaseQuantity = page.getByRole('button', { name: 'Increase quantity' });
    this.decreaseQuantity = page.getByRole('button', { name: 'Decrease quantity' });
    this.addToCart = page.getByRole('button', { name: 'Add to cart' });
    this.cartLink = page.getByRole('link', { name: /cart/i });
        this.cartBadge = page.locator('[data-test="cart-quantity"]');
    this.cartAlert = page.getByText('Product added to shopping cart.');
  }

  async setQuantity(quantity: number) {
    await expect(this.quantity).toBeVisible();
    const currentQuantity = Number(await this.quantity.inputValue());

    if (quantity > currentQuantity) {
      for (let index = currentQuantity; index < quantity; index++) {
        await this.increaseQuantity.click();
      }
    } else if (quantity < currentQuantity) {
      for (let index = currentQuantity; index > quantity; index--) {
        await this.decreaseQuantity.click();
      }
    }

    await expect(this.quantity).toHaveValue(String(quantity));
  }

  async addToCartQuantity(quantity: number) {
    await this.setQuantity(quantity);
    await this.addToCart.click();
  }

  async openCart() {
    await expect(this.cartBadge).toBeVisible();
    await this.cartLink.click();
  }
}
