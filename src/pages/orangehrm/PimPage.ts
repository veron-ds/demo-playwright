import { Page, Locator, expect } from "@playwright/test";
import { EmpDetails } from '@src/data/users';
import { LegacyCharacterEncoding } from "node:crypto";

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
        this.empTableRow = this.empTable.locator('.oxd-table-row');
        this.confirmDialog = page.locator('.orangehrm-dialog-popup');
        this.confirmDeleteButton = this.confirmDialog.getByRole('button', { name: /Yes, Delete/i });
        this.toastMessage = page.locator('.oxd-toast-container');
        this.empListLoader = page.locator('div.oxd-table-loader');
        this.noRecordsMessage = page.getByText('No Records Found').first();
    }

    async addEmployee(): Promise<void> {
        await this.pimLink.click();
        await this.loadingSpinner.waitFor ({state: 'hidden'});
        await this.addEmpButton.click();
    }

    async fillEmpDetails (Emp: EmpDetails): Promise<string> {
        await this.empFName.fill(Emp.firstName);
        await this.empLName.fill(Emp.lastName);
        await expect(this.addEmpIdInput).not.toBeEmpty();
        const originalId = await this.addEmpIdInput.inputValue();
        let generatedId = originalId;
      

        const duplicateIdError = this.page.getByText('Employee Id already exists');
        const maxRetries = 3;
        for (let attempt = 1; attempt <= maxRetries; attempt++){
            await this.loadingSpinner.waitFor ({state: 'hidden'});
            await this.saveButton.click();    

        // Wait until either navigation to personal details starts or the duplicate ID error appears
        await Promise.race([
            this.page.waitForURL('**/viewPersonalDetails/**', { timeout: 10000 }).catch(() => null),
            duplicateIdError.waitFor({ state: 'visible', timeout: 3000 }).catch(() => null),
        ]);

       if (/\/viewPersonalDetails\//.test(this.page.url())) {
        return generatedId;
        }
        
       // stop if this isn't a duplicate ID issue or we have used all retry attempts
       if (!(await duplicateIdError.isVisible()) || attempt === maxRetries) {
            break;
        }
             // always slice from originalId to stay within 10char ID limit
            const baseId = originalId.slice(0,8)
            // generate a 2-digit suffix to resolve duplicate Id collisions
            const suffix = Math.floor(Math.random() * 90 + 10); 
            generatedId = `${baseId}${suffix}`;

            await this.addEmpIdInput.clear();
            await this.addEmpIdInput.fill(generatedId);
            await expect(this.addEmpIdInput).toHaveValue(generatedId);
         
        }
        // final confirmation to check any failure after maxRetries is still reported
        await this.page.waitForURL('**/viewPersonalDetails/**');
        return generatedId;
    }

    async empListSearch (employeeId: string): Promise<Locator> {
        await this.empListTab.click();
        await this.loadingSpinner.waitFor ({state: 'hidden'});
        await this.searchEmpIdInput.fill(employeeId)
        await this.searchButton.click();
        await this.empListLoader.waitFor ({state: 'hidden'})
        
        const matchingRows = this.empTableRow.filter({ hasText: employeeId});
         // wait until the search has settled: either the row or the empty state is showing
        await expect(matchingRows.first().or(this.noRecordsMessage)).toBeVisible();

        return matchingRows;
    }

    async findEmpRow (employeeId: string): Promise<Locator | null>{
        // seach for employee row by Id and return matching row if present
        await this.empTable.waitFor({state: 'visible'});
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
}
    
