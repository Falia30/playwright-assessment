import { test, expect } from '../fixtures/base';

const line = '='.repeat(60);

function printHeader(title: string) {
  console.log(`\n${line}\nTEST CASE : ${title}\n${line}`);
}

function printResult(status: 'PASS' | 'FAIL', msg: string) {
  console.log(`${status}: ${msg}`);
}

test.describe('Part 2', () => {

  test('TC1 - Login Failure with Incorrect Password', async ({ loginPage }) => {
    printHeader('Login Failure with Incorrect Password');

    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauuce');

    const error = await loginPage.getErrorMessage();

    try {
      expect(error).toContain('Username and password do not match');
      printResult('PASS', 'Login was unsuccessful');
      printResult('PASS', 'Error message: "Username and password do not match any user in this service"');
    } catch (e) {
      printResult('FAIL', 'Expected error message not shown');
      throw e;
    }
  });

  test('TC2 - Login Validation with Empty Password Field', async ({ loginPage }) => {
    printHeader('Login Validation with Empty Password Field');

    await loginPage.goto();
    await loginPage.login('standard_user', '');

    const error = await loginPage.getErrorMessage();

    try {
      expect(error).toContain('Password is required');
      printResult('PASS', 'Login was unsuccessful');
      printResult('PASS', 'Error message: "Password is required"');
    } catch (e) {
      printResult('FAIL', 'Expected error message not shown');
      throw e;
    } 
  });

  test('TC3 - Login Restriction for Locked Out User Account', async ({ loginPage }) => {
    printHeader('Login Restriction for Locked Out User Account');

    await loginPage.goto();
    await loginPage.login('locked_out_user', 'secret_sauce');

    const error = await loginPage.getErrorMessage();

    try {
      expect(error).toContain('Sorry, this user has been locked out.');
      printResult('PASS', 'Login was unsuccessful');
      printResult('PASS', 'Error message: "Sorry, this user has been locked out."');
    } catch (e) {
      printResult('FAIL', 'Expected locked out error message not shown');
      throw e;
    } 
  });

  test('TC4 - Product Sorting by Price (Low to High) Validation', async ({ loginPage, inventoryPage }) => {
    printHeader('Product Sorting by Price (Low to High) Validation');

    await loginPage.goto();
    await loginPage.login('performance_glitch_user', 'secret_sauce');
    await inventoryPage.sortBy('lohi');

    const prices = await inventoryPage.getItemPrices();
    const sorted = [...prices].sort((a, b) => a - b);

    try {
      expect(prices).toEqual(sorted);
      printResult('PASS', 'The price sort is successful which is from low to high');
    } catch (e) {
      printResult('FAIL', 'Products not sorted correctly by price');
      throw e;
    } 
  });

  test('TC5 - Product Sorting by Name (Z to A) Validation', async ({ loginPage, inventoryPage }) => {
    printHeader('Product Sorting by Name (Z to A) Validation');

    await loginPage.goto();
    await loginPage.login('performance_glitch_user', 'secret_sauce');
    await inventoryPage.sortBy('za');

    const names = await inventoryPage.getItemNames();
    const sorted = [...names].sort((a, b) => b.localeCompare(a));

    try {
      expect(names).toEqual(sorted);
      printResult('PASS', 'The name sort is successful which is from Z to A');
    } catch (e) {
      printResult('FAIL', 'Products not sorted correctly by name Z to A');
      throw e;
    } 
  });

  test('TC6 - Product Sorting by Name (A to Z) and Performance Validation', async ({ loginPage, inventoryPage }) => {
    printHeader('Product Sorting by Name (A to Z) and Performance Validation');

    await loginPage.goto();
    await loginPage.login('performance_glitch_user', 'secret_sauce');

    const start = Date.now();
    await inventoryPage.sortBy('az');
    const duration = Date.now() - start;

    const names = await inventoryPage.getItemNames();
    const sorted = [...names].sort((a, b) => a.localeCompare(b));

    try {
      expect(names).toEqual(sorted);
      printResult('PASS', 'The name sort is successful which is from A to Z');
    } catch (e) {
      printResult('FAIL', 'Products not sorted correctly by name A to Z');
      throw e;
    }

    if (duration < 1000) {
      printResult('PASS', 'Sort completed in less than 1 second');
    } else {
      console.log(`FAIL: Sort took ${duration}ms — exceeded 1 second `);
      throw new Error(`Performance test failed: Sort took ${duration}ms, expected less than 1000ms`);
    }
  });

});