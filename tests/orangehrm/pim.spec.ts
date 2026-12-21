import {test, expect} from '@playwright/test';
import { env } from '@src/config/env';
import { createUniqueEmployee } from '@src/data/users';
import { PimPage } from '@src/pages/orangehrm/PimPage';


test.describe('OrangeHRM - PIM Employee Management', () => {
  let pimPage!:PimPage;
  // shared across test and afterEach so cleanup knows which Id to delete
  let createdEmpId: string | undefined;

  test.beforeEach(async ({ page }) => {
    // reset state so Id from prev test never leaks into the next one
    createdEmpId = undefined;
    pimPage = new PimPage(page);
    await page.goto(env.hrmBaseUrl, {waitUntil: 'domcontentloaded'});
    
  });

test('Create employee and find it in Employee list', async ({ page }) => {
    const employee = createUniqueEmployee();
    await pimPage.addEmployee();

    // capture the final saved Id for assertions and teardown
    const generatedId = await pimPage.fillEmpDetails(employee);
    createdEmpId = generatedId;

    // verify the newly created employee in the Employee List 
    const row = await pimPage.empListSearch(generatedId);
    await expect(row).toBeVisible();
    await expect(row).toContainText(employee.firstName);
    await expect(row).toContainText(employee.lastName);
  });

  test.afterEach(async ({page}, testInfo) =>{
    console.log('afterEach createdEmpId:', createdEmpId, 'url:', page.url());
    // skip cleanup if the test failed before an employee was actually saved
    if (!createdEmpId) {
      return;
    }

    const cleanupPimPage = new PimPage(page);
    try {
      await cleanupPimPage.deleteEmployeeById(createdEmpId);
    } catch (cleanupError) {
      // log and attach teardown issues without hiding the primary test failure
      const message = `Cleanup failed for employeeId "${createdEmpId}": ${String(cleanupError)}`;
      console.warn(message);
      await testInfo.attach('cleanup-warning', {
        body: message,
        contentType: 'text/plain',
      });
    } finally {
      // always clear the ID after teardown finishes
      createdEmpId = undefined;
    }
  });
});