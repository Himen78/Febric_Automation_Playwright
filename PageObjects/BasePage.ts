import { Page, Locator, expect } from '@playwright/test';
import { Logger } from '../Utils/logger';

export class BasePage {
    readonly page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    /**
     * Navigate to a specific path using the baseURL defined in playwright.config.ts
     */
    async navigateTo(path: string) {
        Logger.info(`Navigating to ${path}`);
        await this.page.goto(path);
    }

    /**
     * Click an element with centralized logging
     */
    async clickElement(locator: Locator, elementName: string) {
        Logger.info(`Clicking on ${elementName}`);
        await locator.click();
    }

    /**
     * Fill an input element with centralized logging
     */
    async fillElement(locator: Locator, value: string, elementName: string) {
        Logger.info(`Filling ${value} into ${elementName}`);
        await locator.fill(value);
    }

    /**
     * Select an option from a dropdown
     */
    async selectOption(locator: Locator, value: string, elementName: string) {
        Logger.info(`Selecting option '${value}' from ${elementName}`);
        await locator.selectOption(value);
    }

    /**
     * Expect an element to have specific value
     */
    async expectValue(locator: Locator, expectedValue: string, elementName: string) {
        Logger.info(`Verifying ${elementName} has value '${expectedValue}'`);
        await expect(locator).toHaveValue(expectedValue);
    }

    /**
     * Expect an element to have specific text
     */
    async expectText(locator: Locator, expectedText: string, elementName: string) {
        Logger.info(`Verifying ${elementName} has text '${expectedText}'`);
        await expect(locator).toHaveText(expectedText);
    }

    /**
     * Expect the current URL to match a regex
     */
    async expectUrlMatch(regex: RegExp) {
        Logger.info(`Verifying URL matches regex: ${regex}`);
        await expect(this.page).toHaveURL(regex);
    }
}
