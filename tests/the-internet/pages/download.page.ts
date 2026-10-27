import {expect, type Locator, type Page} from '@playwright/test';
// import fs from 'fs';
export class DownloadPage {
    readonly page: Page;


    constructor(page: Page) {
        this.page = page;
    }
    async goto(){
        await this.page.goto('https://the-internet.herokuapp.com/download');
    }
    async downloadFile(fileName: string) {

        const [download] = await Promise.all([
            this.page.waitForEvent('download'),
            this.page.getByRole('link', { name: fileName }).click(),
        ]);
        console.log('after click');

        return download;
    }
    // async downloadMultipleFile(fileNames: string[]) {
    //     for (const fileName of fileNames) {
    //         const [download] = await Promise.all([
    //             this.page.waitForEvent('download'),
    //             this.page.getByRole('link', { name: fileName }).first().click(),
    //         ]);

    //         const suggestedFilename = download.suggestedFilename();
    //         const filePath = 'tests/resources/download/'+suggestedFilename;
    //         await download.saveAs(filePath);
    //     }
    // }
}