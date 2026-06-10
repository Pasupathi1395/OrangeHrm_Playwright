import { expect } from '@playwright/test';

export class BasePage {

    constructor(page) {
        this.page = page;
        this.snackbar = this.page.locator('.oxd-toast-content');
    }

    async goTo(url) {
        await this.page.goto(url, {
            waitUntil: 'domcontentloaded',
            timeout: 60000
        });
    }

    async click(locator) {
        await locator.click();
    }

    async fill(locator, text) {
        await locator.fill(text);
    }

    async getText(locator) {
        return await locator.textContent();
    }

    async waitFor(locator) {
        await locator.waitFor({ state: 'visible' });
    }

    async isVisible(locator) {
        return await locator.isVisible();
    }

    async hover(locator) {
        await locator.hover();
    }

    async doubleClick(locator) {
        await locator.dblclick();
    }

    async rightClick(locator) {
        await locator.click({ button: 'right' });
    }

    async screenshot(fileName) {
        await this.page.screenshot({
            path: `screenshots/${fileName}.png`,
            fullPage: true
        });
    }

    async getTitle() {
        return await this.page.title();
    }

    async reload() {
        await this.page.reload();
    }

    async getSnackbarMessage(timeout = 10000) {
        await this.snackbar.waitFor({ state: 'visible', timeout });
        return (await this.snackbar.textContent())?.trim();
    }

    async verifySuccessSnackbar(timeout = 10000) {
        await expect(this.snackbar).toBeVisible({ timeout });
    }
}
