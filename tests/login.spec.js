const { test } = require('@playwright/test');
const LoginPage = require('../pages/LoginPage');

test('Login with valid credentials', async ({ page }) => {

    const loginPage = new LoginPage(page);

    await loginPage.navigate();

    await loginPage.clickLoginTab();

    await loginPage.login(
        process.env.EMAIL,
        process.env.PASSWORD
    );

    await loginPage.verifyLoginSuccess();
});