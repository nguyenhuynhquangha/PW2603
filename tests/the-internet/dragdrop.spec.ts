import { test, expect } from './fixtures/the-internet.fixture';

// import { test, expect } from '@playwright/test';
// test.describe('drag and drop tests', () => {
// test('drag and drop test', async ({ page }) => {
//     await page.goto('https://the-internet.herokuapp.com/drag_and_drop');
//     await page.locator('#column-a').dragTo(page.locator('#column-b'));
//     const columnAContent = await page.locator('#column-a').textContent();
//     await expect(columnAContent).toBe('B');

//     await page.locator('#column-a').dragTo(page.locator('#column-b'));
//     const columnAContentAfterDrag = await page.locator('#column-a').textContent();
//     await expect(columnAContentAfterDrag).toBe('A');
// });
// test('drag and drop test from b to a', async ({ page }) => {
//     await page.goto('https://the-internet.herokuapp.com/drag_and_drop');
//     ent = await page.locator('#column-b').dragTo(page.locator('#column-a'));
//     const columnAContait page.locator('#column-a').textContent();
//     await expect(columnAContent).toBe('B');
// });

// });

test('drag and drop test POM', async ({ dragDropPage }) => {
    await dragDropPage.goto();
    const ElementA = dragDropPage.locator('#column-a');
    const ElementB = dragDropPage.locator('#column-b');
    await dragDropPage.dragAndDrop(ElementA, ElementB);
    const columnAContent = await dragDropPage.getColumnAContent();
    await expect(columnAContent).toBe('B');
})