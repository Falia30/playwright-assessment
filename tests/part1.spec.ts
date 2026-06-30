import { test, expect } from '../fixtures/base';

const line = '='.repeat(60);

function printHeader(title: string) {
  console.log(`\n${line}\nTEST CASE : ${title}\n${line}`);
}

function printResult(status: 'PASS' | 'FAIL', msg: string) {
  console.log(`${status}: ${msg}`);
}

test.describe('Part 1', () => {

  test('TC1 - Login with Valid Standard User Credentials', async ({ loginPage, page }) => {
    printHeader('Login with Valid Standard User Credentials');

    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce');

    try {
      await expect(page).toHaveURL(/inventory/);
      printResult('PASS', 'Login was successful');
      printResult('PASS', 'Redirect to the product page');
    } catch (e) {
      printResult('FAIL', 'Login was unsuccessful');
      throw e;
    } 
  });

  test('TC2 - Add Multiple Products to Cart and Verify Cart Badge Count', async ({ loginPage, inventoryPage }) => {
    printHeader('Add Multiple Products to Cart and Verify Cart Badge Count');

    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce');
    await inventoryPage.addToCartByName('sauce-labs-bolt-t-shirt');
    await inventoryPage.addToCartByName('sauce-labs-fleece-jacket');
    await inventoryPage.addToCartByName('sauce-labs-onesie');

    const count = await inventoryPage.getCartCount();

    try {
      expect(count).toBe('3');
      printResult('PASS', 'Cart badge to have number 3');
    } catch (e) {
      printResult('FAIL', 'Cart badge did not show 3');
      throw e;
    } 
  });

  test('TC3 - Checkout Form Validation with Empty User Information Fields', async ({ loginPage, inventoryPage, cartPage, checkoutPage }) => {
    printHeader('Checkout Form Validation with Empty User Information Fields');

    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce');
    await inventoryPage.addToCartByName('sauce-labs-bolt-t-shirt');
    await inventoryPage.goToCart();
    await cartPage.clickCheckout();
    await checkoutPage.clickContinue();

    const error = await checkoutPage.getErrorMessage();

    try {
      expect(error).toContain('First Name is required');
      printResult('PASS', 'Error message displayed — First Name is required"');
    } catch (e) {
      printResult('FAIL', 'Expected error message not shown');
      throw e;
    } 
  });

  test('TC4 - Order Summary Verification of Item Total, Tax, and Grand Total', async ({ loginPage, inventoryPage, cartPage, checkoutPage, page }) => {
    printHeader('Order Summary Verification and Validation of Item Total, Tax, and Grand Total');

    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce');
    await inventoryPage.addToCartByName('sauce-labs-bolt-t-shirt');
    await inventoryPage.addToCartByName('sauce-labs-fleece-jacket');
    await inventoryPage.addToCartByName('sauce-labs-onesie');
    await inventoryPage.goToCart();
    await cartPage.clickCheckout();
    await checkoutPage.fillForm('Fatin', 'Alya', '16210');
    await checkoutPage.clickContinue();

    const itemTotal = await checkoutPage.getItemTotal();
    const tax = await checkoutPage.getTax();
    const total = await checkoutPage.getTotal();

    try {
      await expect(page).toHaveURL(/checkout-step-two/);
      printResult('PASS', 'Redirect to the overview page');
      expect(itemTotal).toContain('73.97');
      expect(tax).toContain('5.92');
      expect(total).toContain('79.89');
      printResult('PASS', 'Expected to see item total = 73.97');
      printResult('PASS', 'Expected to see tax = 5.92');
      printResult('PASS', 'Expected to see total = 79.89');
    } catch (e) {
      printResult('FAIL', 'Did not redirect to overview page and order summary values did not match expected');
      throw e;
    }
  });

  test('TC5 - Successful Order Completion and Confirmation Message Display', async ({ loginPage, inventoryPage, cartPage, checkoutPage }) => {
    printHeader('Successful Order Completion and Confirmation Message Display');

    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce');
    await inventoryPage.addToCartByName('sauce-labs-bolt-t-shirt');
    await inventoryPage.addToCartByName('sauce-labs-fleece-jacket');
    await inventoryPage.addToCartByName('sauce-labs-onesie');
    await inventoryPage.goToCart();
    await cartPage.clickCheckout();
    await checkoutPage.fillForm('Fatin', 'Alya', '16210');
    await checkoutPage.clickContinue();
    await checkoutPage.clickFinish();

    const success = await checkoutPage.getSuccessMessage();

    try {
      expect(success).toContain('Thank you for your order');
      printResult('PASS', 'Checkout was successful');
      printResult('PASS', 'Display message "Thank you for your order!"');
    } catch (e) {
      printResult('FAIL', 'Did not reach checkout complete page');
      printResult('FAIL', 'Success message not displayed"');
      throw e;
    }
  });

});