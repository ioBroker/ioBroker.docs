![Logo](admin/firetv.png)

# ioBroker.firetv
![Number of Installations](http://iobroker.live/badges/firetv-community-installed.svg) ![Stable Version](http://iobroker.live/badges/firetv-community-stable.svg) 
[![NPM version](https://img.shields.io/npm/v/iobroker.firetv.svg)](https://www.npmjs.com/package/iobroker.firetv)
[![Tests](https://img.shields.io/travis/soef/iobroker.firetv/master.svg)](https://travis-ci.org/soef/iobroker.firetv)
[![License](https://img.shields.io/badge/license-MIT-blue.svg?style=flat)](https://github.com/soef/iobroker.firetv/blob/master/LICENSE)

<!--
[![NPM version](https://badge.fury.io/js/iobroker.firetv.svg)](https://www.npmjs.com/package/iobroker.firetv)
[![Build Status](https://secure.travis-ci.org/soef/iobroker.firetv.svg?branch=master)](https://travis-ci.org/soef/iobroker.firetv)
-->

With this adapter, you can control some functions of your Fire TV or Fire TV Stick.
E.g.: 
- On /Off
- Send key events
- Send text strings to input fields
- Start / Stop apps
- reboot
- excute shell commands

## Some Infos
This adapter uses functions of the "Android Debug Bridge", known as "adb". Adb is part of the Android Developer SDK. Because Fire TV has an Android operating system, it can be controlled by adb.

## Requirements

To use this adapter, you have to install at least the adb packet of the Android SDK. In order not to install the complete Android SDK, you should install the *Minimal ADB and Fastboot*.

Search on Google (Minimal ADB and Fastboot) for the latest download link.

Alternatively, you can use *adbLink* 

## Device manager

The Fire TVs of an instance are listed in the device manager of admin (tab "Devices" of the instance) and in ioBroker.devices. A card shows whether the device is connected and switched on, and has a power switch, play/pause, rewind, fast forward, back and home. Its actions start an app, send text to an input field on the screen, reboot, rename, disable or remove the device. "Find devices" and "Add device" above the list add new Fire TVs. Adding, renaming, disabling and removing change the configuration, so the instance restarts.

## Remote control widget

The web component `<iob-firetv-remote>` ("Fire TV remote") is a complete remote control: power, the navigation pad with OK, back, home, menu, rewind, play/pause, fast forward and the volume keys. vis-2, ioBroker.devices, Aura and admin offer it in their widget lists. In its settings select the instance and the Fire TV; the instance has to run to list the devices. The remote adapts to the size of its box and stands upright or lies side by side.

## Changelog
<!-- 
    ### **WORK IN PROGRESS** 
-->
### 3.0.0 (2026-12-05)
- (copilot) Adapter requires node.js >= 22.19.0 now
- (bluefox) Added the device manager: Fire TVs can be found, added, controlled and managed in the "Devices" tab of the instance
- (bluefox) Added the widget "Fire TV remote" for vis-2, devices, Aura and admin
- (bluefox) The adapter was refactored to TypeScript
- (bluefox) The configuration dialog was migrated to JSON config. The button "Find devices" adds the Fire TVs found in the network to the device list
- (bluefox) The adapter supports the compact mode now. It cannot be installed directly from GitHub anymore, only from npm
- (bluefox) Fixed: pressing a key (`keys.*`) or `swapPower` created the object `<device>.<device>` instead of resetting the pressed state
- (bluefox) Fixed: on stop, the devices were not disconnected and the device tracking was not ended
- (bluefox) Fixed: boolean states were created with an invalid `common.min`/`common.max`
- (bluefox) Fixed: `callback` in a key sequence sent an invalid shell command to the device
- (bluefox) Fixed: no connection after a reboot of the host. The adb server is started only once, devices that cannot be reached or that disappear are connected again every 30 s, and the new state `info.connection` shows whether at least one Fire TV is connected (#233)

### 2.2.0 (2026-03-07)
- (iobroker-bot) Adapter requires node.js >= 20 now.
- (copilot) Adapter requires admin >= 7.7.22 now
- (copilot) Adapter requires js-controller >= 6.0.11 now
- (mcm1957) Dependencies have been updated

### 2.1.0 (2024-04-07) 
* (mcm1957) Adapter requires node.js 18 and js-controller >= 5 now
* (mcm1957) Dependencies have been updated

### 2.0.2 (2023-09-09) 
* (jonaskn) A crash has been fixed (#56)

### 2.0.1 (2023-09-07)
* (Grothesk242) make compatible with Node.js 18+
* (bluefox) a minimum node.js version is 16

## License
The MIT License (MIT)

Copyright (c) 2024-2026 iobroker-community-adapters <iobroker-community-adapters@gmx.de>  
Copyright (c) 2016-2023 soef <soef@gmx.net> and Community developers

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