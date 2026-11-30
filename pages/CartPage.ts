import { Page, Locator } from '@playwright/test';

export class CartPage {
  readonly page: Page;
  readonly cartTable: Locator;
  readonly itemRow: Locator;
  readonly quantity: Locator;
  readonly itemPrice: Locator;
  readonly lineTotal: Locator;
  readonly cartTotal: Locator;

  constructor(page: Page) {
    this.page = page;
    this.cartTable = page.getByRole('table');
    this.itemRow = this.cartTable.locator('tbody tr').first();
    this.quantity = this.itemRow.getByRole('spinbutton');
    this.itemPrice = this.itemRow.locator('td').nth(2);
    this.lineTotal = this.itemRow.locator('td').nth(3);
    this.cartTotal = page.locator('[data-test="cart-total"]');
  }

  itemRowByName(name: string): Locator {
    return this.cartTable.locator('tbody tr', { hasText: name });
  }

  quantityForItem(name: string): Locator {
    return this.itemRowByName(name).getByRole('spinbutton');
  }
}
