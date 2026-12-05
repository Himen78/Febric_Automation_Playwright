import { Locator, Page, expect } from '@playwright/test';
import { BasePage } from './BasePage';
import transferData from '../fixtures/transferData.json';
import { Logger } from '../Utils/logger';

export class TransferFundsPage extends BasePage {
  readonly transferFundsLink: Locator;
  readonly amountInput: Locator;
  readonly fromAccountSelect: Locator;
  readonly toAccountSelect: Locator;
  readonly transferButton: Locator;
  readonly confirmationHeader: Locator;

  constructor(page: Page) {
    super(page);
    this.transferFundsLink = page.locator('#leftPanel').getByRole('link', { name: 'Transfer Funds' });
    this.amountInput = page.locator('input#amount');
    this.fromAccountSelect = page.locator('select#fromAccountId');
    this.toAccountSelect = page.locator('select#toAccountId');
    this.transferButton = page.locator('input[value="Transfer"]');
    this.confirmationHeader = page.getByRole('heading', { name: transferData.transferCompleteValText });
  }

  async navigateToTransferPage(): Promise<void> {
    await this.clickElement(this.transferFundsLink, 'Transfer Funds Link');
    await this.expectUrlMatch(/transfer/);
    await this.expectVisible(this.amountInput, 'Amount Input');
  }

  /** Opens the transfer page and returns the account ids offered as sources. */
  async getAvailableAccounts(): Promise<string[]> {
    await this.navigateToTransferPage();
    const options = this.fromAccountSelect.locator('option');
    // Populated by AJAX after page load.
    await expect(options).not.toHaveCount(0);
    const accountIds = (await options.evaluateAll((els) => els.map((el) => (el as HTMLOptionElement).value))).filter(
      Boolean,
    );
    Logger.info(`Available accounts: ${accountIds.join(', ')}`);
    return accountIds;
  }

  async transferFunds(fromAccount: string, toAccount: string, amount: string): Promise<void> {
    await this.fillElement(this.amountInput, amount, 'Amount Input');
    await this.expectValue(this.amountInput, amount, 'Amount Input');

    await this.selectOption(this.fromAccountSelect, fromAccount, 'From Account Select');
    await this.expectValue(this.fromAccountSelect, fromAccount, 'From Account Select');

    await this.selectOption(this.toAccountSelect, toAccount, 'To Account Select');
    await this.expectValue(this.toAccountSelect, toAccount, 'To Account Select');

    await this.clickElement(this.transferButton, 'Transfer Button');
    await this.expectVisible(this.confirmationHeader, 'Transfer Complete Header');
  }
}
