![Logo](admin/google-sharedlocations2.png)
# ioBroker.google-sharedlocations2

[![NPM version](https://img.shields.io/npm/v/iobroker.google-sharedlocations2.svg)](https://www.npmjs.com/package/iobroker.google-sharedlocations2)
[![Downloads](https://img.shields.io/npm/dm/iobroker.google-sharedlocations2.svg)](https://www.npmjs.com/package/iobroker.google-sharedlocations2)
![Number of Installations](https://iobroker.live/badges/google-sharedlocations2-installed.svg)
![Current version in stable repository](https://iobroker.live/badges/google-sharedlocations2-stable.svg)

[![NPM](https://nodei.co/npm/iobroker.google-sharedlocations2.png?downloads=true)](https://nodei.co/npm/iobroker.google-sharedlocations2/)

**Tests:** ![Test and Release](https://github.com/Garfonso/ioBroker.google-sharedlocations2/workflows/Test%20and%20Release/badge.svg)

## google-sharedlocations2 adapter for ioBroker

Share your location with ioBroker via Google Maps. You should create a separate Google account for this purpose, i.e. an account for your ioBroker installation. Do NOT use your personal account.

### Configuration

In config, you can enter the credentials of the Google account you created for ioBroker and the adapter will do everything for you. Do **NOT** enter your **personal** account data.

Then share your location from your mobile device (and account) with this iobroker-google-account. The adapter will read the shared location and create states in ioBroker for each person sharing their location with the Google account.

You can configure the polling interval. But it will ignore values below 1 minute to avoid being blocked by Google.

If you do not want to enter username & password, this is possible, read [below](#use-a-cookie).

### Use a cookie
Sometimes there are issues with login. Since the adapter just opens a browser and tries to login (but is more or less "blind", relies on information it already has), this can fail and there is not much I can do. Sometimes you might get a warning about a new login. Sometimes you will have to re-login with a second factor. If you run into such an issue copy a valid Cookie for google.com into the state `google-sharedlocations2.0.info.currentCookies` from a real browser. 

You can even leave username & password empty in the configuration and then the adapter will try to keep that cookie working as good as possible (similar to my fork of the old google-sharedlocations-Adapter) without ever trying to login (but using the browser from time to time to load the whole page, seems to help with staying logged in). 

### Chrome
The adapter downloads its own Chrome. If that one does not run on your system, enter the path of another Chrome or Chromium in the login settings. On 32-bit ARM there is no Chrome to download, so install Chromium with the package manager of your system. The adapter finds it in `/usr/bin` on its own.

### Failed logins
To protect your account, the adapter stops entering the password after 4 failed logins in a row. It still tries to refresh the cookies in the browser, which needs no password. To start a new login set the state `google-sharedlocations2.0.info.currentCookies` to an empty string or restart the adapter.

This is not associated with Google in any way. Usage of this adapter might violate Google's Terms of Service. Use at your own risk.

Copyright and trademark of Google are property of Google.

## Changelog
<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->
### **WORK IN PROGRESS**
* (Garfonso/Claude) updated puppeteer to 26.3 and @iobroker/adapter-core to 3.5.
* (Garfonso/Claude) fences now have the role sensor.presence, so visualizations and voice assistants can recognize them as presence sensors. Existing fences are updated.
* (Garfonso/Claude) added a setting for the path to Chrome or Chromium. On 32-bit ARM an installed Chromium is used automatically.
* (Garfonso/Claude) if Chrome cannot start because a system library is missing (typical for Docker), the log now names the library and what to do.
* (Garfonso/Claude) the login page is recognized by its host name, so other Google pages that only mention the login in their address are not mistaken for it.
* (Garfonso/Claude) fixed: stopping the adapter during a login ends the login. Before, closing the browser looked like a failed login and could start the next one. An error while closing the browser no longer blocks all later logins.
* (Garfonso/Claude) the screenshot of the login browser is deleted as soon as the login works. Before, only the states were cleared and the file, which can show account data, stayed.
* (Garfonso/Claude) the password is only entered once per login attempt and not anymore after 4 failed logins in a row, to protect the account. Clearing info.currentCookies or restarting the adapter starts a new login.
* (Garfonso/Claude) fixed: the login failed if Google already knew the account and offered it for selection, because the adapter then waited for a button that only exists after typing in the username.
* (Garfonso/Claude) fixed: new cookies from the browser are checked before they are stored. Before, a refresh or login that did not really work could overwrite cookies that were still fine.
* (Garfonso/Claude) switched from ESLint and Prettier to Oxlint and Oxfmt with the shared @iobroker/ox-config. This also brings TypeScript 7.1, and tsx replaces ts-node for the unit tests.
* (Garfonso/Claude) removed a leftover oversized copy of the logo, which made the npm package about 40% bigger for nothing.

### 0.5.2 (2026-12-14)
* (Garfonso/Claude) fixed: a single answer from Google without shared locations no longer starts a cookie refresh. Only three of them in a row count as "not logged in" now, single ones happen while the cookies are fine (issue #70).
* (Garfonso/Claude) running without username and password is a supported setup, so it is no longer reported as a warning on every failed cookie refresh.
* (Garfonso/Claude) updated @iobroker/testing to 6.3.5. Older versions make all CI runs fail.
* (Garfonso/Claude) updated puppeteer to 26.x, which brings Chrome 159.
* (Garfonso/Claude) updated the remaining development dependencies (@iobroker/types 8, @iobroker/adapter-dev 2).

### 0.5.1 (2026-10-17)
* (Garfonso/Claude) fixed: after one failed login the adapter never tried to log in again and kept polling without being logged in until it was restarted. Login attempts are now retried with a growing delay.
* (Garfonso/Claude) fixed: a login confirmation that was not answered in time no longer overwrites working cookies.
* (Garfonso/Claude) cookies are only treated as a login if the Google session cookie is really there. Before, a few cookies for anonymous visitors were long enough to pass as valid.
* (Garfonso/Claude) a network outage no longer starts a login: errors like ERR_NAME_NOT_RESOLVED or "fetch failed" are recognized as "Google not reachable" and simply retried later.

### 0.5.0 (2026-09-29)
* (Garfonso/Claude) added settings for how long to wait for a Google login confirmation and for remote debugging of the login browser.
* (Garfonso/Claude) fixed several issues in the login: only google cookies are stored again, the faked user agent now matches the Chrome that is really used and login pages are no longer dumped to the console.
* (Garfonso/Claude) updated puppeteer and test dependencies.
* (Garfonso/Claude) internal cleanup of the cookie handling, no functional change.
* (Garfonso/Claude) fixed starting main.ts directly (for example from an IDE debug configuration), which failed with ERR_MODULE_NOT_FOUND.
* (Garfonso/Claude) fixed the automatic Chrome download, which failed with "require is not defined".
* (Garfonso/Claude) the adapter is now compiled to JavaScript instead of running the TypeScript sources directly, which avoids a whole class of module loading problems.

### 0.4.0 (2026-07-03)
- (ioBroker-Bot) Adapter requires admin >= 7.8.23 now.
* (Garfonso) minor fixes and improvements.
* (Garfonso/Claude) added self heal if wrong chrome version is installed (e.g. after update of puppeteer).

### 0.3.6 (2026-04-25)
* (Garfonso) somehow the old improve cookie call does not work anymore (since switch to fetch). Don't see why. -> So we just run the browser once a day.
* (Garfonso) Login with browser no tries to clear cookies in browser, if normal login does not work.

## License
MIT License

Copyright (c) 2026 Garfonso <garfonso@mobo.info>

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.