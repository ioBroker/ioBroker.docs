![Logo](admin/sensebox.svg)

# ioBroker.sensebox

[![NPM version](https://img.shields.io/npm/v/iobroker.sensebox.svg)](https://www.npmjs.com/package/iobroker.sensebox)
[![Downloads](https://img.shields.io/npm/dm/iobroker.sensebox.svg)](https://www.npmjs.com/package/iobroker.sensebox)
![Number of Installations](https://iobroker.live/badges/sensebox-installed.svg)
![Current version in stable repository](https://iobroker.live/badges/sensebox-stable.svg)

[![NPM](https://nodei.co/npm/iobroker.sensebox.png?downloads=true)](https://nodei.co/npm/iobroker.sensebox/)

**Tests:** ![Test and Release](https://github.com/iobroker-community-adapters/ioBroker.sensebox/workflows/Test%20and%20Release/badge.svg)

## sensebox adapter for ioBroker

Import sensor data from openSenseMap.org

## Configuration

- **Query interval**: how often the boxes are queried, in milliseconds (at least 60000 = 1 minute). Each interval is varied randomly between 85 % and 115 %, so the adapter does not query the API at fixed times.
- **senseBox IDs**: the IDs of the senseBoxes to import. Type an ID and press Enter to add it. The ID is the last part of the box URL on [openSenseMap](https://opensensemap.org), e.g. `629dd1ed87a60b001c00f2d8`.

Every box becomes a device `sensebox.<instance>.<boxId>` with one read-only number state per sensor.

## Credits
This adapter would not have been possible without the great work of @AlCalzone (https://github.com/alcalzone), who created the previous releases of this adapter.

## Changelog

<!--
	Placeholder for the next version (at the beginning of the line):
	### **WORK IN PROGRESS**
-->
### **WORK IN PROGRESS**
* (GermanBluefox) Removed macOS from the test matrix of the GitHub workflow (#195)

### 1.0.1 (2026-12-21)
- (bluefox) Fixed the crash of the adapter if a sensor has no measurement (`Cannot read properties of null (reading 'value')`)

### 1.0.0 (2026-12-16)
- (bluefox) The configuration dialog was migrated to JsonConfig; the query interval is now entered in milliseconds (the stored value does not change)
- (bluefox) The adapter can only be installed from npm now, not from GitHub (the compiled code is no longer committed)
- (bluefox) Migrated to ESLint 9 with @iobroker/eslint-config and to TypeScript 6
- (bluefox) Updated axios to 1.x and removed the dependency alcalzone-shared
- (copilot) Adapter requires js-controller >= 7.2.5 now
- (copilot) Adapter requires admin >= 8.3.5 now
- (copilot) Adapter requires Node.js >= 22.19.0 now
- (mcm1957) Adapter has been migrated to iobroker-community-adapters organisation

### 0.0.2 (2022-08-22)

-   fixed warning about elapsed timers on older js-controller versions
-   reduced loglevel to `warn` for server errors (HTTP code 5xx)

### 0.0.1 (2022-08-15)

-   initial release

Older changes can be found in CHANGELOG_OLD.md.

## License

MIT License

Copyright (c) 2026 iobroker-community-adapters <iobroker-community-adapters@gmx.de>  
Copyright (c) 2022 AlCalzone <d.griesel@gmx.net>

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