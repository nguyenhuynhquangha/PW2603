import { test, expect } from '@playwright/test';
test('checkbox test', async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/checkboxes');
    await page.getByRole('checkbox').first().check();
    await expect(page.getByRole('checkbox').first()).toBeChecked();
    await page.getByRole('checkbox').nth(1).uncheck();
    await expect(page.getByRole('checkbox').nth(1)).not.toBeChecked();
});
test('checkbox test with locator', async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/checkboxes');
    const checkbox1 = page.locator('#checkboxes input').first();
    const checkbox2 = page.locator('#checkboxes input').nth(1);
    await checkbox1.check();
    await expect(checkbox1).toBeChecked();
    await checkbox2.uncheck();
    await expect(checkbox2).not.toBeChecked();
});