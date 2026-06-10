import { BasePage } from './basePage';

export class RecruitmentPage extends BasePage {

    constructor(page) {
        super(page);

        // Navigation
        this.recruitmentMenu = page.getByRole('link', { name: 'Recruitment' });

        // Candidate form locators
        this.addButton = page.getByRole('button', { name: 'Add' });
        this.firstNameInput = page.getByRole('textbox', { name: 'First Name' });
        this.lastNameInput = page.getByRole('textbox', { name: 'Last Name' });
        this.vacancyDropdown = page.locator('//label[text()="Vacancy"]/following::div[contains(@class,"oxd-select-text")][1]');
        this.emailInput = page.getByRole('textbox', { name: 'Type here' }).first();
        this.contactInput = page.getByRole('textbox', { name: 'Type here' }).nth(1);
        this.resumeBrowseButton = page.getByText('Browse');
        this.resumeFileInput = page.getByRole('button', { name: 'Choose File' });
        this.keywordsInput = page.getByRole('textbox', { name: 'Enter comma seperated words...' });
        this.datePickerIcon = page.locator('.oxd-icon.bi-calendar');
        this.notesTextarea = page.locator('textarea');
        this.saveButton = page.getByRole('button', { name: 'Save' });

        // Resume upload (after save, on shortlist/application stage)
        this.uploadIcon = page.locator('.oxd-icon.bi-upload');
    }

    async navigateToRecruitment() {
        await this.recruitmentMenu.waitFor({ state: 'visible' });
        await this.recruitmentMenu.click();
    }

    async clickAdd() {
        await this.addButton.click();
    }

    async enterFirstName(firstName) {
        await this.firstNameInput.fill(firstName);
    }

    async enterLastName(lastName) {
        await this.lastNameInput.fill(lastName);
    }

    async selectVacancy(vacancyName) {
        await this.vacancyDropdown.click();
        await this.page.getByRole('option', { name: vacancyName }).click();
    }

    async enterEmail(email) {
        await this.emailInput.fill(email);
    }

    async enterContactNumber(contact) {
        await this.contactInput.fill(contact);
    }

    async uploadResume(filePath) {
        await this.resumeBrowseButton.click();
        await this.resumeFileInput.setInputFiles(filePath);
    }

    async enterKeywords(keywords) {
        await this.keywordsInput.fill(keywords);
    }

    async selectApplicationDate(day) {
        await this.datePickerIcon.click();
        await this.page.getByText(day, { exact: true }).click();
    }

    async enterNotes(notes) {
        await this.notesTextarea.fill(notes);
    }

    async clickSave() {
        await this.saveButton.click();
    }

    async uploadAttachment(filePath) {
        await this.uploadIcon.click();
        await this.resumeFileInput.setInputFiles(filePath);
        await this.clickSave();
    }

    async addCandidate({ firstName, lastName, vacancy, email, contact, resumePath, keywords, applicationDay, notes }) {
        await this.navigateToRecruitment();
        await this.clickAdd();
        await this.enterFirstName(firstName);
        await this.enterLastName(lastName);
        await this.selectVacancy(vacancy);
        await this.enterEmail(email);
        await this.enterContactNumber(contact);
        await this.uploadResume(resumePath);
        await this.enterKeywords(keywords);
        await this.selectApplicationDate(applicationDay);
        await this.enterNotes(notes);
        await this.clickSave();
    }
}
