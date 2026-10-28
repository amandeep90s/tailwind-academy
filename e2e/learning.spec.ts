import { expect, test } from '@playwright/test';
import { loginAsDemo } from './helpers.ts';

test.beforeEach(async ({ page }) => {
  await loginAsDemo(page);
});

test('completes a lesson and its quiz', async ({ page }) => {
  await page.goto('/lessons/flexbox');
  await expect(page.getByRole('heading', { level: 1, name: 'Flexbox' })).toBeVisible();

  await page.getByRole('button', { name: 'Mark as complete' }).click();
  await expect(page.getByRole('button', { name: 'Lesson completed' })).toBeDisabled();

  await page.getByRole('tab', { name: 'Quiz' }).click();
  const quiz = page.getByRole('tabpanel');
  await quiz.getByRole('radio').first().click();
  await expect(quiz.getByRole('radio').first()).toBeDisabled();

  await page.goto('/progress');
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
});

test('playground renders the editor and a sandboxed preview', async ({ page }) => {
  await page.goto('/playground');
  await expect(
    page.getByRole('heading', { level: 1, name: 'Interactive playground' }),
  ).toBeVisible();
  const preview = page.locator('iframe[title="Live preview"]');
  await expect(preview).toHaveAttribute('sandbox', 'allow-scripts');
  await page.getByRole('button', { name: /reset/i }).first().click();
});

test('progress charts render when an AMD loader is present', async ({ page }) => {
  // Reproduce Monaco's global AMD loader without depending on its CDN.
  await page.addInitScript(() => {
    Object.defineProperty(globalThis, 'define', {
      value: Object.assign(() => undefined, { amd: {} }),
      configurable: true,
    });
  });
  await page.goto('/progress');

  await expect(
    page.getByRole('heading', { level: 1, name: 'Your learning analytics' }),
  ).toBeVisible();
  await expect(page.getByText('Path completion: Beginner', { exact: false })).toBeAttached();
  await expect(page.getByText('XP earned over the last 30 days:', { exact: false })).toBeAttached();
  await expect(page.locator('.recharts-surface')).toHaveCount(2);
  await expect(page.getByText('Something went wrong', { exact: true })).toHaveCount(0);
});

test('utility explorer finds justify utilities', async ({ page }) => {
  await page.goto('/utilities');
  await page.getByRole('searchbox', { name: 'Search utilities' }).fill('justify');
  await expect(page.getByRole('heading', { name: 'justify-center' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'grid-cols-3' })).toHaveCount(0);
});
