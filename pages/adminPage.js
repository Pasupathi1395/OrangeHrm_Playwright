import { BasePage } from './basePage';

export class AdminPage extends BasePage {

    constructor(page) {
        super(page);

        // Navigation
        this.adminMenu = page.getByRole('link', { name: 'Admin' });

        // Add User form locators
        this.addButton = page.getByRole('button', { name: 'Add' });
        this.userRoleDropdown = page.locator('(//div[contains(@class,"oxd-select-text")])[1]');
        this.employeeNameField = page.getByPlaceholder('Type for hints...');
        this.statusDropdown = page.locator('//label[text()="Status"]/following::div[contains(@class,"oxd-select-text")][1]');
        this.usernameField = page.locator('(//input[contains(@class,"oxd-input")])[2]');
        this.passwordField = page.locator('(//input[@type="password"])[1]');
        this.confirmPasswordField = page.locator('(//input[@type="password"])[2]');
        this.saveButton = page.getByRole('button', { name: 'Save' });

        // Search form locators
        this.searchUsername = page.locator('//label[text()="Username"]/ancestor::div[contains(@class,"oxd-input-group")]//input');
        this.searchUserRoleDropdown = page.getByText('-- Select --').first();
        this.searchStatusDropdown = page.locator('//label[text()="Status"]/following::div[contains(@class,"oxd-select-text")][1]');
        this.searchStatusOption = page.locator('[role="option"]');
        this.searchEmployeeName = page.getByPlaceholder('Type for hints...');
        this.searchButton = page.getByRole('button', { name: 'Search' });
        this.autocompleteOptions = page.locator('.oxd-autocomplete-option');
    }

    async openAdminPage() {
        await this.adminMenu.waitFor({ state: 'visible' });
        await this.adminMenu.click();
    }

    async clickAddButton() {
        await this.addButton.click();
    }

    async selectUserRole(userRole) {
        await this.userRoleDropdown.click();
        await this.page.getByRole('option', { name: userRole }).click();
    }

    async enterEmployeeName(employeeName) {
        await this.employeeNameField.fill(employeeName);

        // Wait for search to complete
        await this.page.locator('text=Searching....').waitFor({ state: 'hidden', timeout: 10000 });

        const option = this.autocompleteOptions.first();
        await option.waitFor({ state: 'visible' });
        await option.click();
    }

    async selectStatus(status) {
        await this.statusDropdown.click();
        const option = this.page.getByRole('option', { name: status });
        await option.waitFor({ state: 'visible' });
        await option.click();
    }

    async enterUsername(username) {
        await this.usernameField.fill(username);
    }

    async enterPassword(password) {
        await this.passwordField.fill(password);
    }

    async enterConfirmPassword(confirmPassword) {
        await this.confirmPasswordField.fill(confirmPassword);
    }

    async clickSaveButton() {
        await this.saveButton.click();
    }

    async addNewUser(userRole, employeeName, status, username, password, confirmPassword) {
        await this.openAdminPage();
        await this.clickAddButton();
        await this.selectUserRole(userRole);
        await this.enterEmployeeName(employeeName);
        await this.selectStatus(status);
        await this.enterUsername(username);
        await this.enterPassword(password);
        await this.enterConfirmPassword(confirmPassword);
        await this.clickSaveButton();
    }

    async searchByUsername(username) {
        await this.searchUsername.fill(username);
    }

    async searchByUserRole(userRole) {
        await this.searchUserRoleDropdown.click();
        await this.page.getByRole('option', { name: userRole }).click();
    }

    async searchByEmployeeName(empName) {
        await this.searchEmployeeName.fill(empName);

        const option = this.autocompleteOptions
            .filter({ hasText: empName })
            .first();

        await option.waitFor({ state: 'visible' });
        await option.click();
    }

    async searchByStatus(status) {
        await this.searchStatusDropdown.click();
        const option = this.searchStatusOption.filter({ hasText: status });
        await option.first().waitFor({ state: 'visible' });
        await option.first().click();
    }

    async clickSearch() {
        await this.searchButton.click();
    }

    async searchSystemUser(username, userRole, empName, status) {
        await this.openAdminPage();
        await this.searchByUsername(username);
        await this.searchByUserRole(userRole);
        await this.searchByEmployeeName(empName);
        await this.searchByStatus(status);
        await this.clickSearch();
    }
}
