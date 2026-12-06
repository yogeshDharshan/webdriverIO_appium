# WebdriverIO + Appium — Android Mobile Automation

A Page Object Model test framework for Android native app automation, built with
[WebdriverIO](https://webdriver.io/) and [Appium](https://appium.io/), with
[Allure](https://allurereport.org/) reporting.

Tests run against the official
[WebdriverIO demo app](https://github.com/webdriverio/native-demo-app) on a real
Android device.

## Requirements

| Tool | Version used here |
| --- | --- |
| Node.js | 26.x |
| Appium | 4.0.2 (local dependency) |
| appium-uiautomator2-driver | 10.4.3 (local dependency) |
| Android platform-tools (`adb`) | on `PATH` |
| Demo app | `com.wdiodemoapp` v2.2.0 |

Appium and the driver are installed as project dependencies, so there is no need
for a global Appium install.

## Setup

```bash
git clone https://github.com/yogeshDharshan/webdriverIO_appium.git
cd webdriverIO_appium
npm install
```

Install the demo app on the device:

```bash
# download android.wdio.native.app.vX.X.X.apk from the demo app releases page
adb install -r -g android.wdio.native.app.v2.2.0.apk
```

Then point the capabilities in `wdio.conf.js` at your own device:

```js
'appium:deviceName': 'CPH2707',     // your device model
'appium:udid': 'dea637c1',          // from `adb devices`
```

## Running the tests

```bash
npm test                                                  # all specs
npx wdio run ./wdio.conf.js --spec test/specs/login.e2e.js  # one spec
npx wdio run ./wdio.conf.js --mochaOpts.grep "sign up"      # one test
```

Before running, check that:

1. `adb devices` lists the device as `device`, not `unauthorized` or `offline`
2. **the screen is on and unlocked** — a locked device makes UiAutomator2
   sessions fail in ways the error message does not explain

## Reporting

Allure runs alongside the spec reporter and writes raw results to
`allure-results/`.

```bash
npm run report      # generate allure-report/ and open it
```

## Project structure

```
test/
├── base/
│   └── base.page.js      shared actions every screen uses
├── pageobjects/
│   ├── home.page.js      bottom tab bar navigation
│   ├── login.page.js     Login and Sign Up forms, result dialog
│   └── forms.page.js     text input, switch, dropdown, buttons
└── specs/
    ├── login.e2e.js      log in, sign up
    ├── forms.e2e.js      every form component
    └── firstTest.e2e.js  minimal smoke test
```

### How the layers divide

`base.page.js` holds what every screen needs: `waitForDisplayed`, `tap`,
`setValue` and `restartApp`. Two of those exist because of real device
behaviour — `setValue` clears the field before typing, and closes the keyboard
afterwards so it cannot cover the next button.

Page objects expose **actions**, not selectors. Locators are passed inline to the
base-page helpers:

```js
async login (email, password) {
    await this.tap($('~button-login-container'));
    await this.setValue($('~input-email'), email);
    await this.setValue($('~input-password'), password);
    await this.tap($('~button-LOGIN'));
}
```

Specs hold the **assertions**. A page object never asserts, so the same action
can serve a positive test, a negative test and a validation test:

```js
await LoginPage.login('test@webdriver.io', 'Password1!');
await expect(await LoginPage.getAlertTitle()).toBe('Success');
```

## Selectors

Most elements are found by accessibility id, which is the fastest strategy and
works on both platforms:

```js
$('~input-email')
```

Android's own dialog has no accessibility ids, so those three elements use
XPath on `resource-id`:

```js
$('//*[@resource-id="android:id/message"]')
```

Note that the demo app's dialog title uses the app's own id,
`com.wdiodemoapp:id/alert_title`, not the standard `android:id/alertTitle`.
`driver.getAlertText()` does **not** work on it — it is a React Native dialog,
not a system alert.

## Device-specific configuration

Three settings in `wdio.conf.js` exist for a reason and should not be removed
without understanding them.

**`APPIUM_HOME` is pointed at the project.**

```js
process.env.APPIUM_HOME = import.meta.dirname;
```

Appium reads drivers from `~/.appium` by default. If that directory holds a
uiautomator2 driver built for Appium 2 or 3, session creation fails with
`Could not find a driver for automationName 'UiAutomator2'`. Pointing
`APPIUM_HOME` at the project makes Appium use the matching driver in
`node_modules`.

**`appium:noReset: true`**

Appium clears app data at session start with `adb shell pm clear`. Some
manufacturer Android builds refuse this with
`SecurityException: ... CLEAR_APP_USER_DATA`. `noReset` skips it.

Because app state then persists between tests, each test calls `restartApp()`
first, and `setValue` clears fields before typing. Without those, form values
accumulate across tests until validation fails.

**`appium:skipDeviceInitialization` and `appium:skipServerInstallation`**

The driver reinstalls its helper APKs (`io.appium.settings` and the uiautomator2
server) at every session start. On devices that require a manual tap to approve
each install, that means tapping on every run.

These flags skip it, which is safe **only once the helpers are already
installed**. After a factory reset or a driver upgrade, remove both for one run
so they get installed again, then restore them.

## Troubleshooting

| Error | Cause |
| --- | --- |
| `Could not find a connected Android device` | Device not connected; check `adb devices` |
| `unauthorized` in `adb devices` | Accept the USB debugging prompt on the device |
| Elements never found, everything times out | Screen is locked |
| `Could not find a driver for automationName` | Driver/Appium version mismatch; see `APPIUM_HOME` above |
| `SecurityException: CLEAR_APP_USER_DATA` | Set `appium:noReset: true` |
| `ECONNREFUSED 127.0.0.1:4723` | Appium server not running; check the `appium` service config |
| Field contains text from a previous test | Clear the field before typing; see `setValue` |
