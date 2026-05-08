import { Page } from '@playwright/test';

export class MyBetsPage {
    private page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    async goto() {
        await this.page.goto('https://your-betting-site.com/my-bets');
    }

    async isBetVisible(selection: string) {
        return await this.page.isVisible(`.bet-item:has-text("${selection}")`);
    }
}