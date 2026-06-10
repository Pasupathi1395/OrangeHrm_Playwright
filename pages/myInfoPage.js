import { BasePage } from './basePage';

export class MyInfoPage extends BasePage {

    constructor(page) {
        super(page);

        // Navigation
        this.myInfoMenu = page.getByRole('link', { name: 'My Info' });
        this.contactDetailsTab = page.getByRole('link', { name: 'Contact Details' });

        // Personal Details - Name fields
        this.firstNameInput = page.getByRole('textbox', { name: 'First Name' });
        this.middleNameInput = page.getByRole('textbox', { name: 'Middle Name' });
        this.lastNameInput = page.getByRole('textbox', { name: 'Last Name' });

        // Personal Details - Other fields
        this.employeeIdInput = page.locator('//label[text()="Employee Id"]/following::input[1]');
        this.otherIdInput = page.locator('//label[text()="Other Id"]/following::input[1]');
        this.drivingLicenseInput = page.locator('//label[text()="Driver\'s License Number"]/following::input[1]');
        this.licenseExpiryDateIcon = page.locator('//label[contains(text(),"License Expiry Date")]/following::i[contains(@class,"bi-calendar")][1]');
        this.nationalityDropdown = page.locator('//label[text()="Nationality"]/following::div[contains(@class,"oxd-select-text")][1]');
        this.maritalStatusDropdown = page.locator('//label[text()="Marital Status"]/following::div[contains(@class,"oxd-select-text")][1]');
        this.dateOfBirthIcon = page.locator('//label[text()="Date of Birth"]/following::i[contains(@class,"bi-calendar")][1]');
        this.genderMaleRadio = page.locator('.oxd-radio-input').first();
        this.genderFemaleRadio = page.locator('.oxd-radio-input').nth(1);

        // Personal Details save button
        this.personalDetailsSaveButton = page.locator('form').filter({ hasText: 'Employee Full NameEmployee' }).getByRole('button');

        // Custom Fields
        this.bloodTypeDropdown = page.locator('//label[text()="Blood Type"]/following::div[contains(@class,"oxd-select-text")][1]');
        this.customFieldsSaveButton = page.locator('form').filter({ hasText: 'Blood Type' }).getByRole('button');
    }

    async navigateToMyInfo() {
        await this.myInfoMenu.waitFor({ state: 'visible' });
        await this.myInfoMenu.click();
    }

    async enterFirstName(firstName) {
        await this.firstNameInput.clear();
        await this.firstNameInput.fill(firstName);
    }

    async enterMiddleName(middleName) {
        await this.middleNameInput.clear();
        await this.middleNameInput.fill(middleName);
    }

    async enterLastName(lastName) {
        await this.lastNameInput.clear();
        await this.lastNameInput.fill(lastName);
    }

    async enterOtherId(otherId) {
        await this.otherIdInput.clear();
        await this.otherIdInput.fill(otherId);
    }

    async selectNationality(nationality) {
        await this.nationalityDropdown.click();
        await this.page.getByRole('option', { name: nationality }).click();
    }

    async selectMaritalStatus(status) {
        await this.maritalStatusDropdown.click();
        await this.page.getByRole('option', { name: status }).click();
    }

    async selectDateOfBirth(day) {
        await this.dateOfBirthIcon.click();
        await this.page.getByText(day, { exact: true }).click();
    }

    async selectGender(gender) {
        if (gender === 'Male') {
            await this.genderMaleRadio.click();
        } else {
            await this.genderFemaleRadio.click();
        }
    }

    async savePersonalDetails() {
        await this.personalDetailsSaveButton.click();
    }

    async selectBloodType(bloodType) {
        await this.bloodTypeDropdown.click();
        await this.page.getByRole('option', { name: bloodType }).click();
    }

    async saveCustomFields() {
        await this.customFieldsSaveButton.click();
    }

    async navigateToContactDetails() {
        await this.contactDetailsTab.click();
    }

    async updatePersonalDetails({ firstName, middleName, lastName, otherId, nationality, maritalStatus, dateOfBirthDay, gender }) {
        await this.navigateToMyInfo();
        await this.enterFirstName(firstName);
        await this.enterMiddleName(middleName);
        await this.enterLastName(lastName);
        await this.enterOtherId(otherId);
        await this.selectNationality(nationality);
        await this.selectMaritalStatus(maritalStatus);
        await this.selectDateOfBirth(dateOfBirthDay);
        await this.selectGender(gender);
        await this.savePersonalDetails();
    }

    async updateCustomFields(bloodType) {
        await this.selectBloodType(bloodType);
        await this.saveCustomFields();
    }
}
