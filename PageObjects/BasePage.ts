import { Page, Locator, expect, test } from '@playwright/test';
import { Logger } from '../Utils/logger';

/**
 * Parent of every Page Object. Each helper logs the action and runs it as a boxed
 * `test.step`, so the HTML report and trace show readable, named steps and failures
 * point at the calling Page Object line instead of this file.
 */
export class BasePage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  /** Navigate to a path relative to the baseURL in playwright.config.ts. */
  async navigateTo(path: string): Promise<void> {
    await test.step(
      `Navigate to ${path}`,
      async () => {
        Logger.info(`Navigating to ${path}`);
        await this.page.goto(path);
      },
      { box: true },
    );
  }

  async clickElement(locator: Locator, elementName: string): Promise<void> {
    await test.step(
      `Click ${elementName}`,
      async () => {
        Logger.info(`Clicking on ${elementName}`);
        await locator.click();
      },
      { box: true },
    );
  }

  async fillElement(
    locator: Locator,
    value: string,
    elementName: string,
    options?: { secret?: boolean },
  ): Promise<void> {
    const shown = options?.secret ? '*****' : value;

    await test.step(
      `Fill ${elementName}`,
      async () => {
        Logger.info(`Filling '${shown}' into ${elementName}`);
        await locator.fill(value);
      },
      { box: true },
    );
  }

  async selectOption(locator: Locator, value: string, elementName: string): Promise<void> {
    await test.step(
      `Select '${value}' in ${elementName}`,
      async () => {
        Logger.info(`Selecting option '${value}' from ${elementName}`);
        await locator.selectOption(value);
      },
      { box: true },
    );
  }

  async expectVisible(locator: Locator, elementName: string): Promise<void> {
    await test.step(
      `Expect ${elementName} visible`,
      async () => {
        Logger.info(`Verifying ${elementName} is visible`);
        await expect(locator).toBeVisible();
      },
      { box: true },
    );
  }

  async expectValue(locator: Locator, expectedValue: string, elementName: string): Promise<void> {
    await test.step(
      `Expect ${elementName} value '${expectedValue}'`,
      async () => {
        Logger.info(`Verifying ${elementName} has value '${expectedValue}'`);
        await expect(locator).toHaveValue(expectedValue);
      },
      { box: true },
    );
  }

  async expectText(locator: Locator, expectedText: string | RegExp, elementName: string): Promise<void> {
    await test.step(
      `Expect ${elementName} text ${String(expectedText)}`,
      async () => {
        Logger.info(`Verifying ${elementName} has text '${String(expectedText)}'`);
        await expect(locator).toHaveText(expectedText);
      },
      { box: true },
    );
  }

  async expectContainsText(locator: Locator, expectedText: string, elementName: string): Promise<void> {
    await test.step(
      `Expect ${elementName} to contain '${expectedText}'`,
      async () => {
        Logger.info(`Verifying ${elementName} contains '${expectedText}'`);
        await expect(locator).toContainText(expectedText);
      },
      { box: true },
    );
  }

  async expectUrlMatch(regex: RegExp): Promise<void> {
    await test.step(
      `Expect URL to match ${regex}`,
      async () => {
        Logger.info(`Verifying URL matches ${regex}`);
        await expect(this.page).toHaveURL(regex);
      },
      { box: true },
    );
  }

  /** Read trimmed text from an element, failing clearly if it is empty. */
  async getText(locator: Locator, elementName: string): Promise<string> {
    return test.step(
      `Read text of ${elementName}`,
      async () => {
        await expect(locator).not.toBeEmpty();
        const text = (await locator.innerText()).trim();
        Logger.info(`${elementName} text: '${text}'`);
        return text;
      },
      { box: true },
    );
  }
}
