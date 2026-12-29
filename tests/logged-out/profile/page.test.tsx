import { test, expect } from '@playwright/test';

test.describe('Profile', () => {
  test('logged out user should not be able to access user profile page', async ({ page }) => {
    await page.goto('/user/settings');

    await expect(page).not.toHaveURL(/\/user\/setting$/);
    await expect(page).toHaveURL(/auth0\.com/);

    await expect(page.getByRole('textbox', { name: 'Email address' })).toBeVisible();
    await expect(page.getByRole('textbox', { name: 'Password' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Continue', exact: true })).toBeVisible();
  });
});