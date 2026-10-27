// import {test, expect} from '@playwright/test';
// import fs from 'fs';

// test('download a file', async ({page}) => {
//     await page.goto('https://the-internet.herokuapp.com/download');
//     const [download] = await Promise.all([
//         page.waitForEvent('download'),
//         page.getByRole('link', { name: 'Jpeg_with_exif.jpeg' }).click(),
//     ]);

//     const suggestedFilename = download.suggestedFilename();
//     expect(suggestedFilename).toBe('Jpeg_with_exif.jpeg');

//     const filePath = 'tests/resources/download/'+suggestedFilename;
//     await download.saveAs(filePath);
//     expect(fs.existsSync(filePath)).toBeTruthy();
// });

// test('download multiple files', async ({page}) => {
//     await page.goto('https://the-internet.herokuapp.com/download');
//     const fileNames = ["bb.txt","sample.txt"];

//    for (const fileName of fileNames) {
//         const [download] = await Promise.all([
//             page.waitForEvent('download'),
//             page.getByRole('link', { name: fileName }).first().click(),
//         ]);

//         const suggestedFilename = download.suggestedFilename();
//         expect(suggestedFilename).toBe(fileName);

//         const filePath = 'tests/resources/download/'+suggestedFilename;
//         await download.saveAs(filePath);
//         expect(fs.existsSync(filePath)).toBeTruthy();
//     }
// });

import { test, expect } from './fixtures/the-internet.fixture';
import fs from 'fs';
test('download a file', async ({ downloadPage }) => {
    await downloadPage.goto();
    const download = await downloadPage.downloadFile('README.md');
    const suggestedFilename = download.suggestedFilename();
    expect(suggestedFilename).toBe('README.md');

    const filePath = 'tests/resources/download/'+suggestedFilename;
    await download.saveAs(filePath);
    expect(fs.existsSync(filePath)).toBeTruthy();
});
test('download multiple files', async ({ downloadPage }) => {
    await downloadPage.goto();
    const fileNames = ["README.md","sample.txt"];

   for (const fileName of fileNames) {
        const download = await downloadPage.downloadFile(fileName);
        const suggestedFilename = download.suggestedFilename();
        expect(suggestedFilename).toBe(fileName);

        const filePath = 'tests/resources/download/'+suggestedFilename;
        await download.saveAs(filePath);
        expect(fs.existsSync(filePath)).toBeTruthy();
    }
});