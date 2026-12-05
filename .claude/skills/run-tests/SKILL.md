---
name: run-tests
description: Run this project's Playwright tests (all, by browser, by tag, or a single test) and summarise the results, including where traces, screenshots and the HTML report are. Use when asked to run, re-run or check the tests.
---

# Run the ParaBank Playwright tests

## Pick the command

| Goal               | Command                                                                      |
| ------------------ | ---------------------------------------------------------------------------- |
| Default (chromium) | `npm test`                                                                   |
| All browsers       | `npm run test:all` (install first: `npx playwright install`)                 |
| By tag             | `npm run test:smoke`, `npm run test:api`, or `npm test -- --grep @ui`        |
| One file / title   | `npx playwright test tests/parabank.spec.ts --project=chromium -g "<title>"` |
| Flakiness check    | add `--repeat-each=3`                                                        |
| Watch it run       | `npm run test:headed`                                                        |

The `setup` project (`tests/auth.setup.ts`) always runs first and registers a new user; you don't need to run it on its own.

Add `--reporter=list` when you need readable output in the terminal.

## Read the results

- In the summary, a test marked with `test.fail()` that fails counts as **passed**. If it reports "expected to fail but passed", the known defect is fixed: remove `test.fail()` and the `@known-defect` tag.
- For a failure, open `test-results/<test-folder>/`:
  - `error-context.md`: the error plus an accessibility snapshot of the page
  - `test-failed-1.png`: screenshot (read it as an image)
  - `trace.zip`: open it with `npx playwright show-trace <path>`. For network evidence, unzip it and search the `*.network` files.
- `playwright-report/`: HTML report (`npm run report`).
- `ortoni-report/index.html`: Ortoni dashboard with run history, flaky and slow tests, and grouped errors (`npm run report:ortoni`). Its error list is a fast way to see why a `test.fail()` test failed.

## Report back

The pass/fail/skip counts, each failure's title and one-line cause with a `file:line`, and whether it looks like a code problem or a ParaBank outage (5xx, timeouts on page load, "An internal error has occurred"). For a deeper diagnosis, hand off to the `test-debugger` agent.
