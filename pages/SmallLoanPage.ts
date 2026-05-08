import { Page } from '@playwright/test';

export class SmallLoanPage {
    private page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    async goto() {
        await this.page.goto('https://loan-app.tallinn-learning.ee/small-loan');
    }

    async clickApplyNow() {
        await this.page.click('button:has-text("Apply Now")');
    }

    async getAmount() {
        return await this.page.textContent('[data-testid="loan-amount"]');
    }

    async getPeriod() {
        return await this.page.textContent('[data-testid="loan-period"]');
    }
}