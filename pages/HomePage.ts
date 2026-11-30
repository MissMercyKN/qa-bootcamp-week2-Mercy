import { Page, Locator } from '@playwright/test';

export class HomePage {
  readonly page: Page;
  readonly searchInput: Locator;
  readonly searchButton: Locator;
  readonly productNames: Locator;

  constructor(page: Page) {
    this.page = page;
    // User-facing locators
    this.searchInput = page.getByPlaceholder('Search');
    this.searchButton = page.getByRole('button', { name: 'Search' });
    this.productNames = page.locator('[data-test="product-name"]');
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


  // Helper 1: Get a specific product card by its visible name
  productCardByName(name: string): Locator {
    return this.page.locator('.card', { hasText: name });
  }

  // Helper 2: Get the "Out of stock" badge inside that specific product card
  outOfStockBadgeForProduct(name: string): Locator {
    return this.productCardByName(name).locator('[data-test="out-of-stock"]');
  }
  
}