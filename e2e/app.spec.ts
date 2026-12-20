import { expect, test } from '@playwright/test';

test('additionne deux nombres au clic sur le bouton +', async ({ page }) => {
  await page.goto('/calculs');
  await page.locator('ion-input').nth(0).locator('input').fill('2');
  await page.locator('ion-input').nth(1).locator('input').fill('3');
  await page.locator('ion-button[aria-label="Addition"]').click();
  await expect(page.locator('output.result strong')).toHaveText('5');
});
