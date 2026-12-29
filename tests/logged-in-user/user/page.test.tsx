import { test, expect } from '@playwright/test';

test.describe('Logged in User - Access Control & Pages', () => {
  test.describe('admin route restrictions', () => {
    test('standard user should be redirected to /forbidden when accessing /admin/products', async ({
      page,
    }) => {
      await page.goto('/admin/products');

      await expect(page).toHaveURL('/forbidden');
    });

    test('standard user should be redirected to /forbidden when accessing /admin/products/new', async ({
      page,
    }) => {
      await page.goto('/admin/products/new');

      await expect(page).toHaveURL('/forbidden');
    });
  });

  test.describe('user pages access', () => {
    test('logged in user should access orders page', async ({ page }) => {
      await page.goto('/user/orders');

      await expect(page).toHaveURL('/user/orders');
     
      await expect(page.getByRole('heading', {name: 'User Orders'})).toBeVisible();
    });

    test('logged in user should access settings page', async ({ page }) => {
      await page.goto('/user/settings');

      await expect(page).toHaveURL('/user/settings');
      await expect(page.getByRole('heading', { name: 'Hesap Ayarları'})).toBeVisible();
    });
  });
});