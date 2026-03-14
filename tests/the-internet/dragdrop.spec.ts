import { test, expect } from '@playwright/test';
test.describe('drag and drop tests', () => {
    test('drag and drop test', async ({ page }) => {
        await page.goto('https://the-internet.herokuapp.com/drag_and_drop');
        await page.locator('#column-a').dragTo(page.locator('#column-b'));

        const colA_AfterDrag = await page.locator('#column-a').textContent();
        await expect(colA_AfterDrag).toBe('B');
    });
});