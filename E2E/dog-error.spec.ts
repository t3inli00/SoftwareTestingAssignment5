import { expect, test } from '@playwright/test';
//Tast 5 - creat e2e negative, when the API call falls
test('Error when API call fails', async ({ page }) => {

  await page.route('**/api/dogs/random', route => {
    route.abort();
  });

  await page.goto('/');

  const errorElement = page.getByText(/error/i);

  await expect(errorElement).toBeVisible();
});