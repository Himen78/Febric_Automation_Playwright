# Playwright Automation Framework AI Guidelines

You are an AI assistant working on a Playwright + TypeScript automation framework. When asked to create or update Page Objects and Tests, you MUST follow these specific project conventions strictly:

## 1. Page Object Model (POM) Rules
- **Base Class:** All new Page Object classes MUST extend the `BasePage` class. Import it using relative paths (e.g., `import { BasePage } from './BasePage';`).
- **Constructor:** The constructor must take a `Page` object and call `super(page);`.
- **Locators:** 
  - All locators must be defined as `readonly` class properties of type `Locator` (`import { Locator, Page } from '@playwright/test';`).
  - Locators must be initialized inside the class constructor (e.g. `this.myButton = page.locator('.btn');`).
- **Interactions & Actions:**
  - **CRITICAL:** DO NOT use native Playwright actions like `locator.click()`, `locator.fill()`, or `expect(locator).toHaveText()` directly in Page Objects if an equivalent `BasePage` method exists.
  - INSTEAD, use inherited methods from `BasePage` to ensure centralized logging:
    - `await this.clickElement(locator, 'ElementName')`
    - `await this.fillElement(locator, 'value', 'ElementName')`
    - `await this.selectOption(locator, 'value', 'ElementName')`
    - `await this.expectValue(locator, 'ExpectedValue', 'ElementName')`
    - `await this.expectText(locator, 'ExpectedText', 'ElementName')`

## 2. Test Fixture Registration (`baseTest.ts`)
- When you create a **New Page Object**, you MUST register it in the custom test fixture file: `suite/baseTest.ts`.
- **Steps to update `baseTest.ts`**:
  1. Import the new Page Object class at the top.
  2. Add the page object to the `CustomFixtures` type definition using camelCase.
  3. Instantiate it inside the `baseTest.extend<CustomFixtures>({ ... })` block.

## 3. Test File Rules (`*.spec.ts`)
- Tests MUST import `test` and `expect` from the custom fixture file (`import { test, expect } from './baseTest';` or similar relative path) instead of `@playwright/test`.
- Tests should use the page object fixtures passed into the test context instead of instantiating them manually.
  ```typescript
  test('My test scenario', async ({ loginPage, registrationPage }) => {
      await loginPage.login('user', 'pass');
      await registrationPage.registerNewUser('newuser', 'password');
  });
  ```

## 4. General Best Practices
- Keep tests clean and readable; all complex logic should reside in the Page Objects.
- Do not use `page.waitForTimeout()` unless absolutely necessary. Rely on Playwright's auto-waiting and assertions.
