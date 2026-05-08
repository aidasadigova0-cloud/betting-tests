import { Page } from '@playwright/test';

export class StatementPage {
    private page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    async goto() {
        await this.page.goto('https://your-betting-site.com/statement');
    }

    async isTransactionVisible(amount: string) {
        return await this.page.isVisible(`.transaction-amount:has-text("${amount}")`);
    }
}