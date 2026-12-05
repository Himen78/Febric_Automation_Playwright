# ParaBank Playwright Framework

E2E UI + API tests for the public ParaBank demo (`https://parabank.parasoft.com/`), written in Playwright + TypeScript with the Page Object Model.

## Commands

- `npm test`: chromium only. `npm run test:all`: chromium, firefox and webkit.
- `npm run test:smoke` / `npm run test:api`: by tag.
- `npx playwright test tests/parabank.spec.ts -g "<title>" --project=chromium`: a single test.
- `npm run check`: type-check, ESLint and Prettier. Must pass before committing (CI runs the same).
- `npm run lint:fix` / `npm run format`: auto-fix.
- `npm run report`: open the last HTML report. `npm run report:ortoni`: serve the Ortoni report (`ortoni-report/index.html`, with run history in `ortoni-data-history.sqlite`).

## Layout

- `tests/`: specs; `auth.setup.ts` is the `setup` project that registers a user and saves `playwright/.auth/user.json`.
- `PageObjects/`: Page Objects, all extending `BasePage.ts`.
- `API/`: REST clients (`TransactionsAPI.ts`) and response types (`types.ts`).
- `suite/baseTest.ts`: custom fixtures; every Page Object or API client is registered here.
- `fixtures/*.json`: test data and assertion messages.
- `config/env.ts`: typed env vars (`BASE_URL`, `HEADLESS`, `PARABANK_PASSWORD`, `LOG_LEVEL`).
- `Utils/`: `logger.ts`, `dateUtils.ts` (EST dates for the API), `dataFactory.ts`.
- `.github/workflows/`: `playwright.yml` (quality → tests, nightly cross-browser), `docker.yml`.

## Conventions

@AI_AGENT_INSTRUCTIONS.md

## Gotchas

- ParaBank is a shared public demo: it can be slow, return 5xx, or reset its data. Check the site before treating a failure as a code bug.
- Usernames must stay short (see `Utils/dataFactory.ts`): ParaBank rejects long ones with a misleading "username already exists".
- `toHaveText` and `getByText` also match hidden elements. ParaBank pre-renders hidden success panels, so assert on `getByRole(...)` or `expectVisible`, or the test can pass when the action failed.
- Bill Pay is currently broken on the server (400 "Failed to read request"). Its test is marked `test.fail()`; remove that when it starts passing.
- Ortoni Report depends on `sqlite3` (a native module). `npm audit` warnings about `tar` and `glob` come from its install-time build tools, not from test code.
- The Dockerfile image tag must match `@playwright/test` in `package-lock.json` (`docker.yml` checks this).
