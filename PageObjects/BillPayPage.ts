import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';
import billPayData from '../fixtures/billPayData.json';

export class BillPayPage extends BasePage {
  readonly billPayLink: Locator;
  readonly payeeName: Locator;
  readonly address: Locator;
  readonly city: Locator;
  readonly state: Locator;
  readonly zipCode: Locator;
  readonly phone: Locator;
  readonly account: Locator;
  readonly verifyAccount: Locator;
  readonly amount: Locator;
  readonly fromAccount: Locator;
  readonly sendPaymentButton: Locator;
  readonly confirmationMessage: Locator;

  constructor(page: Page) {
    super(page);
    this.billPayLink = page.locator('#leftPanel').getByRole('link', { name: 'Bill Pay' });
    this.payeeName = page.locator('input[name="payee.name"]');
    this.address = page.locator('input[name="payee.address.street"]');
    this.city = page.locator('input[name="payee.address.city"]');
    this.state = page.locator('input[name="payee.address.state"]');
    this.zipCode = page.locator('input[name="payee.address.zipCode"]');
    this.phone = page.locator('input[name="payee.phoneNumber"]');
    this.account = page.locator('input[name="payee.accountNumber"]');
    this.verifyAccount = page.locator('input[name="verifyAccount"]');
    this.amount = page.locator('input[name="amount"]');
    this.fromAccount = page.locator('select[name="fromAccountId"]');
    this.sendPaymentButton = page.locator('input[value="Send Payment"]');
    this.confirmationMessage = page.getByRole('heading', { name: billPayData.confirmationMessage });
  }

  async payBill(fromAccount: string, amount: string) {
    await this.clickElement(this.billPayLink, 'Bill Pay Link');
    await this.expectUrlMatch(/billpay/);

    await this.fillElement(this.payeeName, billPayData.payeeName, 'Payee Name');
    await this.expectValue(this.payeeName, billPayData.payeeName, 'Payee Name');

    await this.fillElement(this.address, billPayData.address, 'Address');
    await this.expectValue(this.address, billPayData.address, 'Address');

    await this.fillElement(this.city, billPayData.city, 'City');
    await this.expectValue(this.city, billPayData.city, 'City');

    await this.fillElement(this.state, billPayData.state, 'State');
    await this.expectValue(this.state, billPayData.state, 'State');

    await this.fillElement(this.zipCode, billPayData.zipCode, 'Zip Code');
    await this.expectValue(this.zipCode, billPayData.zipCode, 'Zip Code');

    await this.fillElement(this.phone, billPayData.phone, 'Phone');
    await this.expectValue(this.phone, billPayData.phone, 'Phone');

    await this.fillElement(this.account, billPayData.account, 'Account');
    await this.expectValue(this.account, billPayData.account, 'Account');

    await this.fillElement(this.verifyAccount, billPayData.verifyAccount, 'Verify Account');
    await this.expectValue(this.verifyAccount, billPayData.verifyAccount, 'Verify Account');

    await this.fillElement(this.amount, amount, 'Amount');
    await this.expectValue(this.amount, amount, 'Amount');

    await this.selectOption(this.fromAccount, fromAccount, 'From Account');
    await this.expectValue(this.fromAccount, fromAccount, 'From Account');

    // Check the API call itself: ParaBank shows a generic error page when it fails, which hides the real status.
    const billPayResponse = this.page.waitForResponse((res) => res.url().includes('/services_proxy/bank/billpay'));
    await this.clickElement(this.sendPaymentButton, 'Send Payment Button');
    const response = await billPayResponse;
    expect(response.ok(), `Bill Pay API returned ${response.status()}: ${await response.text()}`).toBeTruthy();

    await this.expectVisible(this.confirmationMessage, 'Confirmation Message');
  }
}
