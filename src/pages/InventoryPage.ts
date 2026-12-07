import { Locator, Page } from '@playwright/test';

export class InventoryPage {
  readonly page: Page;
  readonly inventoryItem: Locator;
  readonly cartBadge: Locator;
  readonly cartLink: Locator;
  readonly sortDropdown: Locator;
  readonly itemPrices: Locator;
  readonly itemNames: Locator;

  constructor(page: Page) {
    this.page = page;
    this.inventoryItem = page.getByTestId('inventory-item');
    this.cartBadge = page.getByTestId('shopping-cart-badge');
    this.cartLink = page.getByTestId('shopping-cart-link');
    this.sortDropdown = page.getByTestId('product-sort-container');
    this.itemPrices = page.getByTestId('inventory-item-price');
    this.itemNames = page.getByTestId('inventory-item-name');
  }

  async addItemToCart(itemName: string): Promise<void> {
    await this.inventoryItem.filter({ hasText: itemName }).getByRole('button', { name: 'Add to cart' }).click();
  }
  async viewCart(): Promise<void> {
    await this.cartLink.click();
  }

  async sortBy(option: string): Promise<void> {
    await this.sortDropdown.selectOption(option); 
  } //method that selects a sorting option from the dropdown

  async getItemPrices(): Promise<number[]> {
    const prices = await this.itemPrices.allTextContents();
    return prices.map(price => parseFloat(price.replace('$', '')));
  } //method that returns an array of item prices as numbers
  
  async getItemNames(): Promise<string[]> {
    return await this.itemNames.allTextContents();
  } //method that returns an array of item names as strings
}