
import { expect, test } from '@playwright/test';
//Tast 3 - creat e2e positive
test('Dog image loads on page load', async ({ page }) => {
  await page.goto('/');

  await page.waitForResponse('**/api/dogs/random');

  const image = page.locator('img');
  await expect(image).toHaveAttribute('src');

  const src = await image.getAttribute('src');
  expect(src?.startsWith('https://')).toBe(true);
});