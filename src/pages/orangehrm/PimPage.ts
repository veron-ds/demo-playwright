import { Page, Locator, expect } from "@playwright/test";
import { EmpDetails } from '@src/data/users';

    export class PimPage {
        readonly page: Page;
        readonly pimLink: Locator;
        readonly addEmpButton: Locator; 
        readonly empFName: Locator;
        readonly empLName: Locator;
        readonly addEmpIdInput: Locator;
        readonly saveButton: Locator;
        readonly loadingSpinner: Locator;
        readonly empListTab: Locator;
        readonly searchEmpIdInput: Locator;
        readonly searchButton: Locator;
        readonly empTable: Locator;
        readonly empTableRow: Locator;
        readonly confirmDialog: Locator;
        readonly confirmDeleteButton: Locator;
        readonly toastMessage: Locator;
        readonly empListLoader: Locator;
        readonly noRecordsMessage: Locator;


    constructor(page: Page) {
        this.page = page;
        this.pimLink = page.getByRole('link', {name: 'PIM'});
        this.addEmpButton = page.getByRole('button', {name: 'Add'});
        this.empFName = page.getByPlaceholder('First Name');
        this.empLName = page.getByPlaceholder('Last Name');
        this.addEmpIdInput = page.locator('.oxd-input-group').filter({ hasText: 'Employee Id' }).locator('input');
        this.saveButton = page.getByRole('button', { name: 'Save' });
        this.loadingSpinner = page.locator('div.oxd-form-loader');
        this.empListTab = page.getByRole('link', { name: 'Employee List' });
        this.searchEmpIdInput = page.locator('.oxd-input-group').filter({ hasText: 'Employee Id' }).locator('input');
        this.searchButton = page.getByRole('button', {name: 'Search'});
        this.empTable = page.locator('.oxd-table');
        this.empTableRow = this.empTable.locator('.oxd-table-body .oxd-table-row');
        this.confirmDialog = page.locator('.orangehrm-dialog-popup');
        this.confirmDeleteButton = this.confirmDialog.getByRole('button', { name: /Yes, Delete/i });
        this.toastMessage = page.locator('.oxd-toast--success');
        this.empListLoader = page.locator('div.oxd-table-loader');
        this.noRecordsMessage = page.getByText('No Records Found').first();
    }

    async addEmployee(): Promise<void> {
        await this.pimLink.click();
        await this.loadingSpinner.waitFor ({state: 'hidden'});
        await this.addEmpButton.click();
    }

    async fillEmpDetails(Emp: EmpDetails): Promise<string> {
        await this.empFName.fill(Emp.firstName);
        await this.empLName.fill(Emp.lastName);
        await expect(this.addEmpIdInput).not.toBeEmpty();

        let generatedId = await this.addEmpIdInput.inputValue();
        const maxRetries = 3;
        // match either inline duplicate ID text or the 422 "Invalid Parameter" error toast
        const anyError = this.page.getByText(/employee id already exists|invalid parameter/i);

        for (let attempt = 1; attempt <= maxRetries; attempt++) {
        await this.loadingSpinner.waitFor({ state: 'hidden' });
        await this.saveButton.first().click();

        try {
            // wait up to 5s to redirect, indicates save successful
            await this.page.waitForURL('**/viewPersonalDetails/**', {
                waitUntil: 'domcontentloaded',
                timeout: 12000 });
          return generatedId;
        } catch {
            // redirect didn't happen, check if url changed
            if (this.page.url().includes('/viewPersonalDetails/')) {
                return generatedId;
            }
            const errorAppeared = await anyError.waitFor({ state: 'visible', timeout: 2000 })
            .then(() => true).catch(() => false);
        // stop retrying if unrelated error or used up all attempts
           if (!errorAppeared) {
                throw new Error(
                    `Save did not redirect on attempt ${attempt}/${maxRetries} 
                    (ID: ${generatedId}, URL: ${this.page.url()})`
                );
            }

            if (attempt === maxRetries) {
                throw new Error(
                    `Failed to redirect after ${maxRetries} retries (last ID: ${generatedId})`
                );
            }

        generatedId = `E${Math.floor(1000 + Math.random() * 9000)}`;
        await this.addEmpIdInput.clear();
        await this.addEmpIdInput.fill(generatedId);
    }
  }
        // final check so the test fails loudly if it still hasn't navigated after retries
        await this.page.waitForURL('**/viewPersonalDetails/**',
            {waitUntil:'domcontentloaded', timeout: 10000,});
        return generatedId;
}
    async empListSearch (employeeId: string): Promise<Locator> {
        await this.empListTab.click();
        await this.loadingSpinner.waitFor ({state: 'hidden'});
        await this.searchEmpIdInput.fill(employeeId);
        await this.searchButton.click();
        await this.empListLoader.waitFor ({state: 'hidden'});
        
        const matchingRows = this.empTableRow.filter({ hasText: employeeId});
         // wait until the search has settled: either the row or the empty state is showing
        await expect(matchingRows.first().or(this.noRecordsMessage)).toBeVisible();
        await this.empTable.waitFor({state: 'visible'});
        return matchingRows;
        
    }

    async findEmpRow (employeeId: string): Promise<Locator | null>{
        const matchingRows = await this.empListSearch(employeeId);
            if ((await matchingRows.count()) > 0) {
            return matchingRows.first();
            } 
        return null;
    }
    //helper to make scoping to row explicit
    private rowTrashButton (row: Locator): Locator{
        return row.locator('button:has(.bi-trash)');
    }

    async deleteEmployeeById (employeeId: string): Promise<void> {
        const row = await this.findEmpRow(employeeId);

        if (!row) {
            throw new Error(`Could not find employee row for ID "${employeeId}" during delete.`);
        }
        await this.rowTrashButton(row).click();
        await expect(this.confirmDialog).toBeVisible();
        await this.confirmDeleteButton.click();
        await expect(row).toHaveCount(0);
    }
      
    async updateEmployeeName(employeeId: string, firstName: string, lastName: string): Promise<void> {
        const row = await this.findEmpRow(employeeId);
        if (!row) {
            throw new Error(`Could not find employee row for ID "${employeeId}" during update.`);
        }
        await row.click();
        await this.page.waitForURL('**/pim/viewPersonalDetails/empNumber/**');
        await this.loadingSpinner.waitFor({state: 'hidden'});
        await this.empFName.waitFor({state: 'visible'});
        await expect(this.empFName).not.toBeEmpty();
        
        await this.empFName.clear();
        await this.empFName.fill(firstName);
        await this.empLName.clear();
        await this.empLName.fill(lastName);
        await this.saveButton.first().click();
        //save inside the Personal details form
        const personalDetailsForm = this.page.locator('form').filter({has: this.empFName}).first();
        await personalDetailsForm.getByRole('button', {name: 'Save'}).click();
        //await expect(this.toastMessage).toBeVisible({timeout: 10000});
        await this.loadingSpinner.waitFor ({state: 'hidden'});
    }
}
