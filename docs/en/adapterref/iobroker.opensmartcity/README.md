![Logo](admin/opensmartcity.png)
# ioBroker.OpenSmartCity

![Number of Installations](http://iobroker.live/badges/opensmartcity-installed.svg)
![Number of Installations](http://iobroker.live/badges/opensmartcity-stable.svg)
[![NPM version](http://img.shields.io/npm/v/iobroker.opensmartcity.svg)](https://www.npmjs.com/package/iobroker.opensmartcity)

![Test and Release](https://github.com/iobroker/iobroker.opensmartcity/workflows/Test%20and%20Release/badge.svg)
[![Translation status](https://weblate.iobroker.net/widgets/adapters/-/opensmartcity/svg-badge.svg)](https://weblate.iobroker.net/engage/adapters/?utm_source=widget)
[![Downloads](https://img.shields.io/npm/dm/iobroker.opensmartcity.svg)](https://www.npmjs.com/package/iobroker.opensmartcity)

## Changelog
<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->
### **WORK IN PROGRESS**
- (@GermanBluefox) The selected tab in the settings is visible again with the modern light theme of admin
- (@GermanBluefox) Added state `<thingId>.unreachable` with role `indicator.maintenance.unreach` (#176)

### 0.4.4 (2026-12-03)
- (@GermanBluefox) Updated packages (axios, MUI, Vite, `@iobroker/gui-components`, `@iobroker/web-components` 0.8 and others)

### 0.4.3 (2026-12-03)
- (@GermanBluefox) Added the short form of the web component manifests (tag, name, icon, size) to `common.webComponents`, so that hosts like Aura can list the components before the adapter is installed; the build writes it with `iob-web-components sync-io-package`
- (@GermanBluefox) vis-2 widget: the reachability `status` of a station is no longer shown as the value "1" or "0"; a station that is not online gets a grey pin
- (@GermanBluefox) vis-2 widget: corrected the translations of the settings ("Instance", "Without border", "Hide home") in several languages

### 0.4.2 (2026-11-11)
- (@GermanBluefox) Removed the adapter from its own dependencies. It slipped into 0.4.1, which was therefore not published - this release brings its vis-2 widget fix

### 0.4.1 (2026-11-11)
- (@GermanBluefox) vis-2 widget: the widget set loads again. vis-2 2.20 loaded it as a classic script, which cannot run the ES module that Vite builds

### 0.4.0 (2026-11-08)
- (@GermanBluefox) Added the web component `<iob-opensmartcity-map>` - the map of the stations with their latest values - for Aura, admin and other hosts of `@iobroker/web-components` (`common.webComponents`)
- (@GermanBluefox) vis-2 widget: the setting "Zoom level" works now (0 = all stations fit into the map)

## License
The MIT License (MIT)

Copyright (c) 2023-2026 ioBroker Community Developers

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