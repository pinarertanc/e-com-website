import path from 'node:path';
import { test, expect } from '@playwright/test';

import { db } from '../../../../src/prisma/db';

const productImage = path.join(
  __dirname,
  '..',
  '..',
  '..',
  'fixtures',
  'test-product.jpg',
);

const testProduct = {
  name: 'Test Philips Avent Biberon',
  description: 'Some description of the test product',
  category: 'FEEDING_AND_CARE',
  price: '250',
  quantity: '10',
};

test.describe('Admin - Product pages', () => {
  test.afterAll(async () => {
    await db.close();
  });

  test('logged in admin user should access admin products page', async ({
    page,
  }) => {
    await page.goto('/admin/products');

    await expect(page).toHaveURL('/admin/products');
    await expect(page.getByRole('heading', { name: 'Products' })).toBeVisible();
  });

  test.describe('create product', () => {
    test.afterEach(async () => {
      await db.orm.products.where({ name: testProduct.name }).deleteAndCount();
    });

    test('logged in admin should be able to add a new product', async ({
      page,
    }) => {
      await page.goto('/admin/products');

      await page
        .getByRole('button', { name: 'Create product' })
        .getByRole('link')
        .click();

      await expect(page).toHaveURL('/admin/products/new');
      await expect(
        page.getByRole('heading', { name: 'Create product' }),
      ).toBeVisible();

      await page.getByRole('textbox', { name: 'Name' }).fill(testProduct.name);
      await page
        .getByRole('textbox', { name: 'Description' })
        .fill(testProduct.description);
      await page.getByLabel('Category').selectOption(testProduct.category);
      await page.getByRole('textbox', { name: 'Price' }).fill(testProduct.price);
      await page
        .getByRole('spinbutton', { name: 'Stock' })
        .fill(testProduct.quantity);
      await page.getByLabel('Product images').setInputFiles(productImage);

      await page.getByRole('button', { name: 'Create product' }).click();

      await page.getByRole('link', { name: 'Products' }).click();
      await expect(page).toHaveURL('/admin/products', { timeout: 10_000 });

      const productRow = page
        .getByRole('row')
        .filter({ hasText: testProduct.name });
      await expect(productRow).toBeVisible();
      await expect(
        productRow.getByRole('cell', { name: 'Beslenme & Bakım' }),
      ).toBeVisible();
      await expect(
        productRow.getByRole('cell', {
          name: testProduct.quantity,
          exact: true,
        }),
      ).toBeVisible();
    });
  });

  test.describe('update product', () => {
    const updatedName = 'Updated Philips Avent Biberon';
    const updatedPrice = '350';
    const updatedQuantity = '25';

    test.afterEach(async () => {
      await db.orm.products.where({ name: testProduct.name }).deleteAndCount();
      await db.orm.products.where({ name: updatedName }).deleteAndCount();
    });

    test('logged in admin should be able to update an existing product', async ({
      page,
    }) => {
     
      await page.goto('/admin/products/new');
      await page.getByRole('textbox', { name: 'Name' }).fill(testProduct.name);
      await page
        .getByRole('textbox', { name: 'Description' })
        .fill(testProduct.description);
      await page.getByLabel('Category').selectOption(testProduct.category);
      await page.getByRole('textbox', { name: 'Price' }).fill(testProduct.price);
      await page
        .getByRole('spinbutton', { name: 'Stock' })
        .fill(testProduct.quantity);
      await page.getByLabel('Product images').setInputFiles(productImage);
      await page.getByRole('button', { name: 'Create product' }).click();
      await page.getByRole('link', { name: 'Products' }).click();
      await expect(page).toHaveURL('/admin/products', { timeout: 10_000 });

      const productRow = page
        .getByRole('row')
        .filter({ hasText: testProduct.name });
      await expect(productRow).toBeVisible();
      await productRow.getByRole('link', { name: 'Edit' }).click();

      await page.getByRole('textbox', { name: 'Name' }).fill(updatedName);
      await page.getByRole('textbox', { name: 'Price' }).fill(updatedPrice);
      await page
        .getByRole('spinbutton', { name: 'Stock' })
        .fill(updatedQuantity);
      await page.getByRole('button', { name: 'Update product' }).click();

      await page.getByRole('link', { name: 'Products' }).click();
      await expect(page).toHaveURL('/admin/products', { timeout: 10_000 });

      const updatedRow = page
        .getByRole('row')
        .filter({ hasText: updatedName });
      await expect(updatedRow).toBeVisible();
      await expect(
        updatedRow.getByRole('cell', { name: updatedQuantity, exact: true }),
      ).toBeVisible();
    });
  });

  test.describe('delete product', () => {
    test.afterEach(async () => {
      await db.orm.products.where({ name: testProduct.name }).deleteAndCount();
    });

    test('logged in admin should be able to delete a product', async ({
      page,
    }) => {
     
      await page.goto('/admin/products/new');
      await page.getByRole('textbox', { name: 'Name' }).fill(testProduct.name);
      await page
        .getByRole('textbox', { name: 'Description' })
        .fill(testProduct.description);
      await page.getByLabel('Category').selectOption(testProduct.category);
      await page.getByRole('textbox', { name: 'Price' }).fill(testProduct.price);
      await page
        .getByRole('spinbutton', { name: 'Stock' })
        .fill(testProduct.quantity);
      await page.getByLabel('Product images').setInputFiles(productImage);
      await page.getByRole('button', { name: 'Create product' }).click();

      // 2. Listeye git ve o satırdaki Delete linkine tıkla
      await page.getByRole('link', { name: 'Products' }).click();
      await expect(page).toHaveURL('/admin/products', { timeout: 10_000 });

      const productRow = page
        .getByRole('row')
        .filter({ hasText: testProduct.name });
      await expect(productRow).toBeVisible();
      await productRow.getByRole('link', { name: 'Delete' }).click();
      await page.getByRole('button', { name: 'Ürünü kalıcı olarak sil' }).click();

      await expect(page).toHaveURL('/admin/products');
      await expect(
        page.getByRole('row').filter({ hasText: testProduct.name }),
      ).toHaveCount(0);
    });
  });
});