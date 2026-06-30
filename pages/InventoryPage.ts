import { Page } from '@playwright/test';

export class InventoryPage {
  constructor(private page: Page) {}

  async addToCartByName(itemName: string) {
    const id = itemName.toLowerCase().replace(/ /g, '-').replace(/\(|\)/g, '');
    await this.page.locator(`[data-test="add-to-cart-${id}"]`).click();
  }

  async getCartCount() {
    return this.page.locator('.shopping_cart_badge').textContent();
  }

  async goToCart() {
    await this.page.locator('.shopping_cart_link').click();
  }

  async sortBy(option: string) {
    await this.page.locator('.product_sort_container').selectOption(option);
  }

  async getItemNames() {
    return this.page.locator('.inventory_item_name').allTextContents();
  }

  async getItemPrices() {
    const prices = await this.page.locator('.inventory_item_price').allTextContents();
    return prices.map(p => parseFloat(p.replace('$', '')));
  }
}