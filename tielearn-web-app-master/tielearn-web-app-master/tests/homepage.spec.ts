import { test, expect } from '@playwright/test';

test('TieLearn homepage loads successfully', async ({ page }) => {
  await page.goto('/');

  await expect(page).toHaveTitle(/TieLearn/i);
});

test('Training catalogue heading is visible', async ({ page }) => {
  await page.goto('/');

  await expect(
    page.getByRole('heading', { name: 'Catalogue de formation' })
  ).toBeVisible();
});

test('Se connecter navigates to login page', async ({ page }) => {
  await page.goto('/');

  await page.getByRole('link', { name: 'Se connecter' }).click();

  await expect(page).toHaveURL(/\/login/);
});