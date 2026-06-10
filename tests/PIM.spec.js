import {test,expect} from '@playwright/test';
import { Pim } from '../pages/PIM';
import { LoginPage } from '../pages/loginPage';
import testData from '../testdata/testData.json';

test.describe('Pim for OrangeHRM', ()=>{

    let login;
    let pim;

    test.beforeEach(async ({page})=>{

        login = new LoginPage(page);
        pim = new Pim(page);

        await login.goToLoginPage(process.env.BASE_URL);

        await login.loginAs(
            testData.loginUsername,
            testData.loginPassword
        );
    })

    test('pim add new user', async ({page})=>{

        await pim.addEmployee(testData.fname, testData.mname, testData.lname);

    })
})
