import { expect, test } from '@playwright/test';
import { loginAsDemo } from './helpers.ts';

test.describe('authentication', () => {
  test('redirects anonymous users to login and back after signing in', async ({ page }) => {
    await page.goto('/progress');
    await expect(page).toHaveURL(/\/login$/);
    await page.getByRole('button', { name: 'Use demo account' }).click();
    await page.getByRole('button', { name: 'Log in' }).click();
    await expect(page).toHaveURL(/\/progress$/);
  });

  test('shows validation errors for an empty form', async ({ page }) => {
    await page.goto('/login');
    await page.getByRole('button', { name: 'Log in' }).click();
    await expect(page.getByText('Email is required')).toBeVisible();
    await expect(page.getByLabel('Email')).toHaveAttribute('aria-invalid', 'true');
  });

  test('demo login reaches the dashboard and logout returns to login', async ({ page }) => {
    await loginAsDemo(page);
    await page.getByRole('button', { name: 'Log out' }).click();
    await expect(page).toHaveURL(/\/login$/);
    await page.goto('/dashboard');
    await expect(page).toHaveURL(/\/login$/);
  });
});
