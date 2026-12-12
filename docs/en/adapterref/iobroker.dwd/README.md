---
chapters: {"pages":{"en/adapterref/iobroker.dwd/README.md":{"title":{"en":"ioBroker.dwd"},"content":"en/adapterref/iobroker.dwd/README.md"},"en/adapterref/iobroker.dwd/docs/en/README.md":{"title":{"en":"DWD widgets"},"content":"en/adapterref/iobroker.dwd/docs/en/README.md"}}}
---
![Logo](admin/dwd.png)
# ioBroker.dwd

![Number of Installations](http://iobroker.live/badges/dwd-installed.svg)
![Number of Installations](http://iobroker.live/badges/dwd-stable.svg)
[![NPM version](http://img.shields.io/npm/v/iobroker.dwd.svg)](https://www.npmjs.com/package/iobroker.dwd)

![Test and Release](https://github.com/ioBroker/iobroker.dwd/workflows/Test%20and%20Release/badge.svg)
[![Translation status](https://weblate.iobroker.net/widgets/adapters/-/dwd/svg-badge.svg)](https://weblate.iobroker.net/engage/adapters/?utm_source=widget)
[![Downloads](https://img.shields.io/npm/dm/iobroker.dwd.svg)](https://www.npmjs.com/package/iobroker.dwd)

Copyright Deutscher Wetterdienst

This adapter loads the weather warnings from the German weather service via JSON link.

**This adapter uses Sentry libraries to automatically report exceptions and code errors to the developers.** For more details and for information how to disable the error reporting see [Sentry-Plugin Documentation](https://github.com/ioBroker/plugin-sentry#plugin-sentry)! Sentry reporting is used starting with js-controller 3.0.

<!--
	Placeholder for the next version (at the beginning of the line):
	### **WORK IN PROGRESS**
-->

## Changelog
### 3.2.0 (2026-12-11)
- (@GermanBluefox) Increased the timeout for reading the warncell from the DWD geoserver to 30 seconds (#346)
- (@GermanBluefox) Widget can show the warnings of the warncell (#346)
- (@GermanBluefox) Retries of the downloads use the adapter's timers, so a pending retry is cleared on unload
- (@GermanBluefox) admin >= 7.6.20 is required

### 3.1.1 (2026-12-01)
- (@GermanBluefox) Added the short form of the web component manifests (tag, name, icon, size) to `common.webComponents`, so that hosts like Aura can list the components before the adapter is installed; the build writes it with `iob-web-components sync-io-package`
- (@GermanBluefox) Added a warning message for users updating from 2.x to 3.x (#334)
- (@GermanBluefox) Dependencies have been updated

### 3.1.0 (2026-11-09)
- (@GermanBluefox) Added the web component `<iob-dwd-warnings>` for Aura, admin and other hosts of `@iobroker/web-components` (`common.webComponents`), see the [documentation](/#/docs/adapterref/iobroker.dwd/docs/en/README.md#web-component-iob-dwd-warnings); the devices tile got a translated name

### 3.0.3 (2026-11-01)
- (@GermanBluefox) Removed `process.exit` from the code

### 3.0.2 (2026-11-01)
- (@GermanBluefox) Network errors while reading warnings.json are logged as warning instead of error (#319)

## License

The MIT License (MIT)

Copyright (c) 2016-2026 bluefox <dogafox@gmail.com>, hobbyquaker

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