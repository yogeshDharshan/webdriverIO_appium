// The global Appium home (~/.appium) holds uiautomator2@3.10.0, which does not
// support Appium 4 and makes session creation fail with "Could not find a driver
// for automationName 'UiAutomator2'". Point Appium at this project instead, where
// appium-uiautomator2-driver@10.4.3 is installed and matches appium@4.0.2.
process.env.APPIUM_HOME = import.meta.dirname;

export const config = {

    runner: 'local',
    port: 4723,
    specs: ['./test/specs/**/*.js'],
    maxInstances: 1,

    capabilities: [{
        platformName: 'Android',
        'appium:automationName': 'UiAutomator2',
        'appium:deviceName': 'CPH2707',
        'appium:udid': 'dea637c1',
        'appium:appPackage': 'com.wdiodemoapp',
        'appium:appActivity': 'com.wdiodemoapp.MainActivity',
        'appium:autoGrantPermissions': true,
        // This phone (ColorOS) blocks `adb shell pm clear`, which Appium runs to
        // reset app data at session start. Skip that reset.
        'appium:noReset': true,
        // This phone asks for a manual tap on every `adb install`, and the driver
        // otherwise reinstalls its helper APKs (io.appium.settings and the
        // uiautomator2 server) at the start of every session. These are already
        // installed, so skip that step and no install prompt appears.
        // Remove both for one run after a factory reset or a driver upgrade.
        'appium:skipDeviceInitialization': true,
        'appium:skipServerInstallation': true,
        'appium:newCommandTimeout': 240
    }],

    services: [
        ['appium', {
            command: 'appium',
            args: {
                relaxedSecurity: true
            }
        }]
    ],

    framework: 'mocha',
    reporters: [
        'spec',
        ['allure', {
            outputDir: 'allure-results',
            // Keep the raw results folder clean between runs.
            disableWebdriverStepsReporting: false,
            disableWebdriverScreenshotsReporting: false
        }]
    ],
    // Default wait for every waitFor* command, including BasePage.waitForDisplayed.
    // Change the wait length here, not in the page objects.
    waitforTimeout: 20000,

    mochaOpts: {
        ui: 'bdd',
        timeout: 120000
    }

};
