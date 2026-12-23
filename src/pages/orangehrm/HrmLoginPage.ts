import {Locator, Page} from '@playwright/test';
import {env} from '@src/config/env';

    export class HrmLoginPage {
        readonly page: Page;
        readonly usernameInput: Locator;
        readonly passwordInput: Locator;
        readonly loginButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.usernameInput = page.getByPlaceholder('username');
        this.passwordInput = page.getByPlaceholder('password');
        this.loginButton = page.getByRole('button', { name: 'Login' });
   }

   async goto() {
        const response = await this.page.goto(env.hrmBaseUrl, {
            waitUntil: 'domcontentloaded',
            timeout: 45_000    });
            
    if (!response || response.status() >= 500) {
        throw new Error(`OrangeHRM navigation failed with status ${response?.status() ?? 'no response'}`);
    }
   }       

    async login(username: string, password: string) {
        await this.usernameInput.fill(username);
        await this.passwordInput.fill(password);
        await this.loginButton.click();
    }
}