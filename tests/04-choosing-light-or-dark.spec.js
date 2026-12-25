const { test, expect } = require('@playwright/test');
const { openCourse, nav } = require('./helpers');

const background = (page) => page.evaluate(() => getComputedStyle(document.body).backgroundColor);

test('light or dark is kept on every page', async ({ page }) => {
  await openCourse(page);
  const light = await background(page);
  await page.getByRole('button', { name: '☀️ Light' }).click();
  await expect(page.getByRole('button', { name: '🌙 Dark' })).toBeVisible();
  await expect.poll(() => background(page)).not.toBe(light);
  await nav(page).getByRole('link', { name: 'Setup' }).click();
  await expect(page.getByRole('button', { name: '🌙 Dark' })).toBeVisible();
  await expect.poll(() => background(page)).not.toBe(light);
  await page.getByRole('button', { name: '🌙 Dark' }).click();
  await page.getByRole('button', { name: '💻 System' }).click();
  await expect.poll(() => background(page)).toBe(light);
});
