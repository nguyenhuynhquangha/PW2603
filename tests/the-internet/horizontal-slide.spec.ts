import {test, expect} from '@playwright/test';

test('horizontal slide', async ({page}) => {
    await page.goto('https://the-internet.herokuapp.com/horizontal_slider');
    const slider = page.locator('.sliderContainer input');
    var sliderValue = Number(await page.locator('#range').innerText());

    const range=3.5;
    while(sliderValue < range) {
        await slider.press('ArrowRight');
        sliderValue = Number(await page.locator('#range').innerText());
    }
    await expect(sliderValue).toBe(range);
});