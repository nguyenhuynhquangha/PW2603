import { expect, type Locator, type Page } from '@playwright/test';

export class HyperlinkPage {
    readonly page: Page;
    constructor(page: Page) {
        this.page = page;
    }

    async goto() {
        await this.page.goto('https://the-internet.herokuapp.com/hyperlink');
    }

    async clickElementalSeleniumLink() {
        const [newPage] = await Promise.all([
            this.page.waitForEvent('popup'),
            this.page.getByRole('link', { name: 'Elemental Selenium' }).click()
        ]);
        return newPage;
    }
}