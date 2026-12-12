---
chapters: {"pages":{"en/adapterref/iobroker.smartcontrol/README.md":{"title":{"en":"ioBroker.smartcontrol"},"content":"en/adapterref/iobroker.smartcontrol/README.md"},"en/adapterref/iobroker.smartcontrol/admin/doc-md/start_en.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.smartcontrol/admin/doc-md/start_en.md"},"en/adapterref/iobroker.smartcontrol/admin/doc-md/start_de.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.smartcontrol/admin/doc-md/start_de.md"},"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-target-devices_en.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-target-devices_en.md"},"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-target-devices_de.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-target-devices_de.md"},"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-conditions_en.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-conditions_en.md"},"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-conditions_de.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-conditions_de.md"},"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-trigger-motion_en.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-trigger-motion_en.md"},"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-trigger-motion_de.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-trigger-motion_de.md"},"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-trigger-devices_en.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-trigger-devices_en.md"},"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-trigger-devices_de.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-trigger-devices_de.md"},"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-trigger-times_en.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-trigger-times_en.md"},"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-trigger-times_de.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-trigger-times_de.md"},"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-zones_en.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-zones_en.md"},"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-zones_de.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-zones_de.md"},"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-execution_en.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-execution_en.md"},"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-execution_de.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-execution_de.md"}}}
---
![Logo](admin/smartcontrol-banner.png)
# ioBroker.smartcontrol

