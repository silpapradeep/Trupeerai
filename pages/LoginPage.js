const { expect } = require('@playwright/test');

class LoginPage {
    constructor(page) {
        this.page = page;

        this.loginTab = page.getByRole('tab', { name: 'Login' });
        this.email = page.getByRole('textbox', { name: 'Email' });
        this.password = page.getByRole('textbox', { name: 'Password' });
        this.loginButton = page.getByRole('button', { name: 'Login' });

        this.welcomeBack = page.getByText('Welcome back!');
        this.homeText = page.getByText("What’s on your mind today?");
        this.accessRestricted = page.getByText(/Access restricted|device limit/i);
    }

    async navigate() {
        await this.page.goto(process.env.BASE_URL);
        await this.page.waitForLoadState('networkidle');
        await expect(this.loginButton).toBeVisible({ timeout: 30000 });
        if (await this.accessRestricted.isVisible()) {
            throw new Error('Access restricted: device limit exceeded. Tests cannot proceed with this account.');
        }
    }

    async clickLoginTab() {
        await this.loginTab.click();
    }

    async waitForLoginResult() {
        const success = this.welcomeBack.waitFor({ state: 'visible', timeout: 30000 }).then(() => 'success');
        const blocked = this.accessRestricted.waitFor({ state: 'visible', timeout: 30000 }).then(() => 'blocked');
        return Promise.race([success, blocked]);
    }

    async login(email, password) {
        await expect(this.email).toBeVisible({ timeout: 30000 });
        await expect(this.password).toBeVisible({ timeout: 30000 });
        await expect(this.loginButton).toBeVisible({ timeout: 30000 });

        await this.email.fill(email);
        await this.password.fill(password);
        await this.loginButton.click();

        const result = await this.waitForLoginResult();
        if (result === 'blocked') {
            throw new Error('Login blocked: access restricted or device limit exceeded.');
        }
    }

    async verifyLoginSuccess() {
        await expect(
            this.welcomeBack,
            'Welcome back message should be visible after login'
        ).toBeVisible({ timeout: 30000 });

        await expect(
            this.homeText,
            'Home page should be displayed after login'
        ).toBeVisible();
    }
}
module.exports = LoginPage;