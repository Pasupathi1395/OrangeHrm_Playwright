import { BasePage } from './basePage';

export class Pim extends BasePage {

    constructor(page) {
        super(page);

        // Navigation
        this.pimMenu = page.getByRole('link', { name: 'PIM' });

        // Add Employee form locators
        this.addButton = page.getByRole('button', { name: 'Add' });
        this.firstNameInput = page.getByPlaceholder('First Name');
        this.middleNameInput = page.getByPlaceholder('Middle Name');
        this.lastNameInput = page.getByPlaceholder('Last Name');
        this.loginDetailsToggle = page.locator('.oxd-switch-input');
        this.saveButton = page.getByRole('button', { name: 'Save' });
    }

    async navigateToPim() {
        await this.pimMenu.waitFor({ state: 'visible' });
        await this.pimMenu.click();
    }

    async clickAdd() {
        await this.addButton.click();
    }

    async enterFirstName(firstName) {
        await this.firstNameInput.fill(firstName);
    }

    async enterMiddleName(middleName) {
        await this.middleNameInput.fill(middleName);
    }

    async enterLastName(lastName) {
        await this.lastNameInput.fill(lastName);
    }

    async enableLoginDetails() {
        const isChecked = await this.loginDetailsToggle.isChecked();
        if (!isChecked) {
            await this.loginDetailsToggle.click();
        }
    }

    async clickSave() {
        await this.saveButton.click();
    }

    async addEmployee(firstName, middleName, lastName) {
        await this.navigateToPim();
        await this.clickAdd();
        await this.enterFirstName(firstName);
        await this.enterMiddleName(middleName);
        await this.enterLastName(lastName);
        await this.enableLoginDetails();
        await this.clickSave();
    }
}
