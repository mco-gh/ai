const { test, expect } = require('@playwright/test');
const { openCourse, nav } = require('./helpers');

test('go through the course page by page, and always see where you are', async ({ page }) => {
  await openCourse(page);
  await expect(page.getByRole('heading', { level: 1, name: 'Build an App with AI' })).toBeVisible();
  await expect(nav(page).getByRole('link', { name: 'Home' })).toHaveAttribute('aria-current', 'page');
  await page.getByRole('link', { name: /Setup checklist/ }).click();
  await expect(page.getByRole('heading', { level: 1, name: 'Setup' })).toBeVisible();
  const titles = ['Your First Website', 'Save and Publish Your Website', 'Build Your App', 'Improve Your App', /^Final Topics and Show/];
  for (const [i, title] of titles.entries()) {
    await page.getByRole('link', { name: new RegExp(`Week ${i + 1}:.*→$`) }).click();
    await expect(page.getByRole('heading', { level: 1, name: title })).toBeVisible();
    await expect(nav(page).getByRole('link', { name: String(i + 1), exact: true })).toHaveAttribute('aria-current', 'page');
  }
  await nav(page).getByRole('link', { name: 'Help' }).click();
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
});
