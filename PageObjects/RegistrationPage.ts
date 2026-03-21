import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';
import userData from '../fixtures/registrationData.json';

export class RegistrationPage extends BasePage {
  readonly firstName: Locator;
  readonly lastName: Locator;
  readonly address: Locator;
  readonly city: Locator;
  readonly state: Locator;
  readonly zipCode: Locator;
  readonly phoneNumber: Locator;
  readonly ssn: Locator;
  readonly username: Locator;
  readonly password: Locator;
  readonly confirmPassword: Locator;
  readonly registerButton: Locator;
  readonly welcomeText: Locator;

  constructor(page: Page) {
    super(page);
    this.firstName = page.locator('input[name="customer.firstName"]');
    this.lastName = page.locator('input[name="customer.lastName"]');
    this.address = page.locator('input[name="customer.address.street"]');
    this.city = page.locator('input[name="customer.address.city"]');
    this.state = page.locator('input[name="customer.address.state"]');
    this.zipCode = page.locator('input[name="customer.address.zipCode"]');
    this.phoneNumber = page.locator('input[name="customer.phoneNumber"]');
    this.ssn = page.locator('input[name="customer.ssn"]');
    this.username = page.locator('input[name="customer.username"]');
    this.password = page.locator('input[name="customer.password"]');
    this.confirmPassword = page.locator('input[name="repeatedPassword"]');
    this.registerButton = page.locator('input[value="Register"]');
    this.welcomeText = page.locator('.title');
  }

  async registerNewUser(username: string, password: string) {
    await expect(this.firstName).toBeVisible();
    await this.fillElement(this.firstName, userData.firstName, 'First Name');
    await this.expectValue(this.firstName, userData.firstName, 'First Name');

    await expect(this.lastName).toBeVisible();
    await this.fillElement(this.lastName, userData.lastName, 'Last Name');
    await this.expectValue(this.lastName, userData.lastName, 'Last Name');

    await expect(this.address).toBeVisible();
    await this.fillElement(this.address, userData.address, 'Address');
    await this.expectValue(this.address, userData.address, 'Address');

    await expect(this.city).toBeVisible();
    await this.fillElement(this.city, userData.city, 'City');
    await this.expectValue(this.city, userData.city, 'City');

    await expect(this.state).toBeVisible();
    await this.fillElement(this.state, userData.state, 'State');
    await this.expectValue(this.state, userData.state, 'State');

    await expect(this.zipCode).toBeVisible();
    await this.fillElement(this.zipCode, userData.zipCode, 'Zip Code');
    await this.expectValue(this.zipCode, userData.zipCode, 'Zip Code');

    await expect(this.phoneNumber).toBeVisible();
    await this.fillElement(this.phoneNumber, userData.phoneNumber, 'Phone Number');
    await this.expectValue(this.phoneNumber, userData.phoneNumber, 'Phone Number');

    await expect(this.ssn).toBeVisible();
    await this.fillElement(this.ssn, userData.ssn, 'SSN');
    await this.expectValue(this.ssn, userData.ssn, 'SSN');

    await expect(this.username).toBeVisible();
    await this.fillElement(this.username, username, 'Username');
    await this.expectValue(this.username, username, 'Username');

    await expect(this.password).toBeVisible();
    await this.fillElement(this.password, password, 'Password');
    await this.expectValue(this.password, password, 'Password');

    await expect(this.confirmPassword).toBeVisible();
    await this.fillElement(this.confirmPassword, password, 'Confirm Password');
    await this.expectValue(this.confirmPassword, password, 'Confirm Password');

    await expect(this.registerButton).toBeVisible();
    await this.clickElement(this.registerButton, 'Register Button');
  }

  async verifyRegistrationSuccess(username: string) {
    await this.page.waitForSelector('.title');
    await this.welcomeText.waitFor({ state: 'visible' });
    const welcomeMessage = await this.welcomeText.textContent();
    expect(welcomeMessage).not.toBeNull();
    expect(welcomeMessage).toContain(username);
  }
}
