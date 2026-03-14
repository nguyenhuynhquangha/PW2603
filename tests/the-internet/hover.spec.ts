import {test,expect} from '@playwright/test'

test.describe('hover tests', () => {
    test('verify hover text', async ({page}) => {
        await page.goto('https://the-internet.herokuapp.com/hovers');
        await page.getByRole('img', { name: 'User Avatar' }).first().hover();
        await expect(page.locator('div.figure').nth(0).locator('h5')).toHaveText('name: user1');
        await page.getByRole('img', { name: 'User Avatar' }).nth(1).hover();
        await expect(page.locator('div.figure').nth(1).locator('h5')).toHaveText('name: user2');
        await page.getByRole('img', { name: 'User Avatar' }).nth(2).hover();
        await expect(page.locator('div.figure').nth(2).locator('h5')).toHaveText('name: user3');
    }); 
});