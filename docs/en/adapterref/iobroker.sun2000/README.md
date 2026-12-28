---
BADGE-NPM version: https://img.shields.io/npm/v/iobroker.sun2000.svg
BADGE-Downloads: https://img.shields.io/npm/dm/iobroker.sun2000.svg
BADGE-Number of Installations: https://iobroker.live/badges/sun2000-installed.svg
BADGE-Current version in stable repository: https://iobroker.live/badges/sun2000-stable.svg
BADGE-Documentation: https://img.shields.io/badge/Documentation-2D963D?logo=read-the-docs&logoColor=white
BADGE-Wiki: https://img.shields.io/badge/wiki-documentation-forestgreen
BADGE-Donate: https://img.shields.io/badge/paypal-donate%20|%20spenden-blue.svg
BADGE-: https://img.shields.io/static/v1?label=Sponsor&message=%E2%9D%A4&logo=GitHub&color=%23fe8e86
BADGE-NPM: https://nodei.co/npm/iobroker.sun2000.png?downloads=true
BADGE-Test and Release: https://github.com/bolliy/ioBroker.sun2000/workflows/Test%20and%20Release/badge.svg
---
# ioBroker adapter SUN2000 Documentation

* [Setup Inverters](https://github.com/bolliy/ioBroker.sun2000/tree/main/docs/inverter.md)
* [Adapter configuration](https://github.com/bolliy/ioBroker.sun2000/tree/main/docs/configuration.md)
* [Calculation](https://github.com/bolliy/ioBroker.sun2000/tree/main/docs/calculation.md)
* [VIS Exsample](https://github.com/bolliy/ioBroker.sun2000/tree/main/docs/vis.md)
* [Interface definitions](https://github.com/bolliy/ioBroker.sun2000/tree/main/docs/definitions.md)

## Wiki
Some interesting things are explained in the [wiki](https://github.com/bolliy/ioBroker.sun2000/wiki)

## Forum
Feel free to follow the discussions in the [german iobroker forum](https://forum.iobroker.net/topic/71768/test-adapter-sun2000-v0-1-x-huawei-wechselrichter)

## Inspiration
The development of this adapter was inspired by discussions from the forum thread https://forum.iobroker.net/topic/53005/huawei-sun2000-iobroker-via-js-script-funktioniert and the iobroker javascript https://github.com/ChrisBCH/SunLuna2000_iobroker.

Work in progress

## Changelog
<!--
	Placeholder for the next version (at the beginning of the line):
	### **WORK IN PROGRESS**
	Add draft entries here while the next release is still being finalized.
-->
### **WORK IN PROGRESS**
- (bolliy/claude) feat: add peak shaving functionality ([#314](https://github.com/bolliy/ioBroker.sun2000/issues/314))

### 2.8.2 (2026-12-20)
- (bolliy) fix: disable test mode in Sun2000 adapter configuration ([#313](https://github.com/bolliy/ioBroker.sun2000/issues/313))

### 2.8.1 (2026-12-15)
- (bolliy/claude) Added the `help` message: `sendTo('sun2000.0', 'help')` returns a description for AI agents and script authors (`collected` and `collected.sumDaily` states, surplus control, battery control, TOU windows, feed-in limit, how to act) with links to the wiki.
- (bolliy) added inverter firmware/software version states in `.inverter.x.info`
- (bolliy/claude) control: new state `.inverter.x.control.wakeUp`- a wake-up function attempts to wake up the inverter and the battery by performing an inverter reset. 
- (bolliy) improve Modbus ID handling (Race Condition)

### 2.8.0 (2026-11-26)
* (bolliy) add states for working status of battery packs ([#307](https://github.com/bolliy/ioBroker.sun2000/issues/307))
* (bolliy) optimized reduced error logging
* (bolliy) "startup" and "Shutdown" states, the role type has been changed from "switch" to "button."
* (bolliy) added the message "help": `sendTo('sun2000.0', 'help')`returns a description of the states and messages for AI agents (e.g. pi-agent), and common. supportedMessages.help
* (bolliy) Standby detection adjusted due to new huawei firmware

### 2.7.5 (2026-11-08)
* (bolliy) Adapter log have been reduced to the bare essentials. This makes it easier to categorize timeouts and connection issues, particularly those involving the sDongle.
* (bolliy) update devDependencies

### 2.7.4 (2026-10-22)
* (bolliy) enhance error messages for Modbus communication and improve error rate calculations

## License
MIT License

Copyright (c) 2025-2026 bolliy <stephan@mante.info>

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

[def]: https://github.com/bolliy/ioBroker.sun2000/wiki