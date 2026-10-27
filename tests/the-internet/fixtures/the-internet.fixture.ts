import { test as base } from '@playwright/test';
import { LoginPage } from '../pages/login.page';
import { CheckboxesPage } from '../pages/checkboxes.page';
import { TablePage } from '../pages/table.page';
import { DropdownPage } from '../pages/dropdown.page';
import { HyperlinkPage } from '../pages/hyperlink.page';
import { DownloadPage } from '../pages/download.page';
import { DragDropPage } from '../pages/dragdrop.page';

type TheInternetFixtures = {
    loginPage: LoginPage,
    checkboxesPage: CheckboxesPage,
    tablePage: TablePage,
    dropdownPage: DropdownPage,
    hyperlinkPage: HyperlinkPage,
    downloadPage: DownloadPage,
    dragDropPage: DragDropPage
}

export const test = base.extend<TheInternetFixtures>({
    loginPage: async ({ page }, use) => {
        const loginPage = new LoginPage(page);
        await use(loginPage);
    },
    checkboxesPage: async ({ page }, use) => {
        const checkboxesPage = new CheckboxesPage(page);
        await use(checkboxesPage);
    },
    tablePage: async ({ page }, use) => {
        const tablePage = new TablePage(page);
        await use(tablePage);
    },
    dropdownPage: async ({ page }, use) => {
        const dropdownPage = new DropdownPage(page);
        await use(dropdownPage);
    },
    hyperlinkPage: async ({ page }, use) => {
        const hyperlinkPage = new HyperlinkPage(page);
        await use(hyperlinkPage);
    },
    downloadPage: async ({ page }, use) => {
        const downloadPage = new DownloadPage(page);
        await use(downloadPage);
    },
    dragDropPage: async ({ page }, use) => {
        const dragDropPage = new DragDropPage(page);
        await use(dragDropPage);
    }
});

export { expect } from '@playwright/test';