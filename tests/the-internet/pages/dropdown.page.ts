import { expect, type Locator, type Page } from '@playwright/test';
export class DropdownPage {
    readonly page: Page;


    constructor(page: Page) {
        this.page = page;
    }

    async goto() {
        await this.page.goto('https://the-internet.herokuapp.com/dropdown');
    }

    async selectOptionByValue(value: string) {
        await this.page.locator('#dropdown').selectOption({ value });
    }

    async getSelectedOptionText() {
        const selectedOption = await this.page.locator('#dropdown option:checked');
        return selectedOption.innerText();
    }

    async getAllOptionsText() {
        const options = this.page.locator('#dropdown option');
        const count = await options.count();
        const optionsText = [];
        for (let i = 0; i < count; i++) {
            optionsText.push(await options.nth(i).innerText());
        }
        return optionsText;
    }
}