# ParaBank E2E Test Automation (Playwright + TypeScript)

[![Playwright Tests](https://github.com/Himen78/Febric_Automation_Playwright/actions/workflows/playwright.yml/badge.svg)](https://github.com/Himen78/Febric_Automation_Playwright/actions/workflows/playwright.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

End-to-end UI and API tests for the [ParaBank demo bank](https://parabank.parasoft.com/), built with [Playwright](https://playwright.dev/) and TypeScript.

**Covered:** registration and login (setup project), opening a savings account, account balance, fund transfer, bill payment, and transaction history via the REST API.

## Tech stack

- Playwright Test 1.65 with TypeScript (strict mode)
- Page Object Model on a shared `BasePage`. Every action is logged and shown as a named step in the report.
- Custom fixtures for Page Objects and API clients (`suite/baseTest.ts`)
- Auth **setup project**: registers a fresh user once and reuses the session in every test
- Env-driven config (`.env`, via `config/env.ts`)
- Test tags: `@smoke`, `@ui`, `@api`, `@known-defect`
- [Ortoni Report](https://github.com/ortoniKC/ortoni-report) dashboard (history, analytics, flaky and slow tests) next to the Playwright HTML report
- ESLint (typescript-eslint + eslint-plugin-playwright), Prettier
- GitHub Actions: quality gate, tests, nightly cross-browser run, Docker build, Dependabot
- Docker image based on the official Playwright image
- Claude Code: `CLAUDE.md`, plus subagents and skills in `.claude/`

## Getting started

Requires Node.js 22 or later (`.nvmrc` pins 24).

```bash
git clone https://github.com/Himen78/Febric_Automation_Playwright.git
cd Febric_Automation_Playwright
npm ci
npx playwright install          # browsers
cp .env.example .env            # optional: override BASE_URL, HEADLESS, ...
```

## Running tests

| Command                                       | What it does                                    |
| --------------------------------------------- | ----------------------------------------------- |
| `npm test`                                    | Chromium                                        |
| `npm run test:all`                            | Chromium, Firefox, WebKit                       |
| `npm run test:smoke`                          | Tests tagged `@smoke`                           |
| `npm run test:api`                            | Tests tagged `@api`                             |
| `npm run test:headed`                         | Watch the browser                               |
| `npm run test:ui`                             | Playwright UI mode                              |
| `npm run test:debug`                          | Step through with the inspector                 |
| `npm run report`                              | Open the last HTML report                       |
| `npm run report:ortoni`                       | Serve the Ortoni report (http://localhost:2004) |
| `npm run check`                               | Type-check, lint and format check (as in CI)    |
| `npm run docker:build` / `npm run docker:run` | Run in Docker                                   |

Failed tests keep their trace, video and screenshot in `test-results/`. Open a trace with `npx playwright show-trace <path>/trace.zip`.

## Environment variables

| Variable            | Default                          | Purpose                            |
| ------------------- | -------------------------------- | ---------------------------------- |
| `BASE_URL`          | `https://parabank.parasoft.com/` | Application under test             |
| `HEADLESS`          | `true`                           | `false` to show the browser        |
| `PARABANK_PASSWORD` | `Test@1234`                      | Password for the registered user   |
| `LOG_LEVEL`         | `info`                           | `debug`, `info`, `warn` or `error` |

## Project structure

```
.
├── .claude/              # Claude Code agents, skills and shared settings
├── .github/              # Workflows, Dependabot, PR template
├── API/                  # REST clients + response types
├── config/env.ts         # Typed environment config
├── fixtures/             # Test data and assertion messages (JSON)
├── PageObjects/          # BasePage + one class per page
├── suite/baseTest.ts     # Custom fixtures (test, expect)
├── tests/
│   ├── auth.setup.ts     # Registers a user, saves session
│   └── parabank.spec.ts  # E2E account flow (UI + API)
├── Utils/                # Logger, dates, data factory
├── ortoni-report/        # Ortoni report + history DB (generated, gitignored)
├── CLAUDE.md             # Project guide for Claude Code
├── AI_AGENT_INSTRUCTIONS.md  # Coding conventions (also .cursorrules)
├── Dockerfile
└── playwright.config.ts
```

## CI/CD

`.github/workflows/playwright.yml`:

- **On push or PR to `main`/`dev`:** type-check, lint and format checks, then the Chromium tests.
- **Nightly (06:00 UTC):** Chromium, Firefox and WebKit.
- **Manual run:** choose the browser and an optional `--grep` filter.
- **Artifacts:** an HTML report and an Ortoni report for every run (Ortoni run history is kept between runs through the Actions cache); traces, videos and screenshots when a run fails.
- **Optional:** publish the report to GitHub Pages. Enable Pages with source "GitHub Actions", then set the repository variable `PUBLISH_REPORT=true`.
- **Optional:** override `BASE_URL` (repository variable) and `PARABANK_PASSWORD` (secret).

`.github/workflows/docker.yml` builds the image and runs the tests in it whenever the Dockerfile or dependencies change. It also checks that the image tag matches `@playwright/test`.

## Known issues

- **Bill Pay:** ParaBank's server currently answers the Bill Pay request with `400 Failed to read request`, including the request sent by its own UI. The test is marked `test.fail()` and tagged `@known-defect`. When it starts passing, Playwright reports "expected to fail" so you know to remove the marker.
- **Shared demo site:** ParaBank is public and can be slow or reset its data. CI retries failed tests twice.

## Working with Claude Code

`CLAUDE.md` gives Claude the project's commands, layout and gotchas.

**Agents** (`.claude/agents/`):

- `page-object-builder`
- `test-writer`
- `test-debugger`
- `framework-reviewer`

**Skills** (`.claude/skills/`), run as slash commands:

- `/run-tests`
- `/new-page-object <Name>`
- `/new-test <scenario>`
- `/ci-triage [run]`
- `/upgrade-playwright [version]`

## License

Released under the [MIT License](LICENSE). Copyright (c) 2026 Himen Patel.
