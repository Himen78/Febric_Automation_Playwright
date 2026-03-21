import { test, expect } from '../suite/baseTest';
import transferFund from '../fixtures/transferData.json';
import billAmount from '../fixtures/billAmount.json';
import apiExpectData from '../fixtures/apiExpectData.json';
import expectMessages from '../fixtures/expectMessages.json';
import { TransactionsAPI } from '../API/TransactionsAPI';
import { Logger } from '../Utils/logger';
import { getFormattedTodayDate } from '../Utils/dateUtils';

// Organize tests in a serial describe block so they can share state
test.describe.serial('ParaBank End-to-End Account Flow', () => {
  let newAccountNumber: string; // Shared state between UI and API tests

  test('Create new Saving account, Transfer funds & Pay Bill', async ({ page, openAccountPage, accountsPage, transferFundsPage, billPayPage, loginPage }) => {
    
    await test.step('Navigate and Login', async () => {
      Logger.info('Navigating to ParaBank login page');
      await loginPage.navigate();
    });

    await test.step('Open a new Savings Account', async () => {
      Logger.info('Opening a new savings account');
      newAccountNumber = await openAccountPage.openNewSavingsAccount();
      Logger.info(`New savings account created: ${newAccountNumber}`);
    });

    await test.step('Validate balance for the new account', async () => {
      Logger.info('Validating balance for the new account');
      await accountsPage.validateBalanceForAccount(newAccountNumber);
    });

    await test.step('Transfer funds to the new account', async () => {
      Logger.info('Fetching available accounts for transfer');
      const availableAccounts = await transferFundsPage.getAvailableAccounts();

      // Assertion covers length checks
      expect(availableAccounts.length, expectMessages.availableAccounts).toBeGreaterThanOrEqual(1);

      const fromAccount = newAccountNumber;
      const toAccount = availableAccounts[0];
      Logger.info(`Transferring from Account: ${fromAccount} to Account: ${toAccount}`);

      await transferFundsPage.transferFunds(fromAccount, toAccount, transferFund.transferFund);
    });

    await test.step('Pay specific bill from the new account', async () => {
      Logger.info('Paying bill from the new account');
      await billPayPage.payBill(newAccountNumber, billAmount.amount);
      Logger.info('Bill payment completed');
    });

    /*
    await test.step('Open new tab window', async () => {
      Logger.info('Opening new tab and switching context');
      const [newPage] = await Promise.all([
        page.waitForEvent('popup'),
        page.click('text=Open New Tab') // Fixed Promise.all inner await error
      ]);
      expect(newPage).not.toBeNull();
    });
    */
  });

  test('Find Transactions API Response', async ({ request }) => {
    // Skip this test if the previous test failed to assign the account number
    test.skip(!newAccountNumber, expectMessages.skipApiTest);

    await test.step('Verify transaction via API', async () => {
      const formattedDate = getFormattedTodayDate();
      const transactionsAPI = new TransactionsAPI(request);

      const body = await transactionsAPI.getTransactionsByDate(newAccountNumber, formattedDate);
      expect(Array.isArray(body), expectMessages.responseIsArray).toBe(true);
      expect(body.length, expectMessages.transactionsNotEmpty).toBeGreaterThan(0);

      // Validate transaction details
      const hasCorrectAccount = body.some((txn: any) => txn.accountId == newAccountNumber);
      expect(hasCorrectAccount, expectMessages.transactionHasCorrectAccount).toBeTruthy();

      const hasTransferAmount = body.some((txn: any) =>
        txn.accountId == newAccountNumber && txn.amount == transferFund.transferFund
      );
      expect(hasTransferAmount, expectMessages.transactionHasTransferAmount).toBeTruthy();

      // Validate transaction schema
      for (const txn of body) {
        for (const property of apiExpectData.transactionProperties) {
          expect(txn).toHaveProperty(property);
        }
      }
    });
  });
});
