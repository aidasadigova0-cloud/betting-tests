import { test, expect } from '@playwright/test';
import { NvidiaChartPage } from '../pages/NvidiaChartPage';

test('NVDA UI - chart page opens', async ({ page }) => {
  const nvidiaPage = new NvidiaChartPage(page);

  // Step 1: Open page
  await nvidiaPage.goto();

  // Step 2: Accept cookies if present
  await nvidiaPage.acceptCookiesIfPresent();

  // Assertion 1: URL contains NVDA
  await expect(page).toHaveURL(/NVDA/, { timeout: 10000 });

  // Assertion 2: Title contains NVDA
  await expect(page).toHaveTitle(/NVDA/, { timeout: 10000 });
});
