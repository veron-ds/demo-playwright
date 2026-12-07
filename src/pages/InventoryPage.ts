import { Locator, Page } from '@playwright/test';

export class InventoryPage {
  readonly page: Page;
  readonly inventoryItem: Locator;
  readonly cartBadge: Locator;
  readonly cartLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.inventoryItem = page.getByTestId('inventory-item');
    this.cartBadge = page.getByTestId('shopping-cart-badge');
    this.cartLink = page.getByTestId('shopping-cart-link');
  }

  async addItemToCart(itemName: string): Promise<void> {
    await this.inventoryItem.filter({ hasText: itemName }).getByRole('button', { name: 'Add to cart' }).click();
  }
  async viewCart(): Promise<void> {
    await this.cartLink.click();
  }
}