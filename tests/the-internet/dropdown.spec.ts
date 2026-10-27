import{test, expect} from './fixtures/the-internet.fixture';

test('test value selection', async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/dropdown');
    await page.locator('#dropdown').selectOption('Option 1');
    // await expect(page.locator('#dropdown')).toHaveValue('1');
    await expect(page.locator('#dropdown>option:checked')).toHaveText('Option 1');

});

test('Dropdown with multiple options', async ({ page }) => {
    await page.goto('https://output.jsbin.com/osebed/2');
    await page.locator('#fruits').selectOption(['apple', 'banana']);
    await expect(page.locator('#fruits > option:checked')).toHaveText(['Banana', 'Apple' ]);
    await page.locator('#fruits').selectOption([]);
    await expect(page.locator('#fruits > option:checked')).toHaveText([]);
});

test('value of dropdown', async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/dropdown');
    const options = page.locator('#dropdown option');
    await expect(options).toHaveCount(3);
    await expect(options.nth(0)).toHaveText('Please select an option');
    await expect(options.nth(1)).toHaveText('Option 1');
    await expect(options.nth(2)).toHaveText('Option 2');
});


test('check value of dropdown', async ({ dropdownPage }) => {
    await dropdownPage.goto();
    const optionsText = await dropdownPage.getAllOptionsText();
    expect(optionsText).toEqual(['Please select an option', 'Option 1', 'Option 2']);
    // So sánh với mảng mong đợi
});