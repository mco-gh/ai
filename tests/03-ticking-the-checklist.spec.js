const { test, expect } = require('@playwright/test');
const { openCourse, nav } = require('./helpers');

test('what you tick stays ticked', async ({ page }) => {
  await openCourse(page, '/ai/setup/');
  await expect(page.getByText('0 of 9 done')).toBeVisible();
  await page.getByLabel(/^A free GitHub account/).check();
  await page.getByLabel(/^A folder for the course/).check();
  await expect(page.getByText('2 of 9 done')).toBeVisible();
  await nav(page).getByRole('link', { name: 'Home' }).click();
  await nav(page).getByRole('link', { name: 'Setup' }).click();
  await expect(page.getByText('2 of 9 done')).toBeVisible();
  await expect(page.getByLabel(/^A free GitHub account/)).toBeChecked();
  await expect(page.getByLabel(/^A free Netlify account/)).not.toBeChecked();
  await page.getByLabel(/^A free GitHub account/).uncheck();
  await page.reload();
  await expect(page.getByText('1 of 9 done')).toBeVisible();
});
