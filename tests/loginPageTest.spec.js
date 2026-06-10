import {expect, test} from '@playwright/test';
import {LoginPage} from '../pages/loginPage';
import testData from '../testData/testData.json';

test.describe('OrangeHRM Demo site Login', ()=>{

    let login;

test.beforeEach('Login Url', async ({page})=>{

     login = new LoginPage(page);
     await login.goToLoginPage(process.env.BASE_URL);


})

test('Login to the page', async ({page})=>{
    
    await login.loginAs(testData.loginUsername, testData.loginPassword);
    //await page.pause();
    await expect(page).toHaveURL('https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index');
    await expect(page).toHaveTitle('OrangeHRM');
    


})


   






})

