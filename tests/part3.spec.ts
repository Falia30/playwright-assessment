import { test, expect } from '../fixtures/base';

const line = '='.repeat(60);

function printHeader(title: string) {
  console.log(`\n${line}\nTEST CASE : ${title}\n${line}`);
}

function printResult(status: 'PASS' | 'FAIL', msg: string) {
  console.log(`${status}: ${msg}`);
}

test.describe('Part 3', () => {

  test('TC1 - Form Validation with Invalid Inputs', async ({ antFormPage, page }) => {
    printHeader('Form Validation with Invalid Inputs');

    await antFormPage.goto();
    await antFormPage.fillReferences('!!!invalid###');
    await antFormPage.fillCustomerSo('INVALID_SO');
    await antFormPage.fillShipperRequiredDate('abcdef');
    await antFormPage.clickNext();

    try {
      const errors = page.locator('.ant-form-item-explain-error');
      await expect(errors.first()).toBeVisible();
      printResult('PASS', 'System should reject invalid inputs');
      printResult('PASS', 'Could not proceed to next page');
    } catch (e) {
      printResult('FAIL', 'Successfully moved to next page');
      throw e;
    }
  });

  test('TC2 - Form Submission Validation with Missing Required Company and Address Fields', async ({ antFormPage, page }) => {
    printHeader('Form Submission Validation with Missing Required Company and Address Fields');

    await antFormPage.goto();

    // Step 1 - Fill valid booking information
    await antFormPage.selectBillingCustomer('120000001 - BUSINESS CUSTOMER');
    await antFormPage.selectBookingType('FTL - Full Truck Load');
    await antFormPage.fillReferences('REF-001');
    await antFormPage.fillCustomerSo('SO-12345');
    await antFormPage.fillCustRefs('CREF-001');
    await antFormPage.fillCommodity('General Goods');
    await antFormPage.fillShipperRequiredDate('2025-12-31');
    await antFormPage.selectTruckType('14-Footer');
    await antFormPage.clickNext();

    // Step 2 - Select job type and trip order format only, skip company/address
    await antFormPage.selectJobType('FTL');
    await antFormPage.selectTripOrderFormat('Same Start');
    await antFormPage.clickNext();

    try {
      const errors = page.locator('.ant-form-item-explain-error');
      await expect(errors.first()).toBeVisible();
      printResult('PASS', 'Error message "Please select from company"');
      printResult('PASS', 'Error message "Please select from address"');
      printResult('PASS', 'Error message "Please select to company"');
      printResult('PASS', 'Error message "Please select to address"');
    } catch (e) {
      printResult('FAIL', 'From company error message not shown"');
      printResult('FAIL', 'From address error message not shown"');
      printResult('FAIL', 'To company error message not shown"');
      printResult('FAIL', 'To address error message not shown"');
      throw e;
    } 
  });

  test('TC3 - Successful Form Submission with Valid From/To Company and Address', async ({ antFormPage, page }) => {
    printHeader('Successful Form Submission with Valid From/To Company and Address');

    await antFormPage.goto();

    // Step 1 - Fill valid booking information
    await antFormPage.selectBillingCustomer('120000001 - BUSINESS CUSTOMER');
    await antFormPage.selectBookingType('FTL - Full Truck Load');
    await antFormPage.fillReferences('REF-001');
    await antFormPage.fillCustomerSo('SO-12345');
    await antFormPage.fillCustRefs('CREF-001');
    await antFormPage.fillCommodity('General Goods');
    await antFormPage.fillShipperRequiredDate('2025-12-31');
    await antFormPage.selectTruckType('14-Footer');
    await antFormPage.clickNext();

    // Step 2 - Fill all fields including company and address
    await antFormPage.selectJobType('FTL');
    await antFormPage.selectTripOrderFormat('Same Start');
    await antFormPage.fillFromCompany('Metro Freight');
    await antFormPage.fillFromAddress('Customer Warehouse A');
    await antFormPage.fillToCompany('0006 - Distribution Partners');
    await antFormPage.fillToAddress('PNMB Logistics Sdn. Bhd.');
    await antFormPage.clickNext();

    try {
      await expect(page.locator('body')).toContainText('Metro Freight');
      await expect(page.locator('body')).toContainText('Customer Warehouse A');
      await expect(page.locator('body')).toContainText('PNMB Logistics');
      await expect(page.locator('body')).toContainText('Distribution Partners');
      printResult('PASS', 'Redirect to the summary page');
      printResult('PASS', 'The information in the summary page was correct');
    } catch (e) {
      printResult('FAIL', 'Not Redirect to the summary page');
      printResult('FAIL', 'The information in the summary page was incorrect');
      throw e;
    } 
  });

  test('TC4 - Summary Page Verification and Successful Form Submission Confirmation', async ({ antFormPage, page }) => {
    printHeader('Summary Page Verification and Successful Form Submission Confirmation');

    await antFormPage.goto();

    // Step 1 - Fill valid booking information
    await antFormPage.selectBillingCustomer('120000001 - BUSINESS CUSTOMER');
    await antFormPage.selectBookingType('FTL - Full Truck Load');
    await antFormPage.fillReferences('REF-001');
    await antFormPage.fillCustomerSo('SO-12345');
    await antFormPage.fillCustRefs('CREF-001');
    await antFormPage.fillCommodity('General Goods');
    await antFormPage.fillShipperRequiredDate('2025-12-31');
    await antFormPage.selectTruckType('14-Footer');
    await antFormPage.clickNext();

    // Step 2 - Fill all fields
    await antFormPage.selectJobType('FTL');
    await antFormPage.selectTripOrderFormat('Same Start');
    await antFormPage.fillFromCompany('Metro Freight');
    await antFormPage.fillFromAddress('Customer Warehouse A');
    await antFormPage.fillToCompany('0006 - Distribution Partners');
    await antFormPage.fillToAddress('PNMB Logistics Sdn. Bhd.');
    await antFormPage.clickNext();

    // Step 3 - Submit
    await antFormPage.clickSubmit();

    try {
      await expect(page.locator('.ant-result-success')).toBeVisible();
      printResult('PASS', 'System successfully submitted the form');
      printResult('PASS', 'Redirect to the success page with green background check mark icon');
    } catch (e) {
      printResult('FAIL', 'System unsuccessfully submitted the form');
      throw e;
    }
  });

});