import { test, expect } from '@playwright/test';
import { standardUser} from '@src/data/users';
import { LoginPage } from '@src/pages/saucedemo/LoginPage';   
import { InventoryPage } from "@src/pages/saucedemo/InventoryPage";

test.describe('Sorting', () => {
    let inventoryPage: InventoryPage;

    test.beforeEach(async ({ page }) => {
        const loginPage = new LoginPage(page);
        inventoryPage = new InventoryPage(page);

        await loginPage.goto(); //lands on the login page
        await loginPage.login(standardUser); //log in with standard user credentials
        await expect(inventoryPage.page).toHaveURL(/inventory.html/); //assert that the user is on the inventory page                    
    }); 

test('sort items by price from low to high', async ({ page }) => {
    await inventoryPage.sortBy('lohi');
    const actualPrices = await inventoryPage.getItemPrices();
    const expectedPrices = [...actualPrices].sort((a, b) => a - b);
    expect(actualPrices).toEqual(expectedPrices); //assert that the items are sorted by price from low to high
    });

test('sort items by name from Z to A', async ({ page }) => {  
    await inventoryPage.sortBy('za');
    const actualNames = await inventoryPage.getItemNames();
    const expectedNames = [...actualNames].sort((a, b) => b.localeCompare(a));
    expect(actualNames).toEqual(expectedNames); //assert that the items are sorted z to a
    });
})