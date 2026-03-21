import { APIRequestContext, expect } from '@playwright/test';
import { Logger } from '../Utils/logger';
import expectMessages from '../fixtures/expectMessages.json';

export class TransactionsAPI {
    private request: APIRequestContext;

    constructor(request: APIRequestContext) {
        this.request = request;
    }

    /**
     * Fetches transactions for a specific account on a given date.
     * @param accountId - The ID of the account
     * @param formattedDate - The date format expected by the API
     * @returns The JSON response body containing the transactions array
     */
    async getTransactionsByDate(accountId: string, formattedDate: string) {
        Logger.info(`Fetching transactions for account ${accountId} on date ${formattedDate}`);
        const response = await this.request.get(
            `/parabank/services_proxy/bank/accounts/${accountId}/transactions/onDate/${formattedDate}`,
            {
                headers: { 'Accept': 'application/json' },
                timeout: 30000
            }
        );
        const textResponse = await response.text();
        expect(response.ok(), expectMessages.apiResponseSuccess).toBeTruthy();
        return textResponse ? JSON.parse(textResponse) : [];
    }
}
