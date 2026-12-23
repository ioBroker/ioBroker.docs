![Logo](admin/smartm.svg)

# ioBroker.smartm

[![NPM version](https://img.shields.io/npm/v/iobroker.smartm.svg)](https://www.npmjs.com/package/iobroker.smartm)
[![Downloads](https://img.shields.io/npm/dm/iobroker.smartm.svg)](https://www.npmjs.com/package/iobroker.smartm)
![Number of Installations](https://iobroker.live/badges/smartm-installed.svg)
![Current version in stable repository](https://iobroker.live/badges/smartm-stable.svg)

[![NPM](https://nodei.co/npm/iobroker.smartm.svg?downloads=true)](https://nodei.co/npm/iobroker.smartm/)

**Tests:** ![Test and Release](https://github.com/strulli85/ioBroker.smartm/workflows/Test%20and%20Release/badge.svg)

## smartm adapter for ioBroker

This Adapter reads Data of [Photovoltaik SLEnergy Plats](https://www.slenergy.com) out of their Cloud named [SmartM](https://global.slenergytech.com/#/user/login).

## Changelog

<!--
	Placeholder for the next version (at the beginning of the line):
	### **WORK IN PROGRESS**
-->
### 0.0.6 (2026-12-22)

- fixed: the number of requests to the cloud multiplied after connection errors
- after repeated errors the adapter waits longer before the next login (1, 2, 5, then 15 minutes)
- the statistics are now read every 10 minutes instead of every minute
- updated dependencies
- tested with Node.js 26 and js-controller 8
- timers are now managed by the adapter, so that they are always stopped together with it

### 0.0.5 (2026-03-11)

- fixed some wrong versionnumbers detected by githab bot

### 0.0.4 (2025-12-22)

- incorporated reviews

### 0.0.3 (2025-11-19)

- claried readme
- added some sizes to controls in admin page

### 0.0.2 (2025-11-14)

- (Christian Müller) initial release

## License

MIT License

Copyright (c) 2026 Christian Müller <strulli85@users.noreply.github.com>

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