import {expect, type Locator, type Page} from '@playwright/test';

export class LoginPage {
    readonly page: Page;

    constructor(page: Page) {
        this.page=page;
    }

    async goto(){
        await this.page.goto('https://the-internet.herokuapp.com/login');
    }
    async login(username: string, password: string) {
        await this.page.getByLabel('Username').fill(username);
        await this.page.getByLabel('Password').fill(password);
        await this.page.getByRole('button', { name: 'Login' }).click();
    }

    async getWelcomeMessage() {
        return this.page.locator('h4');
    }
    async getSuccessFlashMessage(){
        return this.page.locator('#flash');
    }
}