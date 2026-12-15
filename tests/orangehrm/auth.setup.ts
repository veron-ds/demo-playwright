import {test as setup, expect} from '@playwright/test';
import { env } from '@src/config/env';
import { HrmLoginPage } from '@src/pages/orangehrm/HrmLoginPage';

setup.describe('OrangeHRM Authentication', () => {
    setup.beforeEach(async ({ page }) => {
        await new HrmLoginPage(page).goto();
    });

setup('authenticate and save state for OrangeHRM', async ({ page }) => {
    const loginPage = new HrmLoginPage(page);
    await loginPage.login(env.hrmAdminUser, env.hrmAdminPassword); 
    await expect(page).toHaveURL(/dashboard/);
    await page.context().storageState({ path: 'playwright/.auth/hrm-admin.json' });
    })    
  
})