import { type Locator, type Page } from '@playwright/test';

export class DragDropPage {
    readonly page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    locator(selector: string): Locator {
        return this.page.locator(selector);
    }

    async goto() {
        await this.page.goto('https://the-internet.herokuapp.com/drag_and_drop');
    }

    async dragAndDrop(sourceLocator: Locator, targetLocator: Locator) {
        await sourceLocator.dragTo(targetLocator);
    }

    async getColumnAContent() {
        return this.page.locator('#column-a').textContent();
    }
}