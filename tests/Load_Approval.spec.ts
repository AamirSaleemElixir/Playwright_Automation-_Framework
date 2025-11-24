import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://dev-stage1.elixirlab.net/web/tango');
  await page.getByRole('textbox', { name: 'Login' }).dblclick();
  await page.getByRole('textbox', { name: 'Login' }).fill('autodev');
  await page.getByRole('textbox', { name: 'Login' }).press('Tab');
  await page.getByRole('textbox', { name: 'Password' }).click();
  await page.getByRole('textbox', { name: 'Password' }).fill('123');
  await page.getByRole('button', { name: 'Log In' }).click();
  await page.getByRole('link', { name: 'Approvals' }).click();
  await page.waitForTimeout(5000);
  await page.goto('https://deltadefenders-qa.elixirlab.net/elixir/default/approvals/my?sort=createdAt&dir=desc');
  await page.locator('#right').getByText('AS').click();
  await page.getByText('Logout').click();
});