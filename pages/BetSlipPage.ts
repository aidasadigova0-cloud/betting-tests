import { Page } from '@playwright/test';

export class BetSlipPage {
    private page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    async openBetSlip() {
        await this.page.click('.bet-slip-button');
    }

    async enterStake(amount: string) {
        await this.page.fill('.stake-input', amount);
    }

    async placeBet() {
        await this.page.click('.place-bet-button');
    }
}