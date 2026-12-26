![Logo](admin/hs100.png)
# ioBroker.hs100
=================

![Number of Installations](http://iobroker.live/badges/hs100-installed.svg) ![Number of Installations](http://iobroker.live/badges/hs100-stable.svg) [![NPM version](http://img.shields.io/npm/v/iobroker.hs100.svg)](https://www.npmjs.com/package/iobroker.hs100)
[![Downloads](https://img.shields.io/npm/dm/iobroker.hs100.svg)](https://www.npmjs.com/package/iobroker.hs100)


[![NPM](https://nodei.co/npm/iobroker.hs100.png?downloads=true)](https://nodei.co/npm/iobroker.hs100/)



TP-Link adapter for ioBroker
------------------------------------------------------------------------------

with support for TP-Link Plug and Bulb

Devices :
plug hs100
plug hs110
bulb LBxxx

Newer Kasa firmware (for example HS100 hardware 4.x) no longer answers on port 9999 and is controlled
over KLAP (HTTP, port 80) instead. Each device has a Protocol setting: Auto tries port 9999 first and moves
to KLAP when the device refuses it, or choose Legacy or KLAP. KLAP needs the TP-Link account the device was
set up with (Main Settings); devices never added to an account accept the Kasa setup login without it.

------------------------------------------------------------------------------
## Changelog
### 3.2.0 (2026-12-25)
* (AlanSRU) Support Kasa devices that use KLAP (HTTP, port 80) instead of port 9999: per-device protocol (auto, legacy, KLAP) and an optional TP-Link account
* (Erniesoft) fix [undefined is not a valid state value](https://github.com/arteck/ioBroker.hs100/issues/459)
* (arteck) fix [sentry](https://github.com/arteck/ioBroker.hs100/issues/453)

### 3.1.0 (2026-11-27)
* (arteck) Dependencies have been updated
* (copilot) Adapter requires node.js >= 22 now
* (arteck) redesign

### 3.0.6 (2026-04-14)
* (arteck) Dependencies have been updated

### 3.0.5 (2025-05-16)
* (arteck) dependency update

### 3.0.4 (2025-04-04)
(arteck) add i18n language folder

## License
The MIT License (MIT)

Copyright (c) 2014-2026 Arthur Rupp arteck@outlook.com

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