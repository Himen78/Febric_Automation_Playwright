import { Locator, Page } from "@playwright/test";
import { BasePage } from './BasePage';

export class LoginPage extends BasePage {
  readonly registerLink: Locator;
  readonly loginUsernameInput: Locator;
  readonly loginPasswordInput: Locator;
  readonly loginButton: Locator;
  readonly logoutLink: Locator;
  readonly accountsOverview: Locator;

  constructor(page: Page) {
    super(page);
    this.registerLink = page.locator('text=Register');
    this.loginUsernameInput = page.locator('input[name="username"]');
    this.loginPasswordInput = page.locator('input[name="password"]');
    this.loginButton = page.locator('input[value="Log In"]');
    this.logoutLink = page.locator('text=Log Out');
    this.accountsOverview = page.locator('text=Accounts Overview');
  }

  async navigate() {
    await this.navigateTo('/');
  }

  async clickRegister() {
    await this.clickElement(this.registerLink, 'Register Link');
  }

  async login(username: string, password: string) {
    await this.fillElement(this.loginUsernameInput, username, 'Username Input');
    await this.fillElement(this.loginPasswordInput, password, 'Password Input');
    await this.clickElement(this.loginButton, 'Login Button');
  }

  async logout() {
    await this.clickElement(this.logoutLink, 'Log Out Link');
  }
}