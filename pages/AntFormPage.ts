import { Page, expect } from '@playwright/test';

export class AntFormPage {
  constructor(private page: Page) {}

  async goto() {
    await this.page.goto('https://ant-design-form-test.harith-610.workers.dev');
  }

  private async clickDropdown(id: string) {
    await this.page.locator(`#${id}`).locator('..').locator('..').click();
  }

  private async selectVisibleOption(title: string) {
    const option = this.page.locator(`.ant-select-dropdown:visible .ant-select-item-option[title="${title}"]`);
    await option.waitFor({ state: 'visible', timeout: 10000 });
    await option.click();
  }

  private async selectFirstVisibleOption() {
    const option = this.page.locator(`.ant-select-dropdown:visible .ant-select-item-option`).first();
    await option.waitFor({ state: 'visible', timeout: 15000 });
    await expect(option).toBeVisible();
    await option.click();
  }

  private async waitForDropdownToClose() {
    await this.page.waitForSelector('.ant-select-dropdown:visible', { state: 'detached', timeout: 5000 }).catch(() => {});
    await this.page.waitForTimeout(4000);
  }

  // Step 1 - Booking Information
  async selectBillingCustomer(value: string) {
    await this.clickDropdown('billingCustomer');
    await this.selectVisibleOption(value);
    await this.waitForDropdownToClose();
  }

  async selectBookingType(value: string) {
    await this.clickDropdown('bookingType');
    await this.selectVisibleOption(value);
    await this.waitForDropdownToClose();
  }

  async fillReferences(value: string) {
    await this.page.locator('#references').fill(value);
  }

  async fillCustomerSo(value: string) {
    await this.page.locator('#customerSo').fill(value);
  }

  async fillCustRefs(value: string) {
    await this.page.locator('#custRefs').fill(value);
  }

  async fillCommodity(value: string) {
    await this.page.locator('#commodity').fill(value);
  }

  async fillShipperRequiredDate(value: string) {
    await this.page.locator('#shipperRequiredDate').fill(value);
    await this.page.keyboard.press('Escape');
  }

  async selectTruckType(value: string) {
    await this.clickDropdown('truckType');
    await this.selectVisibleOption(value);
    await this.waitForDropdownToClose();
  }

  async clickNext() {
    await this.page.locator('button:has-text("Next")').click();
  }

  async clickBack() {
    await this.page.locator('button:has-text("Back")').click();
  }

  // Step 2 - Job Information
  async selectJobType(value: string) {
    await this.clickDropdown('jobType');
    await this.selectVisibleOption(value);
    await this.waitForDropdownToClose();
  }

  async selectTripOrderFormat(value: string) {
    await this.clickDropdown('tripOrderFormat');
    await this.selectVisibleOption(value);
    await this.waitForDropdownToClose();
  }

  async fillFromCompany(value: string) {
    await this.page.locator('#fromCompany').click();
    await this.page.locator('#fromCompany').fill(value);
    await this.page.waitForSelector('.ant-select-dropdown:visible .ant-select-item-option', { timeout: 10000 });
    await this.selectFirstVisibleOption();
    await this.waitForDropdownToClose();
  }

  async fillToCompany(value: string) {
    await this.page.locator('#toCompany').click();
    await this.page.locator('#toCompany').fill(value);
    await this.page.waitForSelector('.ant-select-dropdown:visible .ant-select-item-option', { timeout: 15000 });
    await this.selectFirstVisibleOption();
    await this.waitForDropdownToClose();
  }

  async fillFromAddress(value: string) {
    await this.page.locator('#fromAddress').click();
    await this.page.locator('#fromAddress').fill(value);
    await this.page.waitForSelector('.ant-select-dropdown:visible .ant-select-item-option', { timeout: 15000 });
    await this.selectFirstVisibleOption();
    await this.waitForDropdownToClose();
  }

  async fillToAddress(value: string) {
    await this.page.locator('#toAddress').click();
    await this.page.locator('#toAddress').fill(value);
    await this.page.waitForSelector('.ant-select-dropdown:visible .ant-select-item-option', { timeout: 15000 });
    await this.selectFirstVisibleOption();
    await this.waitForDropdownToClose();
  }

  async clickSubmit() {
    await this.page.locator('button:has-text("Submit")').click();
  }
}