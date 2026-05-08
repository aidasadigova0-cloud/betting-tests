import { Page } from '@playwright/test';

export class UpcomingPage {
    private page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    async goto() {
        await this.page.goto('https://your-betting-site.com/upcoming');
    }

    async makeSelection() {
        await this.page.click('.selection-button');
    }
}