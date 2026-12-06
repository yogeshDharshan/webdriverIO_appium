import { expect } from '@wdio/globals';
import HomePage from '../pageobjects/home.page.js';
import LoginPage from '../pageobjects/login.page.js';

describe('Demo App - Login screen', () => {

    beforeEach(async () => {
        // Restart the app so the form fields are empty, then open the Login
        // screen. A test must not rely on what an earlier test left behind.
        await LoginPage.restartApp();
        await HomePage.openLogin();
    });

    afterEach(async () => {
        // Close the result dialog so it cannot block the next test.
        await LoginPage.closeAlert();
    });

    it('should log in with valid credentials', async () => {

        await LoginPage.login('test@webdriver.io', 'Password1!');

        await expect(await LoginPage.getAlertTitle()).toBe('Success');
        await expect(await LoginPage.getAlertMessage())
            .toContain('You are logged in!');
    });

    it('should sign up a new account', async () => {

        await LoginPage.signUp('new.user@webdriver.io', 'Password1!');

        await expect(await LoginPage.getAlertTitle()).toBe('Signed Up!');
        await expect(await LoginPage.getAlertMessage())
            .toContain('You successfully signed up!');
    });

});
