import BasePage from '../base/base.page.js';

/**
 * The Forms screen: a text input, a switch, a dropdown and the
 * Active / Inactive buttons.
 */
class FormsPage extends BasePage {

    // Wait until the Forms screen is open.
    async waitForScreen () {
        await this.waitForDisplayed($('~Forms-screen'));
    }

    // Type a value into the input field.
    async typeText (value) {
        await this.setValue($('~text-input'), value);
    }

    // Flip the switch.
    async toggleSwitch () {
        await this.tap($('~switch'));
    }

    // Open the dropdown and pick an option by its visible label.
    async selectDropdownOption (label) {
        await this.tap($('~Dropdown'));
        await this.tap($(`android=new UiSelector().text("${label}")`));
    }
}

export default new FormsPage();
