import { Page } from '@playwright/test';

export class LoginPage {
    private page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    async goto() {
        await this.page.goto('https://loan-app.tallinn-learning.ee/signin');
    }

    async login(username: string, password: string) {
        await this.page.fill('[data-testid="login-popup-username-input"]', username);
        await this.page.fill('[data-testid="login-popup-password-input"]', password);
        await this.page.click('[data-testid="login-popup-continue-button"]');
    }
}