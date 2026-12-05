import fs from 'node:fs';
import path from 'node:path';
import { test as setup } from '../suite/baseTest';
import { AUTH_FILE, env } from '../config/env';
import { uniqueUsername } from '../Utils/dataFactory';
import { Logger } from '../Utils/logger';

/**
 * Runs once before the browser projects (see `dependencies` in playwright.config.ts):
 * registers a fresh ParaBank user, logs in, and saves the session for the tests to reuse.
 */
setup('register and authenticate a new user', async ({ page, loginPage, registrationPage }) => {
  const username = uniqueUsername();
  Logger.info(`Registering user ${username}`);

  await loginPage.navigate();
  await loginPage.clickRegister();
  await registrationPage.registerNewUser(username, env.userPassword);
  await registrationPage.verifyRegistrationSuccess(username);

  // Re-login proves the credentials work before every test depends on them.
  await loginPage.logout();
  await loginPage.login(username, env.userPassword);

  fs.mkdirSync(path.dirname(AUTH_FILE), { recursive: true });
  await page.context().storageState({ path: AUTH_FILE });
});
