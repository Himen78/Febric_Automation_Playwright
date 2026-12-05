import { Locator, Page } from '@playwright/test';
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
    this.welcomeText = page.locator('#rightPanel h1.title');
  }

  async registerNewUser(username: string, password: string): Promise<void> {
    const fields: Array<[Locator, string, string]> = [
      [this.firstName, userData.firstName, 'First Name'],
      [this.lastName, userData.lastName, 'Last Name'],
      [this.address, userData.address, 'Address'],
      [this.city, userData.city, 'City'],
      [this.state, userData.state, 'State'],
      [this.zipCode, userData.zipCode, 'Zip Code'],
      [this.phoneNumber, userData.phoneNumber, 'Phone Number'],
      [this.ssn, userData.ssn, 'SSN'],
      [this.username, username, 'Username'],
    ];
    for (const [locator, value, name] of fields) {
      await this.fillElement(locator, value, name);
      await this.expectValue(locator, value, name);
    }
    await this.fillElement(this.password, password, 'Password', { secret: true });
    await this.fillElement(this.confirmPassword, password, 'Confirm Password', { secret: true });
    await this.clickElement(this.registerButton, 'Register Button');
  }

  async verifyRegistrationSuccess(username: string): Promise<void> {
    await this.expectContainsText(this.welcomeText, username, 'Welcome Title');
  }
}
