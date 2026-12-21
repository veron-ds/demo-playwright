import { test, expect } from '@playwright/test';
import { standardUser } from '@src/data/users';
import { LoginPage } from '@src/pages/saucedemo/LoginPage';
import { InventoryPage } from '@src/pages/saucedemo/InventoryPage';


test.describe('Inventory - Cart Actions', () => {
  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page); 
    await loginPage.goto();    
    await loginPage.login(standardUser); 
  });

 //add to cart
test('add to cart button adds an item to the cart', async ({ page }) => {
    const inventoryPage = new InventoryPage(page);
    await inventoryPage.addItemToCart('Sauce Labs Bike Light'); 
    await expect(inventoryPage.cartBadge).toHaveText('1');
  });

});