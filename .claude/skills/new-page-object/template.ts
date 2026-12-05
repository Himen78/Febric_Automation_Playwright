// Template for a new Page Object. Copy to PageObjects/<Name>Page.ts and replace the placeholders.
import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';
import exampleData from '../fixtures/exampleData.json';

export class ExamplePage extends BasePage {
  readonly navLink: Locator;
  readonly someInput: Locator;
  readonly submitButton: Locator;
  readonly resultHeading: Locator;

  constructor(page: Page) {
    super(page);
    this.navLink = page.getByRole('link', { name: 'Example' });
    this.someInput = page.locator('input#someField');
    this.submitButton = page.getByRole('button', { name: 'Submit' });
    this.resultHeading = page.getByRole('heading', { name: exampleData.successHeading });
  }

  async open(): Promise<void> {
    await this.clickElement(this.navLink, 'Example Link');
    await this.expectUrlMatch(/example/);
  }

  async submit(value: string): Promise<void> {
    await this.fillElement(this.someInput, value, 'Some Input');
    await this.expectValue(this.someInput, value, 'Some Input');
    await this.clickElement(this.submitButton, 'Submit Button');
    await this.expectVisible(this.resultHeading, 'Result Heading');
  }
}
