# Playwright Automation Framework: AI Guidelines

You are working on a Playwright + TypeScript framework that tests ParaBank (`https://parabank.parasoft.com/`). Follow these conventions when you create or change Page Objects, API clients and tests.

## 1. Page Object Model

- **Base class:** every Page Object extends `BasePage` (`import { BasePage } from './BasePage';`).
- **Constructor:** takes a `Page` and calls `super(page)` first.
- **Locators:** `readonly` properties of type `Locator`, initialized in the constructor. Parameterised locators (e.g. a table row for an account number) may be methods that return a `Locator`.
- **Selector priority:** `getByRole` / `getByLabel` → stable attributes (`id`, `name`) → text. No XPath, no `nth-child` chains, no `force: true`.
- **Actions and assertions go through `BasePage` helpers**, which log and wrap each call in a boxed `test.step` for the report:
  - `navigateTo(path)`
  - `clickElement(locator, 'Name')`
  - `fillElement(locator, value, 'Name', { secret: true })` (use `secret` for passwords)
  - `selectOption(locator, value, 'Name')`
  - `expectVisible`, `expectValue`, `expectText` (string or RegExp), `expectContainsText`, `expectUrlMatch`
  - `getText(locator, 'Name')`, which returns trimmed, non-empty text
  - If you need an action that has no helper, add one to `BasePage`; don't call raw `locator.click()` / `fill()` in a Page Object.
- Raw `expect(...)` in a Page Object is fine only for waits that have no helper, such as waiting for AJAX-filled `<option>`s: `await expect(select.locator('option')).not.toHaveCount(0)`.
- Methods describe intent (`openNewAccount(type)`, `payBill(from, amount)`) and return what tests need.

## 2. Fixture registration (`suite/baseTest.ts`)

When you add a Page Object or API client:

1. Import it at the top.
2. Add it to the `CustomFixtures` type in camelCase.
3. Instantiate it in `baseTest.extend<CustomFixtures>({ ... })`: Page Objects get `{ page }`, API clients get `{ request }`.

## 3. Tests (`tests/*.spec.ts`)

- Import `test` and `expect` from `../suite/baseTest`, never from `@playwright/test`.
- Use fixtures (`async ({ loginPage, transactionsApi }) => ...`); never `new XPage(page)` in a spec.
- Tag every test: `test('title', { tag: ['@smoke', '@ui'] }, async (...) => ...)`. Tags in use: `@smoke`, `@ui`, `@api`, `@known-defect`.
- Group with `test.step`. Test data and assertion messages live in `fixtures/*.json`.
- Every test already starts logged in: the `setup` project (`tests/auth.setup.ts`) registers a fresh user and saves the session to `playwright/.auth/user.json`.
- Use `test.describe.serial` only when tests really share state, and guard dependent tests with `test.skip(!value, reason)`.
- A real application defect is marked with `test.fail()` plus an `issue` annotation. Don't weaken the assertion.

## 4. General

- No `page.waitForTimeout()`, no `test.only` (CI rejects it), no `console.log`: use `Logger` from `Utils/logger`.
- Configuration comes from env vars via `config/env.ts` (see `.env.example`); never hard-code URLs or credentials.
- Before you finish: run `npm run check` and `npm test`.
