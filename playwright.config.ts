import os from 'node:os';
import { defineConfig, devices } from '@playwright/test';
import type { OrtoniReportConfig } from 'ortoni-report';
import { env, AUTH_FILE } from './config/env';

const isCI = !!process.env.CI;

/** Ortoni Report: dashboard with history, analytics, flaky/slow tests. Open with `npm run report:ortoni`. */
const ortoniConfig: OrtoniReportConfig = {
  open: 'never',
  folderPath: 'ortoni-report',
  filename: 'index.html',
  title: 'ParaBank Test Report',
  projectName: 'ParaBank E2E (Playwright)',
  testType: process.env.TEST_TYPE ?? 'Regression',
  authorName: process.env.GITHUB_ACTOR ?? os.userInfo().username,
  base64Image: false,
  stdIO: true,
  saveHistory: true,
  meta: {
    Environment: env.baseURL,
    Platform: `${os.type()} ${os.release()}`,
    Node: process.version,
    ...(process.env.GITHUB_REF_NAME && { Branch: process.env.GITHUB_REF_NAME }),
    ...(process.env.GITHUB_SHA && { Commit: process.env.GITHUB_SHA.slice(0, 7) }),
    ...(process.env.GITHUB_RUN_ID && {
      'CI Run': `${process.env.GITHUB_SERVER_URL}/${process.env.GITHUB_REPOSITORY}/actions/runs/${process.env.GITHUB_RUN_ID}`,
    }),
  },
};

export default defineConfig({
  testDir: './tests',
  outputDir: 'test-results',

  // ParaBank is a shared public demo, so keep load modest and the flow deterministic.
  fullyParallel: false,
  forbidOnly: isCI,
  retries: isCI ? 2 : 0,
  workers: isCI ? 1 : undefined,

  timeout: 90_000,
  expect: { timeout: 10_000 },

  reporter: isCI
    ? [
        ['github'],
        ['list'],
        ['html', { outputFolder: 'playwright-report', open: 'never' }],
        ['junit', { outputFile: 'test-results/junit.xml' }],
        ['ortoni-report', ortoniConfig],
      ]
    : [['list'], ['html', { outputFolder: 'playwright-report', open: 'never' }], ['ortoni-report', ortoniConfig]],

  use: {
    baseURL: env.baseURL,
    headless: env.headless,
    viewport: { width: 1280, height: 720 },
    ignoreHTTPSErrors: true,
    actionTimeout: 15_000,
    navigationTimeout: 30_000,
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    trace: 'retain-on-failure',
  },

  projects: [
    // Registers a fresh user and saves the logged-in session for every browser project.
    { name: 'setup', testMatch: /.*\.setup\.ts/ },
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'], storageState: AUTH_FILE },
      dependencies: ['setup'],
    },
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'], storageState: AUTH_FILE },
      dependencies: ['setup'],
    },
    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'], storageState: AUTH_FILE },
      dependencies: ['setup'],
    },
  ],
});
