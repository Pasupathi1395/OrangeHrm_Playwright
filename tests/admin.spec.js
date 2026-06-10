import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/loginPage';
import { AdminPage } from '../pages/adminPage';
import testData from '../testdata/testData.json';

test.describe('Admin Module', () => {

    let login;
    let admin;

    test.beforeEach(async ({ page }) => {

        login = new LoginPage(page);
        admin = new AdminPage(page);

        await login.goToLoginPage(process.env.BASE_URL);

        await login.loginAs(
            testData.loginUsername,
            testData.loginPassword
        );
    });

    test('Add New User', async ({ page }) => {

        await admin.addNewUser(
            testData.userRoleValue,
            testData.empNameText,
            testData.statusValue,
            testData.addUserNameText,
            testData.addPasswordText,
            testData.addConfirmPasswordText
        );

        const snackbarMessage = await admin.getSnackbarMessage();

        console.log(snackbarMessage);

         // Validation
        await expect(snackbarMessage).toContain('Successfully Saved');

        //await expect(page).toHaveURL(/admin/);
    });

    test('search the system user', async ({page})=>{

        await admin.searchSystemUser(testData.searchUserName, testData.userRole, testData.empname, testData.searchstatus);
        await expect(page.getByRole('table').getByText('manda user')).toBeVisible();


    })
});