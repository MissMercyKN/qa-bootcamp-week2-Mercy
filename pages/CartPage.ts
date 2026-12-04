import { Page, Locator } from '@playwright/test';

export class CartPage {
  readonly page: Page;
  readonly cartTable: Locator;

  readonly cartTotal: Locator;

  constructor(page: Page) {
    this.page = page;
    this.cartTable = page.getByRole('table');
    this.cartTotal = page.locator('[data-test="cart-total"]');
  }

  itemRowByName(name: string): Locator {
    return this.cartTable.locator('tbody tr', { hasText: name });
  }

  quantityForItem(name: string): Locator {
    return this.itemRowByName(name).getByRole('spinbutton');
  }
}
