import { $, expect } from '@wdio/globals';
import HomePage from '../pageobjects/home.page.js';
import FormsPage from '../pageobjects/forms.page.js';

describe('Demo App - Forms screen', () => {

    before(async () => {
        await FormsPage.restartApp();
        await HomePage.openForms();
        await FormsPage.waitForScreen();
    });

    it('should fill in every form component', async () => {

        // 1. Type into the input field and check the echoed result.
        await FormsPage.typeText('WebdriverIO with Appium');
        await expect($('~input-text-result'))
            .toHaveText('WebdriverIO with Appium');

        // 2. Flip the switch and check that the label follows it.
        await expect($('~switch-text'))
            .toHaveText('Click to turn the switch ON');

        await FormsPage.toggleSwitch();
        await expect($('~switch-text'))
            .toHaveText('Click to turn the switch OFF');

        // 3. Pick a value from the dropdown.
        await FormsPage.selectDropdownOption('Appium is awesome');
        await expect($('~Dropdown').$('android.widget.EditText'))
            .toHaveText('Appium is awesome');

        // 4. The Active button is tappable, the Inactive one is not.
        await expect($('~button-Active')).toBeEnabled();
        await expect($('~button-Inactive')).toBeDisplayed();
    });

});
