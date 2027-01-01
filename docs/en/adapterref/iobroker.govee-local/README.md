![Logo](admin/govee-local.png)

# govee-local adapter for ioBroker

[![NPM version](https://img.shields.io/npm/v/iobroker.govee-local.svg)](https://www.npmjs.com/package/iobroker.govee-local)
[![Downloads](https://img.shields.io/npm/dm/iobroker.govee-local.svg)](https://www.npmjs.com/package/iobroker.govee-local)
![Number of Installations](https://iobroker.live/badges/govee-local-installed.svg)
![Current version in stable repository](https://iobroker.live/badges/govee-local-stable.svg)

[![NPM](https://nodei.co/npm/iobroker.govee-local.png?downloads=true)](https://nodei.co/npm/iobroker.govee-local/)

**Tests:** ![Test and Release](https://github.com/boergegrunicke/ioBroker.govee-local/workflows/Test%20and%20Release/badge.svg)

Control Govee devices via local access (no cloud)

To be able to control govee deivce locally, the feature needs to be explicitely turned on in the settings of the govve application settings as described in their [documentation](https://github.com/boergegrunicke/ioBroker.govee-local/blob/main/<https:/app-h5.govee.com/user-manual/wlan-guide#:~:text=Supported%20Product%20Models%20(continually%20updated)>)
As I currently only have the H6051 lamp, this is the only device I can test with.

For **Windows** Users: Please go to the settings and make sure you choose the correct network interface, otherwise the adapter will not receive any response from Govee Devices.

## Changelog

<!--
	Placeholder for the next version (at the beginning of the line):
	### **WORK IN PROGRESS**
-->
### **WORK IN PROGRESS**
- migrate the admin settings page from jsonConfig to React, keeping all existing settings
- fix the "Discovered Devices" list in the settings, which did not show any devices
- hide the search interval when the discovery mode is not "Scan in interval"
- add `deviceInfo.online` state per device, which turns `false` once a device did not answer 3 status requests in a row (#236)
- add `deviceInfo.unreachable` state per device (role `indicator.maintenance.unreach`, inverse of `deviceInfo.online`) so typedetector, vis and iot detect offline devices (#349)
- update dependencies: `axios`, `node-forge`, `semver` and `@iobroker/adapter-dev` (2.0.0) to fix security vulnerabilities

### 0.5.2 (2026-11-05)
- update dependencies: `node-forge` (1.4.3) and `follow-redirects` (1.16.2) to fix security vulnerabilities
- update dependencies: `@iobroker/testing` (6.3.0)
- fix states briefly jumping back to the old value after a command, until the device confirms it (#327)
- acknowledge commanded states once the device confirms them, even if the value did not change

### 0.5.0 (2026-09-11)

- add HomeKit-compatible hue and saturation states, and a mired color temperature state
- Adapter requires node.js >= 22.19.0 now
- update dependencies: `@iobroker/testing` (6.2.1)
    - removed the now obsolete npm overrides for `mocha` subdependencies `diff` and `serialize-javascript`
- update dependencies

### 0.4.7 (2026-06-02)

- update dependencies
- maintenance refactoring

### 0.4.6 (2026-05-18)

- Adapter requires node.js >= 22 now
- Fixed multiple security vulnerabilities in dev dependencies:
    - Updated `@iobroker/testing` to resolve axios, esbuild, and mocha-related CVEs
    - Added npm overrides for `mocha` subdependencies: `diff` (^8.0.3) and `serialize-javascript` (^7.0.5)
    - All npm audit checks now pass with zero vulnerabilities

- update dependencies: @types/node (25.5.0), eslint (10.1.0), @alcalzone/release-script (5.1.1), admin (7.6.20)
- update dependencies: @alcalzone/release-script (5.2.0), @alcalzone/release-script-plugin-iobroker (5.2.0), @alcalzone/release-script-plugin-license (5.2.0), @alcalzone/release-script-plugin-manual-review (5.2.0), @iobroker/eslint-config (2.3.4), @types/node (25.6.2), eslint (10.3.0), prettier (3.8.3), typescript (6.0.3)

Older entries are available in CHANGELOG_OLD.md.

## License

MIT License

Copyright (c) 2025-2026 Børge Grunicke <apps@grunicke.com>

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