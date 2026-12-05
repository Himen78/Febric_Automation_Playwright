import { test as baseTest } from '@playwright/test';
import { LoginPage } from '../PageObjects/LoginPage';
import { AccountsPage } from '../PageObjects/AccountsPage';
import { BillPayPage } from '../PageObjects/BillPayPage';
import { OpenAccountPage } from '../PageObjects/OpenAccountPage';
import { RegistrationPage } from '../PageObjects/RegistrationPage';
import { TransferFundsPage } from '../PageObjects/TransferFundsPage';
import { TransactionsAPI } from '../API/TransactionsAPI';

type CustomFixtures = {
  // Page Objects
  loginPage: LoginPage;
  accountsPage: AccountsPage;
  billPayPage: BillPayPage;
  openAccountPage: OpenAccountPage;
  registrationPage: RegistrationPage;
  transferFundsPage: TransferFundsPage;
  // API clients (share the browser context's cookies, so they're authenticated)
  transactionsApi: TransactionsAPI;
};

export const test = baseTest.extend<CustomFixtures>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  accountsPage: async ({ page }, use) => {
    await use(new AccountsPage(page));
  },
  billPayPage: async ({ page }, use) => {
    await use(new BillPayPage(page));
  },
  openAccountPage: async ({ page }, use) => {
    await use(new OpenAccountPage(page));
  },
  registrationPage: async ({ page }, use) => {
    await use(new RegistrationPage(page));
  },
  transferFundsPage: async ({ page }, use) => {
    await use(new TransferFundsPage(page));
  },
  transactionsApi: async ({ request }, use) => {
    await use(new TransactionsAPI(request));
  },
});

export { expect } from '@playwright/test';
