import {Page, Locator} from '@playwright/test';
import { Credentials } from '@src/data/users';
export class LoginPage {
  readonly page: Page;
  //declare locator properties
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;

  constructor(page: Page) {
    this.page = page;
    // assign locator using getByTestId method 
    this.usernameInput = page.getByTestId('username');
    this.passwordInput = page.getByTestId('password');
    this.loginButton = page.getByTestId('login-button');
  } 
  // async login (user: Credentials) method
  async login(user: Credentials) {
    await this.usernameInput.fill(user.username);
    await this.passwordInput.fill(user.password);
    await this.loginButton.click();
  }
  async goto(){
    await this.page.goto('/');
  } 
}