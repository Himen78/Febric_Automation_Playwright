import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class AccountsPage extends BasePage {
  readonly accountsOverviewLink: Locator;
  readonly balanceTable: Locator;

  constructor(page: Page) {
    super(page);
    this.accountsOverviewLink = page.locator('text=Accounts Overview');
    this.balanceTable = page.locator('table#accountTable');
  }

  async validateBalanceForAccount(accountNumber: string) {
    await this.clickElement(this.accountsOverviewLink, 'Accounts Overview Link');
    await this.expectUrlMatch(/overview/);

    await expect(this.balanceTable).toBeVisible();

    const accountRow = this.page.locator(`//a[normalize-space()='${accountNumber}']`);
    await expect(accountRow).toBeVisible();

    const balanceText = await accountRow.innerText();
    expect(balanceText).not.toBe('');
    console.log(`Balance for account ${accountNumber}: ${balanceText}`);
    await this.page.waitForTimeout(2000);
  }
}
