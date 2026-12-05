import { test, expect } from '../suite/baseTest';
import transferFund from '../fixtures/transferData.json';
import billAmount from '../fixtures/billAmount.json';
import apiExpectData from '../fixtures/apiExpectData.json';
import expectMessages from '../fixtures/expectMessages.json';
import { Logger } from '../Utils/logger';
import { getFormattedTodayDate } from '../Utils/dateUtils';

// Serial: the API test verifies the transactions created by the UI test.
test.describe.serial('ParaBank end-to-end account flow', () => {
  let newAccountNumber: string;

  test(
    'Create new savings account and transfer funds',
    { tag: ['@smoke', '@ui'] },
    async ({ openAccountPage, accountsPage, transferFundsPage, loginPage }) => {
      await test.step('Open ParaBank as the logged-in user', async () => {
        await loginPage.navigate();
      });

      await test.step('Open a new savings account', async () => {
        newAccountNumber = await openAccountPage.openNewSavingsAccount();
        Logger.info(`New savings account created: ${newAccountNumber}`);
      });

      await test.step('Validate the new account balance', async () => {
        const balance = await accountsPage.validateBalanceForAccount(newAccountNumber);
        Logger.info(`Balance for ${newAccountNumber}: ${balance}`);
      });

      await test.step('Transfer funds from the new account', async () => {
        const availableAccounts = await transferFundsPage.getAvailableAccounts();
        expect(availableAccounts.length, expectMessages.availableAccounts).toBeGreaterThanOrEqual(1);

        const toAccount = availableAccounts[0];
        Logger.info(`Transferring ${transferFund.transferFund} from ${newAccountNumber} to ${toAccount}`);
        await transferFundsPage.transferFunds(newAccountNumber, toAccount, transferFund.transferFund);
      });
    },
  );

  test('Find transactions via API', { tag: ['@api'] }, async ({ transactionsApi }) => {
    test.skip(!newAccountNumber, expectMessages.skipApiTest);

    const transactions = await transactionsApi.getTransactionsByDate(newAccountNumber, getFormattedTodayDate());

    await test.step('Validate response content', async () => {
      expect(Array.isArray(transactions), expectMessages.responseIsArray).toBe(true);
      expect(transactions.length, expectMessages.transactionsNotEmpty).toBeGreaterThan(0);

      const forAccount = transactions.filter((txn) => String(txn.accountId) === newAccountNumber);
      expect(forAccount.length, expectMessages.transactionHasCorrectAccount).toBeGreaterThan(0);

      const transferTxn = forAccount.find((txn) => Number(txn.amount) === Number(transferFund.transferFund));
      expect(transferTxn, expectMessages.transactionHasTransferAmount).toBeDefined();
    });

    await test.step('Validate transaction schema', async () => {
      for (const txn of transactions) {
        for (const property of apiExpectData.transactionProperties) {
          expect(txn, `Transaction ${txn.id} should have '${property}'`).toHaveProperty(property);
        }
      }
    });
  });

  test(
    'Pay a bill from the new account',
    {
      tag: ['@ui', '@known-defect'],
      annotation: {
        type: 'issue',
        description:
          'ParaBank demo defect: POST /services_proxy/bank/billpay returns 400 "Failed to read request" for the payload its own UI sends. Remove test.fail() once it passes.',
      },
    },
    async ({ loginPage, billPayPage }) => {
      test.skip(!newAccountNumber, expectMessages.skipApiTest);
      test.fail();

      await loginPage.navigate();
      await billPayPage.payBill(newAccountNumber, billAmount.amount);
    },
  );
});
