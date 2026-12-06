# WebdriverIO + Appium — Android Automation

Mobile test automation for the
[WebdriverIO demo app](https://github.com/webdriverio/native-demo-app),
built with WebdriverIO, Appium and the Page Object Model, with Allure reports.

## Setup

```bash
npm install
adb install -r -g android.wdio.native.app.v2.2.0.apk
```

Set your device in `wdio.conf.js`:

```js
'appium:deviceName': '<device Model>',   // your device model
'appium:udid': '<adb of your device>',        // from `adb devices`
```

## Run

```bash
npm test                                                      # all tests
npx wdio run ./wdio.conf.js --spec test/specs/login.e2e.js    # one file
npm run report                                                # Allure report
```

Keep the device connected and the **screen unlocked**, or the tests will fail.

## Structure

```
test/
├── base/base.page.js    shared actions (wait, tap, setValue, restartApp)
├── pageobjects/         one file per screen, actions only
└── specs/               the tests and all assertions
```

Page objects hold the actions, specs hold the assertions.

## Notes

`wdio.conf.js` has three settings that are needed on a real device:

- `APPIUM_HOME` points at the project, so Appium uses the driver in `node_modules`
- `noReset`, because this device blocks `adb shell pm clear`
- `skipDeviceInitialization` and `skipServerInstallation`, so the helper apps
  are not reinstalled on every run

Remove the last two for one run after a factory reset or a driver upgrade.
