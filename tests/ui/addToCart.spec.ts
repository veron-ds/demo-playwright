import { test, expect } from '@playwright/test';
import { standardUser } from '@src/data/users';
import { LoginPage } from '@src/pages/LoginPage';
import { InventoryPage } from '@src/pages/InventoryPage';


test.describe('Inventory - Cart Actions', () => {
  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page); //instantiate the LoginPage class
    await loginPage.goto(); //navigate to the login page    
    await loginPage.login(standardUser); //log in with standard user credentials

    // await page.goto('/');
    // await page.getByTestId('username').fill(standardUser.username); //log in
    // await page.getByTestId('password').fill(standardUser.password);
    // await page.getByTestId('login-button').click();
  });

 //add to cart
test('add to cart button adds an item to the cart', async ({ page }) => {
    const inventoryPage = new InventoryPage(page); //instantiate the InventoryPage class
    await inventoryPage.addItemToCart('Sauce Labs Bike Light'); //add item to cart
    await expect(inventoryPage.cartBadge).toHaveText('1');
    // await page.getByTestId('inventory-item').filter({ hasText: 'Sauce Labs Bike Light' }).getByRole('button', { name: 'Add to cart' }).click();
    // await expect(page.getByTestId('shopping-cart-badge')).toHaveText('1');
  });

});