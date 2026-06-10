import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/loginPage';
import { RecruitmentPage } from '../pages/recruitmentPage';
import testData from '../testdata/testData.json';

test.describe('Recruitment Module', () => {

    let login;
    let recruitment;

    test.beforeEach(async ({ page }) => {
        login = new LoginPage(page);
        recruitment = new RecruitmentPage(page);

        await login.goToLoginPage(process.env.BASE_URL);
        await login.loginAs(testData.loginUsername, testData.loginPassword);
    });

    test('Add new candidate', async () => {
        const { firstName, lastName, vacancy, email, contact,
                resumePath, keywords, applicationDay, notes,
                attachmentPath } = testData.recruitment;

        await recruitment.addCandidate({
            firstName,
            lastName,
            vacancy,
            email,
            contact,
            resumePath,
            keywords,
            applicationDay,
            notes
        });

        const message = await recruitment.getSnackbarMessage();
        expect(message).toContain('Successfully Saved');

        // Upload attachment after candidate is saved
        await recruitment.uploadAttachment(attachmentPath);

        const attachmentMessage = await recruitment.getSnackbarMessage();
        expect(attachmentMessage).toContain('Successfully Saved');
    });
});
