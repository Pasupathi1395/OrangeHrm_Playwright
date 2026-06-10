import { BasePage } from './basePage';

export class LeavePage extends BasePage {

    constructor(page) {
        super(page);

        // Navigation
        this.leaveMenu = page.getByRole('link', { name: 'Leave' });
        this.applyOption = page.getByRole('link', { name: 'Apply' });

        // Apply Leave form locators
        this.leaveTypeDropdown = page.locator('.oxd-select-text--after .oxd-icon').first();
        this.fromDateInput = page.getByRole('textbox', { name: 'yyyy-dd-mm' }).first();
        this.toDateInput = page.getByRole('textbox', { name: 'yyyy-dd-mm' }).nth(1);
        this.partialDaysDropdown = page.locator('.oxd-select-text--after .oxd-icon').nth(1);
        this.startDayDropdown = page.locator('.oxd-select-text--after .oxd-icon').nth(2);
        this.endDayDropdown = page.locator('.oxd-select-text--after .oxd-icon').nth(3);
    }

    async navigateToLeave() {
        await this.leaveMenu.waitFor({ state: 'visible' });
        await this.leaveMenu.click();
    }

    async clickApply() {
        await this.applyOption.click();
    }

    async selectLeaveType(leaveType) {
        await this.leaveTypeDropdown.click();
        await this.page.getByRole('option', { name: leaveType }).click();
    }

    async setFromDate(date) {
        await this.fromDateInput.fill(date);
    }

    async setToDate(date) {
        await this.toDateInput.fill(date);
    }

    async selectPartialDays(option) {
        await this.partialDaysDropdown.click();
        await this.page.getByRole('option', { name: option }).click();
    }

    async selectStartDayDuration(duration) {
        await this.startDayDropdown.click();
        await this.page.getByRole('option', { name: duration }).click();
    }

    async selectEndDayDuration(duration) {
        await this.endDayDropdown.click();
        await this.page.getByRole('option', { name: duration }).click();
    }

    async applyLeave(leaveType, fromDate, toDate) {
        await this.navigateToLeave();
        await this.clickApply();
        await this.selectLeaveType(leaveType);
        await this.setFromDate(fromDate);
        await this.setToDate(toDate);
    }
}
