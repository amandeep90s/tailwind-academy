import { expect, test } from '@playwright/test';
import { loginAsDemo } from './helpers.ts';

test('theme choice persists across reloads', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light' });
  await loginAsDemo(page);
  const html = page.locator('html');

  // system -> light -> dark
  await page.getByRole('button', { name: /^Theme: system/ }).click();
  await page.getByRole('button', { name: /^Theme: light/ }).click();
  await expect(html).toHaveClass(/\bdark\b/);

  await page.reload();
  await expect(html).toHaveClass(/\bdark\b/);
  await expect(page.getByRole('button', { name: /^Theme: dark/ })).toBeVisible();
});

test('system theme follows the OS preference', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'dark' });
  await loginAsDemo(page);
  await expect(page.locator('html')).toHaveClass(/\bdark\b/);
});
