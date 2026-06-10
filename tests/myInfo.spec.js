import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/loginPage';
import { MyInfoPage } from '../pages/myInfoPage';
import testData from '../testdata/testData.json';

test.describe('My Info Module', () => {

    let login;
    let myInfo;

    test.beforeEach(async ({ page }) => {
        login = new LoginPage(page);
        myInfo = new MyInfoPage(page);

        await login.goToLoginPage(process.env.BASE_URL);
        await login.loginAs(testData.loginUsername, testData.loginPassword);
    });

    test('Update personal details', async ({ page }) => {
        const data = testData.myInfo;

        await myInfo.updatePersonalDetails({
            firstName:      data.firstName,
            middleName:     data.middleName,
            lastName:       data.lastName,
            otherId:        data.otherId,
            nationality:    data.nationality,
            maritalStatus:  data.maritalStatus,
            dateOfBirthDay: data.dateOfBirthDay,
            gender:         data.gender
        });

        await expect(page.getByRole('heading', { name: 'PIM' })).toBeVisible();

        const message = await myInfo.getSnackbarMessage();
        expect(message).toContain('Successfully Saved');
    });

    test('Update custom fields - blood type', async () => {
        await myInfo.navigateToMyInfo();
        await myInfo.updateCustomFields(testData.myInfo.bloodType);

        const message = await myInfo.getSnackbarMessage();
        expect(message).toContain('Successfully Saved');
    });

    test('Navigate to Contact Details tab', async ({ page }) => {
        await myInfo.navigateToMyInfo();
        await myInfo.navigateToContactDetails();

        await expect(page.getByRole('heading', { name: 'Contact Details' })).toBeVisible();
    });
});
