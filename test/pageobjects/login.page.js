import BasePage from '../base/base.page.js';

/**
 * The Login screen, which carries both the Login and the Sign Up form.
 */
class LoginPage extends BasePage {

    // Fill in the Login form and submit it.
    async login (email, password) {
        await this.tap($('~button-login-container'));
        await this.setValue($('~input-email'), email);
        await this.setValue($('~input-password'), password);
        await this.tap($('~button-LOGIN'));
    }

    // Fill in the Sign Up form and submit it.
    async signUp (email, password) {
        await this.tap($('~button-sign-up-container'));
        await this.setValue($('~input-email'), email);
        await this.setValue($('~input-password'), password);
        await this.setValue($('~input-repeat-password'), password);
        await this.tap($('~button-SIGN UP'));
    }

    // Read the title of the result dialog.
    async getAlertTitle () {
        const title = $('//*[@resource-id="com.wdiodemoapp:id/alert_title"]');
        await this.waitForDisplayed(title);
        return title.getText();
    }

    // Read the message out of the result dialog.
    async getAlertMessage () {
        const message = $('//*[@resource-id="android:id/message"]');
        await this.waitForDisplayed(message);
        return message.getText();
    }

    // Close the result dialog.
    async closeAlert () {
        await this.tap($('//*[@text="OK"]'));
    }
}

export default new LoginPage();
