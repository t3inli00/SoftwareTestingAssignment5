import { expect, test } from '@playwright/test';
//Tast 4 - creat e2e positive, when button clicked
test('Dog image loads when button is clicked', async ({ page }) => {
  await page.goto('/');
  const button = page.locator('button');
  await page.waitForResponse('**/api/dogs/random');
  await button.click();

  await page.waitForResponse('**/api/dogs/random');

  const image = page.locator('img');
  await expect(image).toHaveAttribute('src');

  const src = await image.getAttribute('src');
  expect(src?.startsWith('https://')).toBe(true);
});