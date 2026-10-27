import { expect, type Locator, type Page } from '@playwright/test';

export class BrokenImage {
    readonly page: Page;
    constructor(page: Page) {
        this.page = page;
    }
    async goto() {
        await this.page.goto('https://the-internet.herokuapp.com/broken_images');
    }
    locator(selector: string): Locator {
        return this.page.locator(selector);
    }

}