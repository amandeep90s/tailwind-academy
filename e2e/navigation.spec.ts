import { expect, test } from '@playwright/test';
import { loginAsDemo } from './helpers.ts';

test('mobile navigation drawer opens, navigates and closes', async ({ page, isMobile }) => {
  test.skip(!isMobile, 'Drawer is only shown on small screens');
  await loginAsDemo(page);

  await page.getByRole('button', { name: 'Open navigation' }).click();
  const drawer = page.getByRole('dialog', { name: 'Navigation' });
  await expect(drawer).toBeVisible();
  await drawer.getByRole('link', { name: 'Lessons' }).click();

  await expect(page).toHaveURL(/\/lessons$/);
  await expect(drawer).toBeHidden();
});

test('skip link is the first tab stop and moves focus to main content', async ({
  page,
  isMobile,
}) => {
  test.skip(isMobile, 'Keyboard flow is tested on desktop');
  await loginAsDemo(page);
  await page.reload();
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  await page.keyboard.press('Tab');
  const skip = page.getByRole('link', { name: /skip to main content/i });
  await expect(skip).toBeFocused();
  await skip.press('Enter');
  await expect(page.locator('main')).toBeFocused();
});

test('client-side navigation moves focus to the main region', async ({ page, isMobile }) => {
  test.skip(isMobile, 'Sidebar links are only visible on desktop');
  await loginAsDemo(page);
  await page
    .getByRole('navigation', { name: 'Primary' })
    .getByRole('link', { name: 'Lessons' })
    .click();
  await expect(page).toHaveURL(/\/lessons$/);
  await expect(page.locator('main')).toBeFocused();
});