[![NPM version](http://img.shields.io/npm/v/iobroker.smartcontrol.svg)](https://www.npmjs.com/package/iobroker.smartcontrol)
[![Downloads](https://img.shields.io/npm/dm/iobroker.smartcontrol.svg)](https://www.npmjs.com/package/iobroker.smartcontrol)
![Number of Installations (latest)](http://iobroker.live/badges/smartcontrol-installed.svg)
![Number of Installations (stable)](http://iobroker.live/badges/smartcontrol-stable.svg)
[![Known Vulnerabilities](https://snyk.io/test/github/iobroker-community-adapters/ioBroker.smartcontrol/badge.svg)](https://snyk.io/test/github/iobroker-community-adapters/ioBroker.smartcontrol)

[![NPM](https://nodei.co/npm/iobroker.smartcontrol.png?downloads=true)](https://nodei.co/npm/iobroker.smartcontrol/)

**Tests:** ![Test and Release](https://github.com/iobroker-community-adapters/ioBroker.smartcontrol/workflows/Test%20and%20Release/badge.svg)

## Sentry
**This adapter uses Sentry libraries to automatically report exceptions and code errors to the developers.** For more details and for information how to disable the error reporting see [Sentry-Plugin Documentation](https://github.com/ioBroker/plugin-sentry#plugin-sentry)! Sentry reporting is used starting with js-controller 3.0.

## Smart Control Adapter for ioBroker
The `ioBroker.smartcontrol` adapter is a powerful tool for managing and automating various scenarios in your [ioBroker](https://github.com/ioBroker/ioBroker) home automation system. It allows you to define triggers, conditions, and actions to control your smart devices and create customized automation routines.

With `ioBroker.smartcontrol`, you can easily configure scenarios based on triggers such as motion sensors, switches, or specific times. You can also set conditions to verify additional requirements, like checking if it's a holiday or if a window is open. Having met the specified triggers and conditions, you can then define which target devices to switch or control.

The adapter also provides a timer function which can activate after a motion sensor is triggered. This timer automatically switches off the target devices after a specified number of seconds when no more motion is detected.

By using `ioBroker.smartcontrol`, you can achieve a user-friendly and versatile environment for automating various aspects of your home. It eliminates the need for complex scripts and offers a more consistent and stable automation setup.

## Instructions
All the instructions for configuring and using the `ioBroker.smartcontrol` adapter are available within the admin settings of the adapter itself. To access the instructions, follow these steps:

1. Open the ioBroker admin interface.
2. Go to the "Instances" tab.
3. Find the `ioBroker.smartcontrol` instance and click on the wrench icon to open the settings.
4. Detailed instructions and options for configuring the adapter are available on the settings page.

Read and follow the instructions carefully to set up your desired automation scenarios using `ioBroker.smartcontrol`.

Additionally, you can access most of these instructions below:
* [**Basic Adapter Instructions**](/#/docs/adapterref/iobroker.smartcontrol/admin/doc-md/start_en.md) - for German, [click here (Deutsch)](/#/docs/adapterref/iobroker.smartcontrol/admin/doc-md/start_de.md)
* [**Target Devices**](/#/docs/adapterref/iobroker.smartcontrol/admin/doc-md/table-target-devices_en.md) - for German, [click here (Deutsch)](/#/docs/adapterref/iobroker.smartcontrol/admin/doc-md/table-target-devices_de.md)
* [**Additional Conditions**](/#/docs/adapterref/iobroker.smartcontrol/admin/doc-md/table-conditions_en.md) - for German, [click here (Deutsch)](/#/docs/adapterref/iobroker.smartcontrol/admin/doc-md/table-conditions_de.md)
* [**Triggers: Motion Sensors**](/#/docs/adapterref/iobroker.smartcontrol/admin/doc-md/table-trigger-motion_en.md) - for German, [click here (Deutsch)](/#/docs/adapterref/iobroker.smartcontrol/admin/doc-md/table-trigger-motion_de.md)
* [**Triggers: Other Devices (wall switch, etc.)**](/#/docs/adapterref/iobroker.smartcontrol/admin/doc-md/table-trigger-devices_en.md) - for German, [click here (Deutsch)](/#/docs/adapterref/iobroker.smartcontrol/admin/doc-md/table-trigger-devices_de.md)
* [**Triggers: Time-dependent**](/#/docs/adapterref/iobroker.smartcontrol/admin/doc-md/table-trigger-times_en.md) - for German, [click here (Deutsch)](/#/docs/adapterref/iobroker.smartcontrol/admin/doc-md/table-trigger-times_de.md)
* [**Zones**](/#/docs/adapterref/iobroker.smartcontrol/admin/doc-md/table-zones_en.md) - for German, [click here (Deutsch)](/#/docs/adapterref/iobroker.smartcontrol/admin/doc-md/table-zones_de.md)
* [**Execution Settings**](/#/docs/adapterref/iobroker.smartcontrol/admin/doc-md/table-execution_en.md) - for German, [click here (Deutsch)](/#/docs/adapterref/iobroker.smartcontrol/admin/doc-md/table-execution_de.md)

### Screenshots of adapter options (jsonConfig, Dec 2026)

![SmartControl Options](admin/img/option-screenshots/tab-start.png)

![SmartControl Options](admin/img/option-screenshots/tab-triggers-motion.png)

![SmartControl Options](admin/img/option-screenshots/tab-triggers-other.png)

![SmartControl Options](admin/img/option-screenshots/tab-triggers-time.png)

![SmartControl Options](admin/img/option-screenshots/tab-target-devices.png)

![SmartControl Options](admin/img/option-screenshots/tab-conditions.png)

![SmartControl Options](admin/img/option-screenshots/tab-zones.png)

![SmartControl Options](admin/img/option-screenshots/tab-zones-execution.png)

![SmartControl Options](admin/img/option-screenshots/tab-further-options.png)

## Links and resources
* [**Permanent Smart Control ioBroker Forum Link (Splash Page)**](https://forum.iobroker.net/topic/36728/smart-control-adapter-splash-page)

## Notes
* Adapter icon made by [freepik](https://www.flaticon.com/authors/freepik) from [flaticon.com](https://www.flaticon.com/).</sup></sub>

## Contributing
This adapter is a collaborative effort within the iobroker-community-adapters organization. Mic-M initially started it, and thanks to his hard work, it has become a well-functioning adapter. However, due to personal reasons, he has discontinued further development.

We welcome contributions and collaboration from the community to continue enhancing and maintaining this adapter. If you are interested in taking over or working together on this project, please contact us. Your contributions are highly appreciated.

## Changelog
<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->
### **WORK IN PROGRESS**
- (crunchip77) Admin object browser: report where configured states are used (`getStateUsages`)

### 2.2.3 (2026-12-10)
- (crunchip77) Linked wall switch on the same POWER datapoint as the target no longer cancels the motion off-timer (Tasmota telemetry / linked seconds 0) (#392)
- (crunchip77) Admin: empty optional number columns (duration, threshold, delay) can be saved (#393)

### 2.2.2 (2026-12-09)
- (crunchip77) Admin: zone sections stay open after editing a zone name; text fields are saved when leaving the field (#391)

### 2.2.1 (2026-12-06)
- (crunchip77) Admin: zone sections stay open and the cursor stays in place while typing (#388)
- (GermanBluefox) Admin: custom components and the trigger ACK options are translated into all languages
- (GermanBluefox) Removed the unused lib/tools.js

### 2.2.0 (2026-12-05)
- (GermanBluefox) Updated packages (axios, cron-parser 5 and others)
- (crunchip77) Admin: jsonConfig UI (replaces Materialize `index_m`) with verifyConfig gate (addresses #309)
- (crunchip77) Zone target overwrite: accept legacy string values at runtime (`"95"` or `{ val, delay }`)
- (crunchip77) Document that trigger names can use dots as group folders in zones (addresses #22)
- (crunchip77) Optional recheck of trigger and zone conditions after zone on-delay (addresses #4)
- (GermanBluefox) Help: tip how to send notifications via messenger states (fixes #6)
- (GermanBluefox) Added Ukrainian (uk) translations for io-package.json and admin (#368)
- (crunchip77) Admin: recheck-after-delay column as icon with tooltip; i18n and German label from #370 review
- (GermanBluefox) Admin UI (src-admin): updated packages (React 19.3, MUI 9.6, json-config 10, marked 18) and rebuilt the bundle
- (GermanBluefox) Repository checker: test packages now come from @iobroker/testing, added @iobroker/adapter-dev and .vscode/settings.json
- (GermanBluefox) Timers use adapter.setTimeout()/clearTimeout(), so they are cleared when the instance stops
- (GermanBluefox) Admin translations moved to the short i18n format (admin/i18n/{lang}.json)
- (GermanBluefox) Admin: the settings use the full height of the page (measured instead of a fixed offset)

### 2.1.0 (2026-11-29)
- (crunchip77) Accept valid 5-field cron triggers like `0 15 * * 1-5` again (fixes #281)
- (crunchip77) Number comparators accept negatives and decimals (`<-200`, `>26,5`) (fixes #164)
- (crunchip77) Boolean comparison values: accept 1/0/on/off; clearer error if the value column is empty (fixes #170)
- (crunchip77) Honour "Do not verify" for target off on timer timeout; URL targets (always do-not-verify) now call the off URL on every motion timeout (fixes #7)
- (crunchip77) Motion off-timer once per zone, restart on last PIR (fixes #147)
- (crunchip77) Time triggers at 00:00 fire before midnight re-schedule (fixes #8)
- (crunchip77) Admin: help markdown readable in light and dark ioBroker themes (fixes #5)
- (crunchip77) Migrate to ESLint 9 and @iobroker/eslint-config (fixes #212)
- (copilot) Adapter requires node.js >= 22.19.0 now
- (copilot) Adapter requires node.js >= 22 now
- (iobroker-bot) Adapter requires node.js >= 20 now.
- (copilot) Adapter requires admin >= 7.7.22 now
- (copilot) Adapter requires js-controller >= 6.0.11 now
- (copilot) Adapter requires admin >= 7.6.17 now
- (bluefox) Updated dependencies (adapter-core, release-script, testing, mocha) and repository checker fixes
- (bluefox) `npm run test:js` works again and unit tests run in CI via `test:unit`

## License
MIT License

Copyright (c) 2026 iobroker-community-adapters <iobroker-community-adapters@gmx.de>  
Copyright (c) 2023 Christian Oelschlegel <iobrokermatrix@sciphy.de>  
Copyright (c) 2022 Oelison <iobrokersmartcontrol@sciphy.de>  
Copyright (c) 2020 Mic-M <iob.micm@gmail.com>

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