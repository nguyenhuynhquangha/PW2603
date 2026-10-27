/**
 * Navigate https://www.vietnamairlines.com/vn/vi/
 * Chon depart la SGN -> HAN, Ngay di 25/3/2026 -> 31/3/2026
 * Verify  từ: SGN đến là HAN, ngày đi là 25/3/2026, ngày về là 31/3/2026
 **/
import {test, expect} from '@playwright/test';

test('verify flight booking details', async ({page}) => {
    await page.goto('https://www.vietnamairlines.com/vn/vi/');

    // Chọn depart là SGN -> HAN
    await page.getByRole('button', { name: 'Chọn điểm đi' }).click();
    // await page.getByRole('option', { name: 'SGN - Sài Gòn' }).click();
    await page.getByRole('combobox', { name: 'Điểm đến' }).selectOption('HAN');

    // Chọn ngày đi 25/3/2026 và ngày về 31/3/2026
    await page.getByLabel('Ngày đi').click();
    await page.getByRole('button', { name: '25' }).click();

    await page.getByLabel('Ngày về').click();
    await page.getByRole('button', { name: '31' }).click();

    // Verify thông tin chuyến bay
    const depart = await page.getByRole('combobox', { name: 'Điểm đi' }).inputValue();
    const destination = await page.getByRole('combobox', { name: 'Điểm đến' }).inputValue();
    const departDate = await page.getByLabel('Ngày đi').inputValue();
    const returnDate = await page.getByLabel('Ngày về').inputValue();

    expect(depart).toBe('SGN');
    expect(destination).toBe('HAN');
    expect(departDate).toBe('2026-03-25');
    expect(returnDate).toBe('2026-03-31');
});
