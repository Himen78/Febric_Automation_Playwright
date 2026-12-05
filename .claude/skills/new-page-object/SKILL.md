---
name: new-page-object
description: Scaffold a new Page Object that extends BasePage and register it as a fixture in suite/baseTest.ts. Use when a ParaBank page has no Page Object yet (e.g. Find Transactions, Update Contact Info, Request Loan).
argument-hint: <PageName> e.g. RequestLoan
---

# Create a Page Object

Page name from the arguments: `$ARGUMENTS` (PascalCase, without the `Page` suffix). If it's missing, ask for it.

1. Check `PageObjects/` for an existing class that covers this page. If one exists, extend that class instead.
2. Find real selectors. Open the page (`<baseURL>/parabank/<page>.htm`) in a quick Playwright session, or ask the user. Prefer `getByRole` / `getByLabel`, then `id` / `name` attributes. Don't invent selectors you haven't seen.
3. Copy [template.ts](template.ts) to `PageObjects/<Name>Page.ts` and fill it in:
   - one `readonly` `Locator` per element, assigned in the constructor
   - intent-level methods built only from `BasePage` helpers (`clickElement`, `fillElement`, `selectOption`, `expectVisible`, `expectText`, `expectContainsText`, `expectValue`, `expectUrlMatch`, `getText`)
   - for dropdowns filled by AJAX, wait with `await expect(select.locator('option')).not.toHaveCount(0)` before you select or submit
   - put data in `fixtures/<name>Data.json` rather than in the class
   - confirm success with a **visible** element (`getByRole('heading', ...)` / `expectVisible`). ParaBank pre-renders hidden result panels, and `getByText` + `toHaveText` match them even when the action failed.
4. Register it in `suite/baseTest.ts`: import it, add `<name>Page: <Name>Page;` to `CustomFixtures`, and add the factory in `extend`.
5. Run `npm run check`. If you also wrote a test, run it with `npm test -- -g "<title>"`.
