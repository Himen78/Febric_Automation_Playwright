import { APIRequestContext, expect, test } from '@playwright/test';
import { Logger } from '../Utils/logger';
import expectMessages from '../fixtures/expectMessages.json';
import { Transaction } from './types';

export class TransactionsAPI {
  constructor(private readonly request: APIRequestContext) {}

  /**
   * Fetches transactions for an account on a given date.
   * @param accountId - The account ID
   * @param formattedDate - Date in MM-DD-YYYY (ParaBank server time, EST)
   */
  async getTransactionsByDate(accountId: string, formattedDate: string): Promise<Transaction[]> {
    return test.step(`GET transactions for ${accountId} on ${formattedDate}`, async () => {
      Logger.info(`Fetching transactions for account ${accountId} on date ${formattedDate}`);
      const response = await this.request.get(
        `/parabank/services_proxy/bank/accounts/${accountId}/transactions/onDate/${formattedDate}`,
        { headers: { Accept: 'application/json' }, timeout: 30_000 },
      );
      expect(response.ok(), `${expectMessages.apiResponseSuccess} (status ${response.status()})`).toBeTruthy();
      const text = await response.text();
      return text ? (JSON.parse(text) as Transaction[]) : [];
    });
  }
}
