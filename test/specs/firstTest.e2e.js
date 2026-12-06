describe('Demo App Login Screen', () => {

    it('should display the login form', async () => {

        // Tap the Login tab.
        await $('~Login').click();

        // Verify that the email field is displayed.
        await expect($('~input-email')).toBeDisplayed();

    });

});