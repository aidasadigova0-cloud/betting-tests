import { Page } from '@playwright/test';

export class NvidiaChartPage {
    readonly page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    async goto(): Promise<void> {
        await this.page.goto('https://finance.yahoo.com/chart/NVDA', {
            waitUntil: 'domcontentloaded'
        });
    }

    async acceptCookiesIfPresent(): Promise<void> {
        try {
            const acceptButton = this.page.locator('button:has-text("Aktsepteeri kõik")');
            if (await acceptButton.isVisible({ timeout: 3000 })) {
                await acceptButton.click();
            }
        } catch {
            // No cookie popup, continue
        }
    }
}