---
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.ham-wemo/README.md
title: ioBroker Wemo-Adapter basierend auf homebridge-wemo
hash: aBMbC/mGRxzEhy65aawAkjiXT0JQOkf6eM9Gef/wB2g=
---
![Logo](../../../en/adapterref/iobroker.ham-wemo/admin/ham-wemo.png)

![Anzahl der Installationen](https://iobroker.live/badges/ham-wemo-stable.svg)
![NPM-Version](https://img.shields.io/npm/v/iobroker.ham-wemo.svg)
![Testen und Veröffentlichen](https://github.com/ioBroker/iobroker.ham-wemo/workflows/Test%20and%20Release/badge.svg)
![Übersetzungsstatus](https://weblate.iobroker.net/widgets/adapters/-/ham-wemo/svg-badge.svg)
![Downloads](https://img.shields.io/npm/dm/iobroker.ham-wemo.svg)

# ioBroker Wemo-Adapter basierend auf homebridge-wemo

\=================

## Beschreibung

Dieser Adapter basiert auf dem Homebridge-Wemo-Plugin.

Weitere Informationen finden Sie hier: <https://www.npmjs.com/package/@homebridge-plugins/homebridge-wemo>

<!--
	Placeholder for the next version (at the beginning of the line):
	### **WORK IN PROGRESS**
-->

## Changelog
### 4.0.0 (2026-12-24)
- (@Apollon77) BREAKING: Node.js 22 (>= 22.20), 24 or 26 is required, also js-controller >= 6.0.11 and Admin >= 7.6.17
- (@Apollon77) BREAKING: Homebridge 2 (adapter ham 6) and homebridge-wemo 7 are used. The plugin has the new npm name @homebridge-plugins/homebridge-wemo.
- (@Apollon77) The settings dialog uses JsonConfig and shows the settings that the plugin supports. Settings for motion timeout, discovery, manual and ignored devices had no effect since version 3.0.0. Please enter such devices again in the new table, the serial number is required.
- (@Apollon77) Fixed: new instances work on systems without the network interface `wlan0`
- (@Apollon77) Added the Ukrainian translation

### 3.0.2 (2022-09-15)
* (Apollon77) update to latest ham version

### 3.0.1 (2022-09-12)
* (Apollon77) homebridge version and dependencies updated

### 3.0.0 (2022-06-28)
* Important: Requires at least a current Node.js 14 or 16
* (Apollon77) wemo plugin changed to "homebridge-wemo" and homebridge updated - check wem plugin changelog!

### 2.0.0 (2021-05-08)
* (Apollon77) wemo plugin and homebridge updated - check wem plugin changelog!
* (Apollon77) optimize for js-controller 3.3

## License
The MIT License (MIT)

Copyright (c) 2018-2026 bluefox <dogafox@gmail.com>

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