---
name: upgrade-playwright
description: Upgrade @playwright/test and keep the Docker image tag, browsers and CI in sync. Use when asked to update Playwright or when Dependabot opens a Playwright or Docker bump.
argument-hint: '[version, default latest]'
---

# Upgrade Playwright

1. Target version: `$ARGUMENTS`, or the latest from `npm view @playwright/test version`. Read the release notes for breaking changes between the current and target versions (https://playwright.dev/docs/release-notes).
2. Run `npm install -D @playwright/test@<version>`.
3. Update the `FROM mcr.microsoft.com/playwright:v<version>-noble` line in `Dockerfile` to the same version. `docker.yml` fails if they differ.
4. Run `npx playwright install` to get the matching browsers.
5. Verify with `npm run check`, then `npm run test:all`. Fix deprecations at their source rather than suppressing them.
6. Report: old → new version, notable release-note items that affect this repo, and the test results.

TypeScript: keep it on the 5.x line until typescript-eslint supports a newer major (`npm view typescript-eslint peerDependencies`).
