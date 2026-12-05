---
name: new-test
description: Write a new tagged Playwright UI or API test for ParaBank using the custom fixtures, then run it. Use when asked to add a test, scenario or coverage.
argument-hint: <scenario description>
---

# Write a test

Scenario: `$ARGUMENTS`

1. Read `suite/baseTest.ts` to see which fixtures exist. If the scenario needs a page without a Page Object, use the `new-page-object` skill first. If it needs an endpoint without a client, add a method to a class in `API/` (or a new class there, registered as a `{ request }` fixture) and type the response in `API/types.ts`.
2. Add the test to the spec that matches its feature, or create `tests/<feature>.spec.ts`. Use this shape:

   ```ts
   import { test, expect } from '../suite/baseTest';
   import messages from '../fixtures/expectMessages.json';

   test.describe('<Feature>', () => {
     test('<behaviour in plain words>', { tag: ['@ui'] }, async ({ loginPage, somePage }) => {
       await loginPage.navigate(); // the session is already logged in by the setup project

       await test.step('<what the user does>', async () => {
         await somePage.doThing(/* data from fixtures/*.json */);
       });

       await test.step('<what we check>', async () => {
         expect(value, messages.someKey).toBe(expected);
       });
     });
   });
   ```

3. Rules:
   - Tag every test (`@smoke` for the critical path, `@ui` or `@api`).
   - Tests are independent by default. Use `describe.serial` only when they share data, and guard dependent tests with `test.skip(!value, reason)`.
   - Never `waitForTimeout`, `test.only`, `console.log`, or `new XPage(page)` in a spec.
   - If the app is genuinely broken, keep the strict assertion and mark the test `test.fail()` with an `issue` annotation that explains the defect.
4. Run `npm run check`, then `npx playwright test <file> --project=chromium --reporter=list -g "<title>"`. Report the result.
