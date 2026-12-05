import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class LoginPage extends BasePage {
  readonly registerLink: Locator;
  readonly loginUsernameInput: Locator;
  readonly loginPasswordInput: Locator;
  readonly loginButton: Locator;
  readonly logoutLink: Locator;
  readonly accountsOverviewLink: Locator;

  constructor(page: Page) {
    super(page);
    this.registerLink = page.getByRole('link', { name: 'Register' });
    this.loginUsernameInput = page.locator('input[name="username"]');
    this.loginPasswordInput = page.locator('input[name="password"]');
    this.loginButton = page.locator('input[value="Log In"]');
    this.logoutLink = page.locator('#leftPanel').getByRole('link', { name: 'Log Out' });
    this.accountsOverviewLink = page.locator('#leftPanel').getByRole('link', { name: 'Accounts Overview' });
  }

  async navigate(): Promise<void> {
    await this.navigateTo('/parabank/index.htm');
  }

  async clickRegister(): Promise<void> {
    await this.clickElement(this.registerLink, 'Register Link');
    await this.expectUrlMatch(/register/);
  }

  async login(username: string, password: string): Promise<void> {
    await this.fillElement(this.loginUsernameInput, username, 'Username Input');
    await this.fillElement(this.loginPasswordInput, password, 'Password Input', { secret: true });
    await this.clickElement(this.loginButton, 'Login Button');
    await this.expectVisible(this.logoutLink, 'Log Out Link');
  }

  async logout(): Promise<void> {
    await this.clickElement(this.logoutLink, 'Log Out Link');
    await this.expectVisible(this.loginButton, 'Login Button');
  }
}
