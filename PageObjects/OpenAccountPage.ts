import { Locator, Page, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export enum AccountType {
  Checking = '0',
  Savings = '1',
}

export class OpenAccountPage extends BasePage {
  readonly openAccountLink: Locator;
  readonly accountTypeSelect: Locator;
  readonly fromAccountSelect: Locator;
  readonly openNewAccountButton: Locator;
  readonly newAccountNumber: Locator;

  constructor(page: Page) {
    super(page);
    this.openAccountLink = page.locator('#leftPanel').getByRole('link', { name: 'Open New Account' });
    this.accountTypeSelect = page.locator('select#type');
    this.fromAccountSelect = page.locator('select#fromAccountId');
    this.openNewAccountButton = page.locator('input[value="Open New Account"]');
    this.newAccountNumber = page.locator('a#newAccountId');
  }

  /** Opens a new account funded from the first existing account and returns its number. */
  async openNewAccount(type: AccountType = AccountType.Savings): Promise<string> {
    await this.clickElement(this.openAccountLink, 'Open Account Link');
    await this.expectUrlMatch(/openaccount/);

    await this.selectOption(this.accountTypeSelect, type, 'Account Type Select');
    // The funding-account list is filled by an AJAX call; submitting before it loads fails silently.
    await expect(this.fromAccountSelect.locator('option')).not.toHaveCount(0);

    await this.clickElement(this.openNewAccountButton, 'Open New Account Button');
    return this.getText(this.newAccountNumber, 'New Account Number');
  }

  async openNewSavingsAccount(): Promise<string> {
    return this.openNewAccount(AccountType.Savings);
  }
}
