/**
 * Base page object.
 *
 * Holds the behaviour that every screen shares, so the individual page objects
 * only have to describe their own selectors and actions.
 */
export default class BasePage {

    /**
     * Waits until an element is visible. Use it before tapping, typing or asserting.
     * The wait length comes from `waitforTimeout` in wdio.conf.js.
     */
    async waitForDisplayed (element) {
        await element.waitForDisplayed({
            timeoutMsg: `Element was not displayed after ${browser.options.waitforTimeout} ms`
        });
        return element;
    }

    // Wait for an element, then tap it.
    async tap (element) {
        await this.waitForDisplayed(element);
        await element.click();
    }

    /**
     * Clear a field, type a value, then close the keyboard.
     * Clear first, or the new text is added to the old text.
     * Close the keyboard, or it may cover the next button.
     */
    async setValue (element, value) {
        await this.waitForDisplayed(element);
        await element.click();
        await element.clearValue();
        await element.setValue(value);
        await this.hideKeyboard();
    }

    /**
     * Restart the app so each test starts on a freshly mounted screen with
     * empty form fields. We can also use clearing app data.
     */
    async restartApp () {
        const appId = 'com.wdiodemoapp';
        await driver.terminateApp(appId);
        await driver.activateApp(appId);
    }

    // Close the on-screen keyboard if it is open.
    async hideKeyboard () {
        if (await driver.isKeyboardShown()) {
            await driver.hideKeyboard();
        }
    }
}
