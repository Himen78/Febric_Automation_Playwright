import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';
import transferData from '../fixtures/transferData.json';

export class TransferFundsPage extends BasePage {
  readonly transferFundsLink: Locator;
  readonly amountInput: Locator;
  readonly fromAccountSelect: Locator;
  readonly toAccountSelect: Locator;
  readonly transferButton: Locator;
  readonly confirmationHeader: Locator;

  constructor(page: Page) {
    super(page);
    this.transferFundsLink = page.locator('//a[normalize-space()="Transfer Funds"]');
    this.amountInput = page.locator('//input[@id="amount"]');
    this.fromAccountSelect = page.locator('//select[@id="fromAccountId"]');
    this.toAccountSelect = page.locator('select#toAccountId');
    this.transferButton = page.locator('input.button');
    this.confirmationHeader = page.getByText('Transfer Complete!');
  }

  async navigateToTransferPage() {
    await expect(this.transferFundsLink).toBeVisible();
    await this.clickElement(this.transferFundsLink, 'Transfer Funds Link');
    await expect(this.fromAccountSelect).toBeVisible();
    await expect(this.amountInput).toBeVisible();
    await expect(this.toAccountSelect).toBeVisible();
    await expect(this.transferButton).toBeVisible();
  }

  async getAvailableAccounts(): Promise<string[]> {
    await this.navigateToTransferPage();
    await this.fromAccountSelect.locator('option').first().waitFor({ state: 'attached', timeout: 5000 });
    const options = await this.fromAccountSelect.locator('option').all();
    const accountIds: string[] = [];
    for (const option of options) {
      const value = await option.getAttribute('value');
      if (value) {
        accountIds.push(value);
      }
    }
    console.log('Available accounts:', accountIds);
    return accountIds;
  }

  async transferFunds(fromAccount: string, toAccount: string, amount: string) {
    await expect(this.amountInput).toBeVisible();
    await this.fillElement(this.amountInput, amount, 'Amount Input');
    await this.expectValue(this.amountInput, amount, 'Amount Input');

    await expect(this.fromAccountSelect).toBeVisible();
    await this.selectOption(this.fromAccountSelect, fromAccount, 'From Account Select');
    await this.expectValue(this.fromAccountSelect, fromAccount, 'From Account Select');

    await expect(this.toAccountSelect).toBeVisible();
    await this.selectOption(this.toAccountSelect, toAccount, 'To Account Select');
    await this.expectValue(this.toAccountSelect, toAccount, 'To Account Select');

    await expect(this.transferButton).toBeVisible();
    await this.clickElement(this.transferButton, 'Transfer Button');

    await expect(this.confirmationHeader).toBeVisible();
    await this.expectText(this.confirmationHeader, transferData.transferCompleteValText, 'Confirmation Header');
  }
}
