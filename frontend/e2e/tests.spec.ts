import { test, expect } from '@playwright/test';

test('login flow with mocked API', async ({ page }) => {
  await page.route('**/auth/login', route => {
    route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({ success: true, data: { token: 'abc', user: { id: 1, name: 'Test' } } }),
    });
  });
  await page.goto('/login', { waitUntil: 'load' });
  await page.waitForLoadState('networkidle');
  await page.getByLabel('Email').fill('test@example.com');
  await page.getByLabel('Password').fill('password123');
  await page.getByRole('button', { name: 'Sign in' }).click();
  await page.waitForURL('/');
});

test('create category flow with mocked API', async ({ page }) => {
  await page.route('**/categories', route => {
    if (route.request().method() === 'GET')
      route.fulfill({ status: 200, body: JSON.stringify({ success: true, data: [] }) });
    else if (route.request().method() === 'POST')
      route.fulfill({ status: 200, body: JSON.stringify({ success: true, data: { id: 123, name: 'New' } }) });
  });

  await page.goto('/categories', { waitUntil: 'load' });
  await page.waitForLoadState('networkidle');
  await page.getByLabel('New category').fill('New');
  await page.getByRole('button', { name: 'Add' }).click();
  await expect(page.locator('text=New')).toBeVisible();
});
