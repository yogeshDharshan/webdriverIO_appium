import BasePage from '../base/base.page.js';

/**
 * The bottom tab bar, which is shown on every screen of the demo app.
 */
class HomePage extends BasePage {

    // Open the Home screen from the tab bar.
    async openHome () {
        await this.tap($('~Home'));
    }

    // Open the Login screen from the tab bar.
    async openLogin () {
        await this.tap($('~Login'));
    }

    // Open the Forms screen from the tab bar.
    async openForms () {
        await this.tap($('~Forms'));
    }
}

export default new HomePage();
