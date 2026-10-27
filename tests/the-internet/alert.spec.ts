import {test,expect} from '@playwright/test'

test.describe('alert tests', () => {
    test('verify alert text', async ({page}) => {
        await page.goto('https://the-internet.herokuapp.com/javascript_alerts');
        page.on('dialog', dialog => dialog.accept());
        await page.getByRole('button', { name: 'Click for JS Alert' }).click();
        await expect(page.locator('#result')).toHaveText('You successfully clicked an alert');
    });
    test('verify confirm text', async ({page}) => {
        await page.goto('https://the-internet.herokuapp.com/javascript_alerts');
        page.on('dialog', dialog => dialog.dismiss());
        await page.getByRole('button', { name: 'Click for JS Confirm' }).click();
        await expect(page.locator('#result')).toHaveText('You clicked: Cancel');
     });
     test('verify confirm cancel', async ({page}) => {
        await page.goto('https://the-internet.herokuapp.com/javascript_alerts');
        page.on('dialog', dialog => dialog.dismiss());
        await page.getByRole('button', { name: 'Click for JS Confirm' }).click();
        await expect(page.locator('#result')).toHaveText('You clicked: Cancel');
     });

     test('verify prompt text', async ({page}) => {
        await page.goto('https://the-internet.herokuapp.com/javascript_alerts');
        page.on('dialog', dialog => dialog.accept('Playwright'));
        await page.getByRole('button', { name: 'Click for JS Prompt' }).click();
        await expect(page.locator('#result')).toHaveText('You entered: Playwright');
     });
     test('verify prompt cancel', async ({page}) => {
        await page.goto('https://the-internet.herokuapp.com/javascript_alerts');
        page.on('dialog', dialog => dialog.dismiss());
        await page.getByRole('button', { name: 'Click for JS Prompt' }).click();
        await expect(page.locator('#result')).toHaveText('You entered: null');
        });
});