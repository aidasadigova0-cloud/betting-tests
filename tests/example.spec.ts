import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { SmallLoanPage } from '../pages/SmallLoanPage';

test('Apply for a small loan', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const smallLoanPage = new SmallLoanPage(page);

  // Step 1: Go to loan page
  await smallLoanPage.goto();

  // Step 2: Click Apply Now to open login modal
  await smallLoanPage.clickApplyNow();

  // Step 3: Login
  await loginPage.login('sadigova', 'sadigova85');

  // Assertion 1: URL loan-decision
  await expect(page).toHaveURL(/loan-decision/);

  // Assertion 2: Loan Details page is open
  await expect(page.locator('text=Loan Details')).toBeVisible();

  // Assertion 3: Amount
  await expect(page.locator('text=500')).toBeVisible();

  // Assertion 4: Period
  await expect(page.locator('text=12 months')).toBeVisible();
});