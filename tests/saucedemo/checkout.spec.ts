import { test, expect } from '@playwright/test';
import { standardUser, valid } from '@src/data/users';
import { LoginPage } from '@src/pages/saucedemo/LoginPage';
import { InventoryPage } from '@src/pages/saucedemo/InventoryPage';
import { CheckoutPage } from '@src/pages/saucedemo/CheckoutPage';

test.describe('Checkout', () => {
    test.beforeEach(async ({ page }) => {
        const loginPage = new LoginPage(page);
        await loginPage.goto(); //lands on the login page
        await loginPage.login(standardUser); //log in with standard user credentials                    
    });    

test('standard user can complete checkout with valid info', async ({ page }) => {
   
    const inventoryPage = new InventoryPage(page);
    await inventoryPage.addItemToCart('Sauce Labs Bike Light');
    await inventoryPage.viewCart();
    const checkoutPage = new CheckoutPage(page);
    await checkoutPage.completeCheckout(valid); //complete checkout with valid info
    await expect(checkoutPage.completeHeader).toHaveText('Thank you for your order!'); //assert that the checkout is complete   
  });

});