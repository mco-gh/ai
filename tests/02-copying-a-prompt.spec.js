const { test, expect } = require('@playwright/test');
const { openCourse } = require('./helpers');

test('a prompt can be copied, ready to paste', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await openCourse(page, '/ai/setup/');
  await page.getByRole('button', { name: 'Copy' }).click();
  await expect(page.getByRole('button', { name: 'Copied ✓' })).toBeVisible();
  await expect.poll(() => page.evaluate(() => navigator.clipboard.readText())).toBe('Create a file called hello.html with a big, colourful "Hello from Claude Code!" heading, then tell me how to open it in my browser.');
  await expect(page.getByRole('button', { name: 'Copy', exact: true })).toBeVisible();
});
