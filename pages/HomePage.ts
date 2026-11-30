import { Page, Locator, expect } from '@playwright/test';

export class HomePage {
  readonly page: Page;
  readonly searchInput: Locator;
  readonly searchButton: Locator;
  readonly productNames: Locator;
  readonly sortDropdown: Locator;
  readonly productPrices: Locator;
  readonly sortingCompleted: Locator;

  constructor(page: Page) {
    this.page = page;
    // User-facing locators
    this.searchInput = page.getByPlaceholder('Search');
    this.searchButton = page.getByRole('button', { name: 'Search' });
    this.productNames = page.locator('[data-test="product-name"]');
    this.sortDropdown = page.getByLabel('sort');
    this.productPrices = page.locator('[data-test="product-price"]');
    this.sortingCompleted = page.locator('[data-test="sorting_completed"]');
  }

  // Action 1: Navigate to the catalog page
  async goto() {
    await this.page.goto('https://practicesoftwaretesting.com/');
  }

  // Action 2: Type a search keyword and click Search
  async searchFor(term: string) {
    await this.searchInput.fill(term);
    // Wait for the search API response so we never read stale products
    const searchResponse = this.page.waitForResponse(
      (res) => res.url().includes('/products/search') && res.status() === 200
    );
    
    await this.searchButton.click();
    await searchResponse;
  }
  // Action 3: Choose a sort option and wait until sorting has finished
  async sortBy(option: string) {
    await this.sortDropdown.selectOption({ label: option });
    await expect(this.sortingCompleted).toBeVisible();
}

  // Helper 1: Get a specific product card by its visible name
  productCardByName(name: string): Locator {
    return this.page.locator('.card', { hasText: name });
  }

  // Helper 4: Open a specific product from the catalog
  async openProduct(name: string) {
    await this.productCardByName(name).click();
  }

  // Helper 2: Get the "Out of stock" badge inside that specific product card
  outOfStockBadgeForProduct(name: string): Locator {
    return this.productCardByName(name).locator('[data-test="out-of-stock"]');
  }
  
  // Helper 3: Read all prices on the page as numbers
  async getPrices(): Promise<number[]> {
    const texts = await this.productPrices.allTextContents();
    return texts.map(text => Number(text.replace(/[^0-9.]/g, '')));
}
}