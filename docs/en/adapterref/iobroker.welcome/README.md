![Logo](admin/welcome.png)

# ioBroker.welcome

![Number of Installations](http://iobroker.live/badges/web-installed.svg)
![Number of Installations](http://iobroker.live/badges/web-stable.svg)
[![NPM version](http://img.shields.io/npm/v/iobroker.welcome.svg)](https://www.npmjs.com/package/iobroker.welcome)

![Test and Release](https://github.com/ioBroker/ioBroker.welcome/workflows/Test%20and%20Release/badge.svg)
[![Translation status](https://weblate.iobroker.net/widgets/adapters/-/web/svg-badge.svg)](https://weblate.iobroker.net/engage/adapters/?utm_source=widget)
[![Downloads](https://img.shields.io/npm/dm/iobroker.welcome.svg)](https://www.npmjs.com/package/iobroker.welcome)

This adapter shows all web and admin instances of ioBroker on one page on port 80 (configurable)

**This adapter uses Sentry libraries to automatically report exceptions and code errors to the developers.**
For more details and for information how to disable the error reporting see [Sentry-Plugin Documentation](https://github.com/ioBroker/plugin-sentry#plugin-sentry)! Sentry reporting is used starting with js-controller 3.0.

![Welcome](img/screen.png)

Normally, this adapter should be running on port 80 or 443, and it shows available adapters with web servers.

Optionally, you can provide the instance, to which it will be redirected automatically by opening of the welcome page.
In this case, by opening of http://IP it will be immediately redirected to a specified web instance.

<!--
	Placeholder for the next version (at the beginning of the line):
	### **WORK IN PROGRESS**
-->

## Changelog
### 2.0.3 (2026-12-11)
-   (@GermanBluefox) Reports the port it really listens on to the used resources of js-controller 8 (instead of the guessed one)

### 2.0.2 (2026-12-11)
-   (@GermanBluefox) Copy mf-manifest.json for admin 8 custom component check (#153)
-   (@GermanBluefox) Sentry no longer sends a session on every page load (only errors are reported)

### 2.0.1 (2026-08-27)
-   (@GermanBluefox) Added the option to answer ACME HTTP-01 challenges of the acme adapter

### 2.0.0 (2026-08-04)
-   (@GermanBluefox) Migrated an admin component to React 19

### 1.1.1 (2025-11-15)
-   (@GermanBluefox) Migrated an admin component to TypeScript and vite

## License

The MIT License (MIT)

Copyright (c) 2023-2026 Denis Haev <dogafox@gmail.com>

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.