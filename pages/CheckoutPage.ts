import { Page } from '@playwright/test';

export class CheckoutPage {
  constructor(private page: Page) {}

  async clickContinue() {
    await this.page.locator('[data-test="continue"]').click();
  }

  async getErrorMessage() {
    return this.page.locator('[data-test="error"]').textContent();
  }

  async fillForm(firstName: string, lastName: string, zip: string) {
    await this.page.locator('[data-test="firstName"]').fill(firstName);
    await this.page.locator('[data-test="lastName"]').fill(lastName);
    await this.page.locator('[data-test="postalCode"]').fill(zip);
  }

  async getItemTotal() {
    return this.page.locator('.summary_subtotal_label').textContent();
  }

  async getTax() {
    return this.page.locator('.summary_tax_label').textContent();
  }

  async getTotal() {
    return this.page.locator('.summary_total_label').textContent();
  }

  async clickFinish() {
    await this.page.locator('[data-test="finish"]').click();
  }

  async getSuccessMessage() {
    return this.page.locator('.complete-header').textContent();
  }
}