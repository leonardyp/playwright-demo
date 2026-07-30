import { test, expect } from '@playwright/test';

test('验证示例', async ({ page }) => {
  await page.goto('https://example.com');

  // 文本断言
  await expect(page.locator('h1')).toHaveText('Example Domain');

  // 属性断言
  await expect(page.locator('a')).toHaveAttribute('href', 'https://iana.org/domains/example');

  // 可见性断言
  await expect(page.locator('h1')).toBeVisible();
});