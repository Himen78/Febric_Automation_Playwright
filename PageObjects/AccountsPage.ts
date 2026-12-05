import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class AccountsPage extends BasePage {
  readonly accountsOverviewLink: Locator;
  readonly accountTable: Locator;

  constructor(page: Page) {
    super(page);
    this.accountsOverviewLink = page.locator('#leftPanel').getByRole('link', { name: 'Accounts Overview' });
    this.accountTable = page.locator('table#accountTable');
  }

  /** The overview row for one account. */
  accountRow(accountNumber: string): Locator {
    return this.accountTable
      .locator('tbody tr')
      .filter({ has: this.page.getByRole('link', { name: accountNumber, exact: true }) });
  }

  async openOverview(): Promise<void> {
    await this.clickElement(this.accountsOverviewLink, 'Accounts Overview Link');
    await this.expectUrlMatch(/overview/);
    await this.expectVisible(this.accountTable, 'Account Table');
  }

  /** Checks the account is listed with a currency balance and returns that balance text, e.g. "$100.00". */
  async validateBalanceForAccount(accountNumber: string): Promise<string> {
    await this.openOverview();
    const balanceCell = this.accountRow(accountNumber).locator('td').nth(1);
    await this.expectText(balanceCell, /^-?\$[\d,]+\.\d{2}$/, `Balance for ${accountNumber}`);
    return this.getText(balanceCell, `Balance for ${accountNumber}`);
  }
}
