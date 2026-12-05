---
name: ci-triage
description: Diagnose a failed GitHub Actions run of the Playwright or Docker workflow. Pulls the logs and the uploaded report and traces with the gh CLI and finds the cause. Use when CI is red or the user shares an Actions run link.
argument-hint: '[run-id or URL]'
---

# Triage a failed CI run

Requires the `gh` CLI, authenticated. If it's missing, ask the user for the failing log instead.

1. Find the run: use `$ARGUMENTS` if given, otherwise `gh run list --workflow playwright.yml --limit 5` and pick the latest failure.
2. Check which job failed: `gh run view <id>`.
   - **quality** failed: `gh run view <id> --log-failed`. Usually a type, lint or format error. Reproduce locally with `npm run check`, then fix it (`npm run lint:fix`, `npm run format`).
   - **Tests (<browser>)** failed: continue below.
   - **docker** failed at the tag check: the Dockerfile `FROM` tag doesn't match `@playwright/test`. See the `upgrade-playwright` skill.
3. Download the evidence into a scratch folder (not the repo):
   `gh run download <id> -n test-results-<browser> -D <scratch>/ci-results`
   `gh run download <id> -n playwright-report-<browser> -D <scratch>/ci-report`
   Read `error-context.md` and the failure screenshots. For network detail, unzip `trace.zip` and search the `*.network` files for non-200 statuses.
4. Decide:
   - Failed only on firefox or webkit: a browser-specific locator or timing problem.
   - Passed on retry (shown as flaky): a timing issue. Look for a missing web-first wait.
   - ParaBank error page, 5xx, or a timeout loading the site: environmental. Check the site, and re-run with `gh run rerun <id> --failed` only if the user agrees.
   - Setup project failed: registration broke. Every test depends on it.
5. Reproduce locally with the same project: `npx playwright test --project=<browser>`. Fix at the right layer (Page Object, API client, fixture data), then report the cause, the fix and the local result.
